"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Link } from "@/i18n/navigation";
import { imagePathBlurProps } from "@/lib/image-placeholders";
import {
  computeShelfFrameLayouts,
  normalizeOpennessWeights,
  resolveShelfTargetIndex,
  stepShelfSprings,
} from "@/lib/region-shelf-math";
import type { PanelFrameLayout, ShelfMetrics } from "@/lib/region-shelf-math";
import type { TeamMember } from "@/lib/team-members";

export interface TeamSectionProps {
  teamMembers: readonly TeamMember[];
  eyebrow: string;
  heading: string;
  intro: string;
  action: string;
  actionHref: string;
  carouselAria: string;
  chooseMemberAria: string;
}

const DESKTOP_TEAM_MEDIA = "(min-width: 1024px)";
const REDUCED_MOTION_MEDIA = "(prefers-reduced-motion: reduce)";
const HOVER_INTENT_MS = 32;

const TEAM_PORTRAIT_SIZES =
  "(max-width: 520px) 92vw, (max-width: 1023px) 448px, 44vw";

interface TeamPanelElements {
  root: HTMLElement;
  trigger: HTMLButtonElement | null;
  collapsedLabel: HTMLElement | null;
  blurMask: HTMLElement | null;
  bioCard: HTMLElement | null;
  photo: HTMLImageElement | null;
}

const parsePixelLength = (value: string): number => {
  const stripped = value.endsWith("px") ? value.slice(0, -2) : value;
  const parsed = Number(stripped);

  return Number.isFinite(parsed) ? parsed : 0;
};

const readRowMetrics = (row: HTMLElement): ShelfMetrics => {
  const style = getComputedStyle(row);
  const gutter = parsePixelLength(style.columnGap);
  const direction = style.direction === "rtl" ? -1 : 1;

  return {
    shelfWidth: row.clientWidth,
    gutter,
    direction,
  };
};

const collectTeamPanels = (row: HTMLElement): TeamPanelElements[] =>
  [...row.querySelectorAll<HTMLElement>(":scope > .team-panel")].map(
    (root) => ({
      root,
      trigger: root.querySelector<HTMLButtonElement>(".team-panel-trigger"),
      collapsedLabel: root.querySelector<HTMLElement>(
        ".team-panel-collapsed-label"
      ),
      blurMask: root.querySelector<HTMLElement>(".team-panel-blur"),
      bioCard: root.querySelector<HTMLElement>(".team-bio-card"),
      photo: root.querySelector<HTMLImageElement>(".team-panel-photo"),
    })
  );

const applyTeamDiscreteStates = (
  panels: readonly TeamPanelElements[],
  activeIndex: number
) => {
  for (const [index, panel] of panels.entries()) {
    let state = "after";

    if (index < activeIndex) {
      state = "before";
    } else if (index === activeIndex) {
      state = "active";
    }

    panel.root.dataset.shelfState = state;
  }
};

const clearTeamInlineStyles = (panels: readonly TeamPanelElements[]) => {
  for (const panel of panels) {
    panel.root.style.transform = "";
    panel.root.style.clipPath = "";
    panel.root.style.willChange = "";

    if (panel.collapsedLabel !== null) {
      panel.collapsedLabel.style.opacity = "";
    }

    if (panel.blurMask !== null) {
      panel.blurMask.style.opacity = "";
    }

    if (panel.bioCard !== null) {
      panel.bioCard.style.opacity = "";
      panel.bioCard.style.transform = "";
    }

    if (panel.photo !== null) {
      panel.photo.style.transform = "";
    }
  }
};

const applyTeamFrame = (panel: TeamPanelElements, frame: PanelFrameLayout) => {
  panel.root.style.willChange = "transform, clip-path";
  panel.root.style.transform = `translate3d(${frame.shiftPx.toFixed(2)}px, 0, 0)`;
  panel.root.style.clipPath = `inset(0px ${frame.insetPx.toFixed(2)}px round 0.95rem)`;

  if (panel.collapsedLabel !== null) {
    panel.collapsedLabel.style.opacity = frame.spineOpacity.toFixed(3);
  }

  if (panel.blurMask !== null) {
    panel.blurMask.style.opacity = frame.captionOpacity.toFixed(3);
  }

  if (panel.bioCard !== null) {
    panel.bioCard.style.opacity = frame.captionOpacity.toFixed(3);
    panel.bioCard.style.transform =
      frame.captionOffsetY > 0.05
        ? `translate3d(0, ${frame.captionOffsetY.toFixed(2)}px, 0)`
        : "";
  }

  if (panel.photo !== null) {
    panel.photo.style.transform = `scale(${frame.imageScale.toFixed(4)})`;
  }
};

