"use client";

import type { ReactNode } from "react";

import {
  computeShelfFrameLayouts,
  normalizeOpennessWeights,
  resolveShelfTargetIndex,
  stepShelfSprings,
} from "@/lib/region-shelf-math";
import type { PanelFrameLayout, ShelfMetrics } from "@/lib/region-shelf-math";

const DESKTOP_SHELF_MEDIA =
  "(min-width: 961px) and (hover: hover) and (pointer: fine)";

const REDUCED_MOTION_MEDIA = "(prefers-reduced-motion: reduce)";
const HOVER_INTENT_MS = 32;

interface PanelElements {
  link: HTMLAnchorElement;
  spine: HTMLElement | null;
  label: HTMLElement | null;
  caption: HTMLElement | null;
  image: HTMLImageElement | null;
}

const collectPanelElements = (shelf: HTMLElement): PanelElements[] =>
  [...shelf.querySelectorAll<HTMLAnchorElement>(":scope > a")].map((link) => ({
    link,
    spine: link.querySelector<HTMLElement>(".panel-spine"),
    label: link.querySelector<HTMLElement>(".panel-label"),
    caption: link.querySelector<HTMLElement>(".panel-caption"),
    image: link.querySelector<HTMLImageElement>("img"),
  }));

const parsePixelLength = (value: string): number => {
  const stripped = value.endsWith("px") ? value.slice(0, -2) : value;
  const parsed = Number(stripped);

  return Number.isFinite(parsed) ? parsed : 0;
};

const readShelfMetrics = (shelf: HTMLElement): ShelfMetrics => {
  const style = getComputedStyle(shelf);
  const gutter = parsePixelLength(style.columnGap);
  const direction = style.direction === "rtl" ? -1 : 1;

  return {
    shelfWidth: shelf.clientWidth,
    gutter,
    direction,
  };
};

const applyDiscreteStates = (
  panels: readonly PanelElements[],
  activeIndex: number
) => {
  for (const [index, panel] of panels.entries()) {
    let state = "after";

    if (index < activeIndex) {
      state = "before";
    } else if (index === activeIndex) {
      state = "active";
    }

    panel.link.dataset.shelfState = state;
  }
};

const clearInlinePanelStyles = (panels: readonly PanelElements[]) => {
  for (const panel of panels) {
    panel.link.style.transform = "";
    panel.link.style.clipPath = "";
    panel.link.style.willChange = "";

    if (panel.spine !== null) {
      panel.spine.style.opacity = "";
    }

    if (panel.label !== null) {
      panel.label.style.opacity = "";
      panel.label.style.transform = "";
    }

    if (panel.caption !== null) {
      panel.caption.style.opacity = "";
      panel.caption.style.transform = "";
    }

    if (panel.image !== null) {
      panel.image.style.transform = "";
    }
  }
};

const applyPanelFrameLayout = (
  panel: PanelElements,
  frame: PanelFrameLayout
) => {
  panel.link.style.willChange = "transform, clip-path";
  panel.link.style.transform = `translate3d(${frame.shiftPx.toFixed(2)}px, 0, 0)`;
  panel.link.style.clipPath = `inset(0px ${frame.insetPx.toFixed(2)}px round 0.75rem)`;

  if (panel.spine !== null) {
    panel.spine.style.opacity = frame.spineOpacity.toFixed(3);
  }

  const textTransform =
    frame.captionOffsetY > 0.05
      ? `translate3d(0, ${frame.captionOffsetY.toFixed(2)}px, 0)`
      : "";

  if (panel.label !== null) {
    panel.label.style.opacity = frame.captionOpacity.toFixed(3);
    panel.label.style.transform = textTransform;
  }

  if (panel.caption !== null) {
    panel.caption.style.opacity = frame.captionOpacity.toFixed(3);
    panel.caption.style.transform = textTransform;
  }

  if (panel.image !== null) {
    panel.image.style.transform = `scale(${frame.imageScale.toFixed(4)})`;
  }
};

const findHashPanelIndex = (panels: readonly PanelElements[]): number => {
  const { hash } = window.location;

  if (!hash.startsWith("#region-")) {
    return -1;
  }

  const targetId = hash.slice(1);

  return panels.findIndex((panel) => panel.link.id === targetId);
};

const findEventPanelIndex = (
  panels: readonly PanelElements[],
  target: EventTarget | null
): number => {
  if (!(target instanceof Element)) {
    return -1;
  }

  const anchor = target.closest<HTMLAnchorElement>("a");

  if (anchor === null) {
    return -1;
  }

  return panels.findIndex((panel) => panel.link === anchor);
};

const hasActiveViewTransition = (): boolean => {
  try {
    return document.documentElement.matches(":active-view-transition");
  } catch {
    return false;
  }
};

class RegionShelfController {
  private readonly shelf: HTMLElement;
  private readonly panels: PanelElements[];
  private readonly desktopQuery: MediaQueryList;
  private readonly reducedMotionQuery: MediaQueryList;
  private readonly resizeObserver: ResizeObserver;
  private readonly values: number[];
  private readonly velocities: number[];

  private targetIndex: number;
  private pendingTarget: number | null = null;
  private intentTimer: number | null = null;
  private frameId: number | null = null;
  private lastTimestamp = 0;
  private metrics: ShelfMetrics;

  constructor(shelf: HTMLElement, panels: PanelElements[]) {
    this.shelf = shelf;
    this.panels = panels;
    this.desktopQuery = window.matchMedia(DESKTOP_SHELF_MEDIA);
    this.reducedMotionQuery = window.matchMedia(REDUCED_MOTION_MEDIA);

    const hashIndex = findHashPanelIndex(panels);

    this.targetIndex = Math.max(hashIndex, 0);
    this.values = panels.map((_, index) =>
      index === this.targetIndex ? 1 : 0
    );
    this.velocities = panels.map(() => 0);
    this.metrics = readShelfMetrics(shelf);
    this.resizeObserver = new ResizeObserver(this.handleResize);

    applyDiscreteStates(panels, this.targetIndex);
    shelf.dataset.shelfReady = "true";

    // App Router scrolls to a fragment without focusing its link. Restore the
    // matching panel before capture and leave both scroll axes to the browser.
    if (hashIndex >= 0) {
      panels[hashIndex]?.link.focus({ preventScroll: true });
    }

    this.resizeObserver.observe(shelf);
    shelf.addEventListener("pointermove", this.handlePointerMove);
    shelf.addEventListener("pointerleave", this.handlePointerLeave);
    shelf.addEventListener("pointerdown", this.handlePointerDown);
    shelf.addEventListener("focusin", this.handleFocusIn);
    this.desktopQuery.addEventListener("change", this.handleMediaChange);
    this.reducedMotionQuery.addEventListener("change", this.handleMediaChange);
  }

  destroy() {
    this.cancelIntentTimer();
    this.cancelAnimation();
    this.resizeObserver.disconnect();
    this.shelf.removeEventListener("pointermove", this.handlePointerMove);
    this.shelf.removeEventListener("pointerleave", this.handlePointerLeave);
    this.shelf.removeEventListener("pointerdown", this.handlePointerDown);
    this.shelf.removeEventListener("focusin", this.handleFocusIn);
    this.desktopQuery.removeEventListener("change", this.handleMediaChange);
    this.reducedMotionQuery.removeEventListener(
      "change",
      this.handleMediaChange
    );
    clearInlinePanelStyles(this.panels);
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
      Object.hasOwn(document.documentElement.dataset, "keyboard") ||
      hasActiveViewTransition()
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

    applyDiscreteStates(this.panels, nextIndex);
    clearInlinePanelStyles(this.panels);
  }

  private renderCurrentValues() {
    const normalized = normalizeOpennessWeights(this.values, this.targetIndex);
    const layouts = computeShelfFrameLayouts(normalized, this.metrics);

    for (const [index, panel] of this.panels.entries()) {
      const frame = layouts[index];

      if (frame !== undefined) {
        applyPanelFrameLayout(panel, frame);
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
      this.metrics = readShelfMetrics(this.shelf);
      // Lock the resting frame inline before flipping data-shelf-state so the
      // browser never paints a 1-frame CSS jump before the first rAF tick.
      this.renderCurrentValues();
    }

    this.targetIndex = nextIndex;
    applyDiscreteStates(this.panels, nextIndex);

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
      applyDiscreteStates(this.panels, this.targetIndex);
      clearInlinePanelStyles(this.panels);

      return;
    }

    this.renderCurrentValues();
    this.frameId = window.requestAnimationFrame(this.tick);
  };

  private readonly handlePointerMove = (event: PointerEvent) => {
    // A keyboard-focused region keeps the shelf until a pointer press moves
    // focus, so Enter always opens the region that is visibly expanded.
    if (
      event.pointerType === "touch" ||
      !this.desktopQuery.matches ||
      this.shelf.querySelector(":focus-visible") !== null
    ) {
      return;
    }

    const rect = this.shelf.getBoundingClientRect();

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

  private readonly handlePointerDown = (event: PointerEvent) => {
    if (!this.desktopQuery.matches) {
      return;
    }

    const index = findEventPanelIndex(this.panels, event.target);

    if (index >= 0 && index !== this.targetIndex) {
      this.cancelIntentTimer();
      this.commitTarget(index, true);
    }
  };

  private readonly handleFocusIn = (event: FocusEvent) => {
    const index = findEventPanelIndex(this.panels, event.target);

    if (index < 0) {
      return;
    }

    this.cancelIntentTimer();

    const focusedPanel = this.panels[index];

    const keyboardMode =
      Object.hasOwn(document.documentElement.dataset, "keyboard") ||
      focusedPanel?.link.matches(":focus-visible");

    this.commitTarget(index, keyboardMode || hasActiveViewTransition());
  };

  private readonly handleMediaChange = () => {
    this.metrics = readShelfMetrics(this.shelf);
    this.snapToTarget(this.targetIndex);
  };

  private readonly handleResize = () => {
    this.metrics = readShelfMetrics(this.shelf);

    if (this.frameId !== null && !this.desktopQuery.matches) {
      this.snapToTarget(this.targetIndex);
    }
  };
}

const attachRegionShelf = (section: HTMLElement | null): (() => void) => {
  const shelf = section?.querySelector<HTMLElement>(".region-shelf") ?? null;
  const panels = shelf === null ? [] : collectPanelElements(shelf);

  const controller =
    shelf !== null && panels.length > 0
      ? new RegionShelfController(shelf, panels)
      : null;

  return () => {
    controller?.destroy();
  };
};

export const RegionIndex = ({ children }: { children: ReactNode }) => (
  <section className="regions-band" id="regions" ref={attachRegionShelf}>
    {children}
  </section>
);