class TeamAccordionController {
  private readonly row: HTMLElement;
  private readonly panels: TeamPanelElements[];
  private readonly onActiveChange: (index: number) => void;
  private readonly desktopQuery: MediaQueryList;
  private readonly reducedMotionQuery: MediaQueryList;
  private readonly resizeObserver: ResizeObserver;
  private readonly values: number[];
  private readonly velocities: number[];

  private targetIndex = 0;
  private pendingTarget: number | null = null;
  private intentTimer: number | null = null;
  private frameId: number | null = null;
  private lastTimestamp = 0;
  private metrics: ShelfMetrics;

  constructor(
    row: HTMLElement,
    panels: TeamPanelElements[],
    onActiveChange: (index: number) => void
  ) {
    this.row = row;
    this.panels = panels;
    this.onActiveChange = onActiveChange;
    this.desktopQuery = window.matchMedia(DESKTOP_TEAM_MEDIA);
    this.reducedMotionQuery = window.matchMedia(REDUCED_MOTION_MEDIA);
    this.values = panels.map((_, index) => (index === 0 ? 1 : 0));
    this.velocities = panels.map(() => 0);
    this.metrics = readRowMetrics(row);
    this.resizeObserver = new ResizeObserver(this.handleResize);

    applyTeamDiscreteStates(panels, 0);
    this.resizeObserver.observe(row);
    row.addEventListener("pointermove", this.handlePointerMove);
    row.addEventListener("pointerleave", this.handlePointerLeave);
    this.desktopQuery.addEventListener("change", this.handleMediaChange);
    this.reducedMotionQuery.addEventListener("change", this.handleMediaChange);
  }

  select(nextIndex: number, immediate: boolean) {
    this.cancelIntentTimer();
    this.commitTarget(nextIndex, immediate);
  }

  destroy() {
    this.cancelIntentTimer();
    this.cancelAnimation();
    this.resizeObserver.disconnect();
    this.row.removeEventListener("pointermove", this.handlePointerMove);
    this.row.removeEventListener("pointerleave", this.handlePointerLeave);
    this.desktopQuery.removeEventListener("change", this.handleMediaChange);
    this.reducedMotionQuery.removeEventListener(
      "change",
      this.handleMediaChange
    );
    clearTeamInlineStyles(this.panels);
  }

  private cancelIntentTimer() {
    if (this.intentTimer !== null) {
      window.clearTimeout(this.intentTimer);
      this.intentTimer = null;
    }

    this.pendingTarget = null;
  }

  private cancelAnimation() {
    if (this.frameId !== null) {
      window.cancelAnimationFrame(this.frameId);
      this.frameId = null;
    }

    this.lastTimestamp = 0;
  }

  private shouldSnapImmediately(): boolean {
    return (
      !this.desktopQuery.matches ||
      this.reducedMotionQuery.matches ||
      Object.hasOwn(document.documentElement.dataset, "keyboard")
    );
  }

  private snapToTarget(nextIndex: number) {
    this.cancelIntentTimer();
    this.cancelAnimation();
    this.targetIndex = nextIndex;

    for (let index = 0; index < this.panels.length; index += 1) {
      this.values[index] = index === nextIndex ? 1 : 0;
      this.velocities[index] = 0;
    }

    applyTeamDiscreteStates(this.panels, nextIndex);
    clearTeamInlineStyles(this.panels);
    this.onActiveChange(nextIndex);
  }

  private renderCurrentValues() {
    const normalized = normalizeOpennessWeights(this.values, this.targetIndex);
    const layouts = computeShelfFrameLayouts(normalized, this.metrics);

    for (const [index, panel] of this.panels.entries()) {
      const frame = layouts[index];

      if (frame !== undefined) {
        applyTeamFrame(panel, frame);
      }
    }
  }

  private commitTarget(nextIndex: number, immediate: boolean) {
    if (nextIndex < 0 || nextIndex >= this.panels.length) {
      return;
    }

    if (nextIndex === this.targetIndex && this.frameId === null) {
      return;
    }

    if (immediate || this.shouldSnapImmediately()) {
      this.snapToTarget(nextIndex);

      return;
    }

    const startingFromRest = this.frameId === null;

    if (startingFromRest) {
      this.metrics = readRowMetrics(this.row);
      this.renderCurrentValues();
    }

    this.targetIndex = nextIndex;
    applyTeamDiscreteStates(this.panels, nextIndex);
    this.onActiveChange(nextIndex);

    if (startingFromRest) {
      this.lastTimestamp = 0;
      this.frameId = window.requestAnimationFrame(this.tick);
    }
  }

  private readonly tick = (timestamp: number) => {
    if (this.shouldSnapImmediately()) {
      this.snapToTarget(this.targetIndex);

      return;
    }

    const deltaSeconds =
      this.lastTimestamp === 0
        ? 1 / 60
        : (timestamp - this.lastTimestamp) / 1000;

    this.lastTimestamp = timestamp;

    const { settled } = stepShelfSprings(
      this.values,
      this.velocities,
      this.targetIndex,
      deltaSeconds
    );

    if (settled) {
      this.cancelAnimation();
      applyTeamDiscreteStates(this.panels, this.targetIndex);
      clearTeamInlineStyles(this.panels);

      return;
    }

    this.renderCurrentValues();
    this.frameId = window.requestAnimationFrame(this.tick);
  };

  private readonly handlePointerMove = (event: PointerEvent) => {
    // Keyboard focus keeps the selected portrait until a pointer press.
    if (
      event.pointerType === "touch" ||
      !this.desktopQuery.matches ||
      this.row.querySelector(":focus-visible") !== null
    ) {
      return;
    }

    const rect = this.row.getBoundingClientRect();

    if (rect.width <= 0) {
      return;
    }

    const xFromStart =
      this.metrics.direction === 1
        ? event.clientX - rect.left
        : rect.right - event.clientX;

    const candidate = resolveShelfTargetIndex({
      xFromStart,
      shelfWidth: rect.width,
      gutter: this.metrics.gutter,
      currentTarget: this.targetIndex,
      panelCount: this.panels.length,
    });

    if (candidate === null) {
      return;
    }

    if (candidate === this.targetIndex) {
      this.cancelIntentTimer();

      return;
    }

    if (this.pendingTarget === candidate) {
      return;
    }

    this.cancelIntentTimer();
    this.pendingTarget = candidate;
    this.intentTimer = window.setTimeout(() => {
      this.intentTimer = null;
      const next = this.pendingTarget;

      this.pendingTarget = null;

      if (next !== null) {
        this.commitTarget(next, false);
      }
    }, HOVER_INTENT_MS);
  };

  private readonly handlePointerLeave = () => {
    this.cancelIntentTimer();
  };

  private readonly handleMediaChange = () => {
    this.metrics = readRowMetrics(this.row);
    this.snapToTarget(this.targetIndex);
  };

  private readonly handleResize = () => {
    this.metrics = readRowMetrics(this.row);

    if (this.frameId !== null && !this.desktopQuery.matches) {
      this.snapToTarget(this.targetIndex);
    }
  };
}

const Team = ({
  teamMembers,
  eyebrow,
  heading,
  intro,
  action,
  actionHref,
  carouselAria,
  chooseMemberAria,
}: TeamSectionProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const rowRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<TeamAccordionController | null>(null);

  useEffect(() => {
    const row = rowRef.current;
    const panels = row === null ? [] : collectTeamPanels(row);

    const controller =
      row === null || panels.length === 0
        ? null
        : new TeamAccordionController(row, panels, setActiveIndex);

    controllerRef.current = controller;

    return () => {
      controllerRef.current = null;
      controller?.destroy();
    };
  }, []);

  const selectMember = (index: number, immediate: boolean) => {
    if (controllerRef.current !== null) {
      controllerRef.current.select(index, immediate);

      return;
    }

    setActiveIndex(index);
  };

  return (
    <section aria-labelledby="team-showcase-heading" className="team-showcase">
      <div className="team-showcase-inner">
        <header className="team-showcase-head">
          <span className="team-eyebrow">
            <span aria-hidden="true" className="team-eyebrow-dot" />
            {eyebrow}
          </span>
          <h1 id="team-showcase-heading">{heading}</h1>
          <p className="team-showcase-intro">{intro}</p>
          <div className="team-showcase-cta">
            <Link
              className="cta cta-accent"
              href={actionHref}
              transitionTypes={["nav-forward"]}
            >
              {action}
              <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
            </Link>
          </div>
        </header>

        <Card className="team-showcase-card">
          <CardContent
            className="team-accordion-row hidden lg:grid"
            ref={rowRef}
          >
            {teamMembers.map((member, index) => {
              const isActive = activeIndex === index;
              let shelfState = "after";

              if (index < activeIndex) {
                shelfState = "before";
              } else if (isActive) {
                shelfState = "active";
              }

              return (
                <div
                  className="team-panel"
                  data-shelf-state={shelfState}
                  key={member.id}
                >
                  <Image
                    alt={member.alt}
                    className="team-panel-photo"
                    fetchPriority={index === 0 ? "high" : undefined}
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes={TEAM_PORTRAIT_SIZES}
                    src={member.img}
                    style={{
                      objectPosition: member.objectPosition ?? "50% 20%",
                    }}
                    {...imagePathBlurProps(member.img)}
                  />

                  <button
                    aria-label={
                      member.role
                        ? `${member.name} — ${member.role}`
                        : member.name
                    }
                    aria-pressed={isActive}
                    className="team-panel-trigger"
                    onClick={() => {
                      selectMember(index, false);
                    }}
                    onFocus={(event) => {
                      const keyboardMode =
                        Object.hasOwn(
                          document.documentElement.dataset,
                          "keyboard"
                        ) || event.currentTarget.matches(":focus-visible");

                      selectMember(index, keyboardMode);
                    }}
                    type="button"
                  />

                  <div aria-hidden="true" className="team-panel-scrim" />

                  <div
                    aria-hidden="true"
                    className="team-panel-collapsed-label"
                  >
                    <span className="team-collapsed-name">{member.name}</span>
                    {member.role && (
                      <span className="team-collapsed-role">{member.role}</span>
                    )}
                  </div>

                  <div aria-hidden="true" className="team-panel-blur" />

                  <div className="team-bio-card">
                    {member.role && (
                      <p className="team-bio-role">
                        <span aria-hidden="true" className="team-bio-dot" />
                        {member.role}
                      </p>
                    )}
                    <h2 className="team-bio-name">{member.name}</h2>
                    <p className="team-bio-desc">{member.description}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>

          <CardContent className="team-mobile-shell lg:hidden">
            <Carousel
              aria-label={carouselAria}
              className="team-mobile-carousel"
              defaultPage={1}
              loop
            >
              <CarouselContent className="team-mobile-track">
                {teamMembers.map((member, index) => (
                  <CarouselItem className="team-mobile-slide" key={member.id}>
                    <div className="team-mobile-card">
                      <div className="team-mobile-photo-wrap">
                        <Image
                          alt={member.alt}
                          className="team-mobile-photo"
                          fetchPriority={index === 0 ? "high" : undefined}
                          fill
                          loading={index === 0 ? "eager" : "lazy"}
                          sizes={TEAM_PORTRAIT_SIZES}
                          src={member.img}
                          style={{
                            objectPosition: member.objectPosition ?? "50% 18%",
                          }}
                          {...imagePathBlurProps(member.img)}
                        />
                        <div aria-hidden="true" className="team-mobile-scrim" />
                      </div>
                      <div className="team-mobile-bio">
                        {member.role && (
                          <p className="team-bio-role">
                            <span aria-hidden="true" className="team-bio-dot" />
                            {member.role}
                          </p>
                        )}
                        <h2 className="team-bio-name">{member.name}</h2>
                        <p className="team-bio-desc">{member.description}</p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="team-mobile-controls">
                <CarouselIndicatorGroup
                  aria-label={chooseMemberAria}
                  className="team-mobile-dots"
                >
                  {teamMembers.map((member, index) => (
                    <CarouselIndicator
                      aria-label={
                        member.role
                          ? `${member.name} — ${member.role}`
                          : member.name
                      }
                      className="team-mobile-dot"
                      key={member.id}
                      page={index + 1}
                    />
                  ))}
                </CarouselIndicatorGroup>
                <div className="team-mobile-arrows">
                  <CarouselPrevious
                    className="team-mobile-arrow"
                    size="icon"
                    variant="outline"
                  />
                  <CarouselNext
                    className="team-mobile-arrow"
                    size="icon"
                    variant="outline"
                  />
                </div>
              </div>
            </Carousel>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Team;
