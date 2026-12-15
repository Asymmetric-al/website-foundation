"use client";

import { ArrowRight, Check, Copy, ExternalLink, Mail } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  Activity,
  ViewTransition,
  createContext,
  startTransition,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type {
  ComponentProps,
  KeyboardEvent,
  ReactNode,
  RefObject,
} from "react";

import { BdiLtr } from "@/components/bdi-ltr";
import { useSavedSlugs } from "@/components/saved-trips";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getLocaleConfig, isSiteLocale } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { contact } from "@/lib/contact";
import { buildEmailLinks, buildEnquiryDraft } from "@/lib/enquiry";
import type {
  DraftTemplates,
  EnquiryFormatMode,
  EnquiryInput as EnquirySubmission,
  TripEnquiryMode,
} from "@/lib/enquiry";
import {
  readPlannerDraft,
  updatePlannerDraftField,
} from "@/lib/planner-draft-memory";
import { describeShortlist } from "@/lib/trip-paths";
import type { PlannerTrip } from "@/lib/trip-paths";

type CopyKind = "body" | "email" | "subject";

type CopyState = CopyKind | "failed" | null;

const phoneToken = "__FRONTIER_PHONE__";

const readFormText = (form: FormData, field: string) => {
  const value = form.get(field);

  return value === null || value instanceof File ? "" : value.trim();
};

const submitOnShortcut = (event: KeyboardEvent<HTMLTextAreaElement>) => {
  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  }
};

const RequiredTextFieldErrors = () => {
  const t = useTranslations("Planner");

  return (
    <>
      <FieldError match="valueMissing">{t("validation.required")}</FieldError>
      <FieldError match="patternMismatch">
        {t("validation.required")}
      </FieldError>
      <FieldError match="tooLong">{t("validation.tooLong")}</FieldError>
    </>
  );
};

const OptionalNotesFieldErrors = () => {
  const t = useTranslations("Planner");

  return <FieldError match="tooLong">{t("validation.tooLong")}</FieldError>;
};

const GroupSizeFieldErrors = () => {
  const t = useTranslations("Planner");

  return (
    <>
      <FieldError match="valueMissing">{t("validation.required")}</FieldError>
      <FieldError match="rangeUnderflow">{t("validation.groupMin")}</FieldError>
      <FieldError match="rangeOverflow">{t("validation.groupMax")}</FieldError>
      <FieldError match="stepMismatch">
        {t("validation.groupInteger")}
      </FieldError>
      <FieldError match="badInput">{t("validation.groupInteger")}</FieldError>
    </>
  );
};

const useDraftTemplates = (): DraftTemplates => {
  const t = useTranslations("Planner");

  return useMemo(
    () => ({
      greeting: t("draft.greeting"),
      subjectTrip: t("draft.subjectTrip"),
      subjectGuide: t("draft.subjectGuide"),
      subjectCustom: t("draft.subjectCustom"),
      subjectPartner: t("draft.subjectPartner"),
      subjectCommunity: t("draft.subjectCommunity"),
      interestedIn: (topic) => t("draft.interestedIn", { topic }),
      travelDatesLine: (dates) => t("draft.travelDatesLine", { dates }),
      groupSizeLine: (group) => t("draft.groupSizeLine", { group }),
      quoteRequestLine: t("draft.quoteRequestLine"),
      organisationLine: (organisation) =>
        t("draft.organisationLine", { organisation }),
      roleLine: (role) => t("draft.roleLine", { role }),
      countryLine: (country) => t("draft.countryLine", { country }),
      partnerRequestLine: t("draft.partnerRequestLine"),
      communityInterestLine: (topic) =>
        t("draft.communityInterestLine", { topic }),
    }),
    [t]
  );
};

interface EnquiryContextValue {
  state: {
    draftFormat: EnquiryFormatMode;
    subject: string;
    message: string;
    copyStatus: CopyState;
  };
  actions: {
    changeFormat: (nextFormat: EnquiryFormatMode) => void;
    changeMessage: (value: string) => void;
    copyText: (value: string, kind: CopyKind) => Promise<void>;
    editEnquiry: () => void;
    updateDraftField: (field: string, value: string) => void;
  };
  meta: {
    locale: SiteLocale;
    headingRef: RefObject<HTMLHeadingElement | null>;
  };
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

const useEnquiry = (): EnquiryContextValue => {
  const value = use(EnquiryContext);

  if (value === null) {
    throw new Error("Enquiry components must render inside EnquiryShell");
  }

  return value;
};

const renderDraftSubject = (
  subject: string,
  draftFormat: EnquiryFormatMode,
  locale: SiteLocale
): ReactNode => {
  if (draftFormat === "english-header" && locale !== "en") {
    const colonIndex = subject.indexOf(": ");

    if (colonIndex !== -1) {
      return (
        <span dir="ltr">
          <bdi dir="ltr">{subject.slice(0, colonIndex + 1)}</bdi>{" "}
          <bdi dir="auto">{subject.slice(colonIndex + 2)}</bdi>
        </span>
      );
    }

    return <bdi dir="ltr">{subject}</bdi>;
  }

  return <bdi dir="auto">{subject}</bdi>;
};

const DraftInput = ({
  name,
  onChange,
  ...props
}: ComponentProps<typeof Input> & { name: string }) => {
  const { actions } = useEnquiry();

  return (
    <Input
      {...props}
      name={name}
      onChange={(event) => {
        actions.updateDraftField(name, event.currentTarget.value);
        onChange?.(event);
      }}
    />
  );
};

const DraftTextarea = ({
  name,
  onChange,
  ...props
}: ComponentProps<typeof Textarea> & { name: string }) => {
  const { actions } = useEnquiry();

  return (
    <Textarea
      {...props}
      name={name}
      onChange={(event) => {
        actions.updateDraftField(name, event.currentTarget.value);
        onChange?.(event);
      }}
    />
  );
};

const DraftPreview = () => {
  const { state, actions, meta } = useEnquiry();
  const { draftFormat, subject, message, copyStatus } = state;
  const { locale, headingRef } = meta;
  const t = useTranslations("Planner");
  const localeConfig = getLocaleConfig(locale);
  const links = buildEmailLinks(contact.email, subject, message);

  const [afterSendBefore, afterSendAfter = ""] = t("afterSendBody", {
    phone: phoneToken,
  }).split(phoneToken);

  return (
    <div className="review-enquiry">
      <h2 ref={headingRef} tabIndex={-1}>
        {t("reviewHeading")}
      </h2>
      <p>{t("reviewIntro")}</p>
      {locale !== "en" && (
        <fieldset className="draft-format-toggle">
          <legend className="sr-only">{t("draftFormatLabel")}</legend>
          <Button
            aria-pressed={draftFormat === "english-header"}
            className="h-auto min-h-11"
            data-draft-format="english-header"
            onClick={() => {
              actions.changeFormat("english-header");
            }}
            type="button"
            variant={draftFormat === "english-header" ? "default" : "outline"}
          >
            {t("formatEnglishHeader")}
          </Button>
          <Button
            aria-pressed={draftFormat === "local"}
            className="h-auto min-h-11"
            data-draft-format="local"
            onClick={() => {
              actions.changeFormat("local");
            }}
            type="button"
            variant={draftFormat === "local" ? "default" : "outline"}
          >
            {t("formatLocalDraft", { language: localeConfig.nativeLabel })}
          </Button>
        </fieldset>
      )}
      <dl className="draft-headers">
        <div>
          <dt>{t("toLabel")}</dt>
          <dd>
            <span>
              <BdiLtr>{contact.email}</BdiLtr>
            </span>
            <Button
              className="copy-mini"
              onClick={async () => {
                await actions.copyText(contact.email, "email");
              }}
              type="button"
              variant="ghost"
            >
              {copyStatus === "email" ? (
                <Check aria-hidden="true" size={14} />
              ) : (
                <Copy aria-hidden="true" size={14} />
              )}
              <span className="stable-label">
                <span>
                  {copyStatus === "email" ? t("copied") : t("copyEmail")}
                </span>
                <span aria-hidden="true" className="stable-label-sizer">
                  {t("copied")}
                </span>
                <span aria-hidden="true" className="stable-label-sizer">
                  {t("copyEmail")}
                </span>
              </span>
            </Button>
          </dd>
        </div>
        <div>
          <dt>{t("subjectLabel")}</dt>
          <dd>
            {renderDraftSubject(subject, draftFormat, locale)}
            <Button
              className="copy-mini"
              onClick={async () => {
                await actions.copyText(subject, "subject");
              }}
              type="button"
              variant="ghost"
            >
              {copyStatus === "subject" ? (
                <Check aria-hidden="true" size={14} />
              ) : (
                <Copy aria-hidden="true" size={14} />
              )}
              <span className="stable-label">
                <span>
                  {copyStatus === "subject" ? t("copied") : t("copySubject")}
                </span>
                <span aria-hidden="true" className="stable-label-sizer">
                  {t("copied")}
                </span>
                <span aria-hidden="true" className="stable-label-sizer">
                  {t("copySubject")}
                </span>
              </span>
            </Button>
          </dd>
        </div>
      </dl>
      <div className="draft-editor">
        <label htmlFor="draft-body">{t("bodyLabel")}</label>
        <Textarea
          className="draft-textarea"
          dir="auto"
          id="draft-body"
          onChange={(event) => {
            actions.changeMessage(event.currentTarget.value);
          }}
          rows={11}
          value={message}
        />
      </div>
      {links.mailtoTooLong && (
        <p className="draft-warning">{t("mailtoTooLong")}</p>
      )}
      <div className="detail-actions">
        <a className="cta cta-accent" href={links.mailtoHref}>
          <Mail aria-hidden="true" size={18} />
          {t("openEmailApp")}
        </a>
        <Button
          className="copy"
          onClick={async () => {
            await actions.copyText(message, "body");
          }}
          type="button"
          variant="outline"
        >
          {copyStatus === "body" ? (
            <Check aria-hidden="true" />
          ) : (
            <Copy aria-hidden="true" />
          )}
          <span className="stable-label">
            <span>
              {copyStatus === "body" ? t("copied") : t("copyMessage")}
            </span>
            <span aria-hidden="true" className="stable-label-sizer">
              {t("copied")}
            </span>
            <span aria-hidden="true" className="stable-label-sizer">
              {t("copyMessage")}
            </span>
          </span>
        </Button>
      </div>
      <div className="webmail-links">
        <span>{t("composeInBrowser")}</span>
        <a
          className="text-link"
          href={links.gmailHref}
          rel="noopener noreferrer"
          target="_blank"
        >
          {t("openGmail")}{" "}
          <ExternalLink aria-hidden="true" data-mirror="" size={15} />
        </a>
        <a
          className="text-link"
          href={links.outlookHref}
          rel="noopener noreferrer"
          target="_blank"
        >
          {t("openOutlook")}{" "}
          <ExternalLink aria-hidden="true" data-mirror="" size={15} />
        </a>
      </div>
      <output>
        {copyStatus === "body" && t("statusBodyCopied")}
        {copyStatus === "email" &&
          t("statusEmailCopied", { email: contact.email })}
        {copyStatus === "subject" && t("statusSubjectCopied")}
        {copyStatus === "failed" && t("statusCopyFailed")}
      </output>
      <div className="after-send">
        <h3>{t("afterSendHeading")}</h3>
        <p>
          {afterSendBefore}
          <a
            className="whitespace-nowrap"
            href={`tel:${contact.phone.replaceAll(" ", "")}`}
          >
            <BdiLtr>{contact.phone}</BdiLtr>
          </a>
          {afterSendAfter}
        </p>
      </div>
      <Button
        className="min-h-11 px-1"
        onClick={() => {
          actions.editEnquiry();
        }}
        type="button"
        variant="link"
      >
        {t("editEnquiry")}
      </Button>
    </div>
  );
};

const noop = () => {
  // Hydration status is static after mount.
};

const subscribeHydration = () => noop;

const useHydrated = () =>
  useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

const EnquiryShell = ({
  draftKey,
  defaultSubject,
  ready = true,
  primaryFieldRef,
  collectInput,
  children,
}: {
  draftKey: string;
  defaultSubject: string;
  ready?: boolean;
  primaryFieldRef: RefObject<HTMLInputElement | null>;
  collectInput: (form: FormData) => EnquirySubmission;
  children: ReactNode;
}) => {
  const rawLocale = useLocale();
  const locale: SiteLocale = isSiteLocale(rawLocale) ? rawLocale : "en";
  const t = useTranslations("Planner");
  const tCommon = useTranslations("Common");
  const localTemplates = useDraftTemplates();
  const hydrated = useHydrated();
  const isReady = ready && hydrated;
  // Server HTML stays disabled for the no-JS fallback; CSS draws this brief
  // pre-hydration state as the enabled form so it never flashes.
  const hydrating = ready && !hydrated ? "true" : undefined;
  const [step, setStep] = useState<"build" | "review">("build");

  const [draftFormat, setDraftFormat] = useState<EnquiryFormatMode>(() =>
    locale === "en" ? "local" : "english-header"
  );

  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState(defaultSubject);
  const [copyStatus, setCopyStatus] = useState<CopyState>(null);

  const lastInput = useRef<EnquirySubmission | null>(null);
  const preview = useRef<HTMLHeadingElement>(null);
  const restoreField = useRef(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;

      if (copyTimer.current !== null) {
        clearTimeout(copyTimer.current);
        copyTimer.current = null;
      }
    };
  }, []);

  useLayoutEffect(() => {
    if (step === "review") {
      preview.current?.focus();
    } else if (restoreField.current) {
      restoreField.current = false;
      primaryFieldRef.current?.focus();
    }
  }, [step, primaryFieldRef]);

  const clearCopyTimer = useCallback(() => {
    if (copyTimer.current !== null) {
      clearTimeout(copyTimer.current);
      copyTimer.current = null;
    }
  }, []);

  const copyText = useCallback(
    async (value: string, kind: CopyKind) => {
      clearCopyTimer();

      try {
        await navigator.clipboard.writeText(value);

        if (!mounted.current) {
          return;
        }

        setCopyStatus(kind);
        copyTimer.current = setTimeout(() => {
          copyTimer.current = null;
          setCopyStatus(null);
        }, 2500);
      } catch {
        if (mounted.current) {
          setCopyStatus("failed");
        }
      }
    },
    [clearCopyTimer]
  );

  const changeFormat = useCallback(
    (nextFormat: EnquiryFormatMode) => {
      setDraftFormat(nextFormat);

      if (lastInput.current === null) {
        return;
      }

      const regenerated = buildEnquiryDraft({
        input: lastInput.current,
        locale,
        format: nextFormat,
        localTemplates,
      });

      clearCopyTimer();
      setSubject(regenerated.subject);
      setMessage(regenerated.body);
      setCopyStatus(null);
    },
    [clearCopyTimer, localTemplates, locale]
  );

  const changeMessage = useCallback(
    (next: string) => {
      clearCopyTimer();
      setMessage(next);
      setCopyStatus(null);
    },
    [clearCopyTimer]
  );

  const editEnquiry = useCallback(() => {
    restoreField.current = true;
    clearCopyTimer();
    startTransition(() => {
      setStep("build");
      setMessage("");
    });
  }, [clearCopyTimer]);

  const updateDraftField = useCallback(
    (field: string, value: string) => {
      updatePlannerDraftField(draftKey, field, value, true);
    },
    [draftKey]
  );

  const contextValue = useMemo<EnquiryContextValue>(
    () => ({
      state: {
        draftFormat,
        subject,
        message,
        copyStatus,
      },
      actions: {
        changeFormat,
        changeMessage,
        copyText,
        editEnquiry,
        updateDraftField,
      },
      meta: {
        locale,
        headingRef: preview,
      },
    }),
    [
      changeFormat,
      changeMessage,
      copyStatus,
      copyText,
      draftFormat,
      editEnquiry,
      locale,
      message,
      subject,
      updateDraftField,
    ]
  );

  return (
    <EnquiryContext value={contextValue}>
      <div className="planner-panel">
        <ol aria-label={t("stepsAria")} className="form-progress">
          <li aria-current={step === "review" ? "false" : "step"}>
            {t("step1")}
          </li>
          <li aria-current={step === "review" ? "step" : "false"}>
            {t("step2")}
          </li>
        </ol>
        <noscript>{t("noscript")}</noscript>
        <Activity mode={step === "review" ? "hidden" : "visible"}>
          <ViewTransition default="none" enter="fade-in" exit="fade-out">
            <form
              method="post"
              onSubmit={(event) => {
                event.preventDefault();
                const input = collectInput(new FormData(event.currentTarget));
                lastInput.current = input;

                const next = buildEnquiryDraft({
                  input,
                  locale,
                  format: draftFormat,
                  localTemplates,
                });

                clearCopyTimer();
                startTransition(() => {
                  setSubject(next.subject);
                  setMessage(next.body);
                  setCopyStatus(null);
                  setStep("review");
                });
              }}
            >
              <fieldset data-hydrating={hydrating} disabled={!isReady}>
                <FieldGroup>{children}</FieldGroup>
              </fieldset>
              <p>
                {t("nextStepNote")}{" "}
                <Link
                  className="privacy-link"
                  href="/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  prefetch={false}
                >
                  {tCommon("privacy")}{" "}
                  <ExternalLink aria-hidden="true" size={14} />
                </Link>
              </p>
              <Button
                className="cta cta-accent"
                data-hydrating={hydrating}
                disabled={!isReady}
                type="submit"
              >
                {t("previewButton")}{" "}
                <ArrowRight aria-hidden="true" data-mirror="" />
              </Button>
            </form>
          </ViewTransition>
        </Activity>
        {step === "review" && (
          <ViewTransition default="none" enter="slide-up" exit="slide-down">
            <DraftPreview />
          </ViewTransition>
        )}
      </div>
    </EnquiryContext>
  );
};

const NameAndNotesFields = ({
  detailsLabel,
  placeholder,
  defaultName,
  defaultNotes,
  notesHint,
}: {
  detailsLabel: string;
  placeholder: string;
  defaultName: string;
  defaultNotes: string;
  notesHint?: ReactNode;
}) => {
  const t = useTranslations("Planner");

  return (
    <>
      <Field>
        <FieldLabel>
          {t("yourName")} <span>{t("optionalTag")}</span>
        </FieldLabel>
        <DraftInput
          autoComplete="name"
          defaultValue={defaultName}
          dir="auto"
          maxLength={80}
          name="name"
        />
      </Field>
      <Field>
        <FieldLabel>
          {detailsLabel} <span>{t("optionalTag")}</span>
        </FieldLabel>
        <DraftTextarea
          defaultValue={defaultNotes}
          dir="auto"
          maxLength={2000}
          name="notes"
          onKeyDown={submitOnShortcut}
          placeholder={placeholder}
          rows={defaultNotes.length > 135 ? 6 : 4}
        />
        {notesHint}
        <OptionalNotesFieldErrors />
      </Field>
    </>
  );
};

const collectPartnerInput = (form: FormData): EnquirySubmission => ({
  kind: "partner",
  organisation: readFormText(form, "organisation"),
  role: readFormText(form, "role"),
  country: readFormText(form, "country"),
  name: readFormText(form, "name"),
  notes: readFormText(form, "notes"),
});

const collectCommunityInput = (form: FormData): EnquirySubmission => ({
  kind: "community",
  topic: readFormText(form, "topic"),
  name: readFormText(form, "name"),
  notes: readFormText(form, "notes"),
});

const resolveTripDraftDefaults = (
  draftKey: string,
  initial: string | undefined,
  notes: string | undefined
) => {
  const savedDraft = readPlannerDraft(draftKey);
  const editedFields = new Set(savedDraft?.editedFields);

  return {
    trip: editedFields.has("trip")
      ? (savedDraft?.fields.trip ?? "")
      : (initial ?? ""),
    dates: editedFields.has("dates") ? (savedDraft?.fields.dates ?? "") : "",
    group: editedFields.has("group") ? (savedDraft?.fields.group ?? "2") : "2",
    name: editedFields.has("name") ? (savedDraft?.fields.name ?? "") : "",
    notes: editedFields.has("notes")
      ? (savedDraft?.fields.notes ?? "")
      : [notes, savedDraft?.fields.searchIdea].filter(Boolean).join("\n"),
  };
};

export const TripEnquiryForm = ({
  mode = "trip",
  initial,
  canonicalInitial,
  notes,
  draftKey,
  ready = true,
}: {
  mode?: TripEnquiryMode;
  initial?: string;
  canonicalInitial?: string;
  notes?: string;
  draftKey?: string;
  ready?: boolean;
}) => {
  const t = useTranslations("Planner");
  const primaryField = useRef<HTMLInputElement>(null);
  const resolvedDraftKey = draftKey ?? `trip:${mode}`;
  const restored = resolveTripDraftDefaults(resolvedDraftKey, initial, notes);

  const config = (() => {
    if (mode === "guide") {
      return {
        subject: t("draft.subjectGuide"),
        hint: t("guideHint"),
        details: t("guideDetails"),
        example: t("guideExample"),
      };
    }

    if (mode === "custom") {
      return {
        subject: t("draft.subjectCustom"),
        hint: t("customHint"),
        details: t("customDetails"),
        example: t("customExample"),
      };
    }

    return {
      subject: t("draft.subjectTrip"),
      hint: t("tripHint"),
      details: t("tripDetails"),
      example: t("tripExample"),
    };
  })();

  const collectInput = (form: FormData): EnquirySubmission => {
    const topic = readFormText(form, "trip");

    const useCanonical =
      canonicalInitial !== undefined &&
      initial !== undefined &&
      topic === initial.trim();

    return {
      kind: "trip",
      mode,
      topic,
      canonicalTopic: useCanonical ? canonicalInitial : undefined,
      dates: readFormText(form, "dates"),
      group: readFormText(form, "group"),
      name: readFormText(form, "name"),
      notes: readFormText(form, "notes"),
    };
  };

  return (
    <EnquiryShell
      collectInput={collectInput}
      defaultSubject={config.subject}
      draftKey={resolvedDraftKey}
      primaryFieldRef={primaryField}
      ready={ready}
    >
      <Field>
        <FieldLabel>{t("tripOrDestination")}</FieldLabel>
        <DraftInput
          defaultValue={restored.trip}
          dir="auto"
          maxLength={140}
          name="trip"
          pattern=".*\S.*"
          placeholder={config.hint}
          ref={primaryField}
          required
        />
        <RequiredTextFieldErrors />
      </Field>
      <div className="field-row">
        <Field>
          <FieldLabel>{t("travelDates")}</FieldLabel>
          <DraftInput
            defaultValue={restored.dates}
            dir="auto"
            maxLength={70}
            name="dates"
            pattern=".*\S.*"
            placeholder={t("travelDatesPlaceholder")}
            required
          />
          <RequiredTextFieldErrors />
        </Field>
        <Field>
          <FieldLabel>{t("groupSize")}</FieldLabel>
          <DraftInput
            defaultValue={restored.group}
            max={999}
            min={1}
            name="group"
            required
            step={1}
            type="number"
          />
          <GroupSizeFieldErrors />
        </Field>
      </div>
      <NameAndNotesFields
        defaultName={restored.name}
        defaultNotes={restored.notes}
        detailsLabel={config.details}
        notesHint={
          restored.notes === "" ? undefined : (
            <FieldDescription className="field-hint">
              {t("notesPreFilledHint")}
            </FieldDescription>
          )
        }
        placeholder={config.example}
      />
    </EnquiryShell>
  );
};

export const PartnerEnquiryForm = ({
  draftKey = "purpose:partner",
}: {
  draftKey?: string;
}) => {
  const t = useTranslations("Planner");
  const primaryField = useRef<HTMLInputElement>(null);

  const savedDraft = readPlannerDraft(draftKey);
  const editedFields = new Set(savedDraft?.editedFields);

  const restored = {
    organisation: editedFields.has("organisation")
      ? (savedDraft?.fields.organisation ?? "")
      : "",
    role: editedFields.has("role") ? (savedDraft?.fields.role ?? "") : "",
    country: editedFields.has("country")
      ? (savedDraft?.fields.country ?? "")
      : "",
    name: editedFields.has("name") ? (savedDraft?.fields.name ?? "") : "",
    notes: editedFields.has("notes") ? (savedDraft?.fields.notes ?? "") : "",
  };

  return (
    <EnquiryShell
      collectInput={collectPartnerInput}
      defaultSubject={t("draft.subjectPartner")}
      draftKey={draftKey}
      primaryFieldRef={primaryField}
    >
      <Field>
        <FieldLabel>{t("organisation")}</FieldLabel>
        <DraftInput
          defaultValue={restored.organisation}
          dir="auto"
          maxLength={140}
          name="organisation"
          pattern=".*\S.*"
          placeholder={t("organisationPlaceholder")}
          ref={primaryField}
          required
        />
        <RequiredTextFieldErrors />
      </Field>
      <div className="field-row">
        <Field>
          <FieldLabel>
            {t("yourRole")} <span>{t("optionalTag")}</span>
          </FieldLabel>
          <DraftInput
            defaultValue={restored.role}
            dir="auto"
            maxLength={70}
            name="role"

            placeholder={t("yourRolePlaceholder")}
          />
        </Field>
        <Field>
          <FieldLabel>
            {t("country")} <span>{t("optionalTag")}</span>
          </FieldLabel>
          <DraftInput
            autoComplete="country-name"
            defaultValue={restored.country}
            dir="auto"
            maxLength={60}
            name="country"
          />
        </Field>
      </div>
      <NameAndNotesFields
        defaultName={restored.name}
        defaultNotes={restored.notes}
        detailsLabel={t("partnerDetailsLabel")}
        placeholder={t("partnerDetailsPlaceholder")}
      />
    </EnquiryShell>
  );
};

export const CommunityEnquiryForm = ({
  draftKey = "purpose:community",
}: {
  draftKey?: string;
}) => {
  const t = useTranslations("Planner");
  const primaryField = useRef<HTMLInputElement>(null);

  const savedDraft = readPlannerDraft(draftKey);
  const editedFields = new Set(savedDraft?.editedFields);

  const restored = {
    topic: editedFields.has("topic") ? (savedDraft?.fields.topic ?? "") : "",
    name: editedFields.has("name") ? (savedDraft?.fields.name ?? "") : "",
    notes: editedFields.has("notes") ? (savedDraft?.fields.notes ?? "") : "",
  };

  return (
    <EnquiryShell
      collectInput={collectCommunityInput}
      defaultSubject={t("draft.subjectCommunity")}
      draftKey={draftKey}
      primaryFieldRef={primaryField}
    >
      <Field>
        <FieldLabel>{t("projectOrTopic")}</FieldLabel>
        <DraftInput
          defaultValue={restored.topic}
          dir="auto"
          maxLength={140}
          name="topic"
          pattern=".*\S.*"
          placeholder={t("projectOrTopicPlaceholder")}
          ref={primaryField}
          required
        />
        <RequiredTextFieldErrors />
      </Field>
      <NameAndNotesFields
        defaultName={restored.name}
        defaultNotes={restored.notes}
        detailsLabel={t("communityDetailsLabel")}
        placeholder={t("communityDetailsPlaceholder")}
      />
    </EnquiryShell>
  );
};

export const ShortlistTripPlanner = ({
  plannerTrips,
  draftKey = "shortlist:browser",
}: {
  plannerTrips: PlannerTrip[];
  draftKey?: string;
}) => {
  const rawLocale = useLocale();
  const locale: SiteLocale = isSiteLocale(rawLocale) ? rawLocale : "en";
  const t = useTranslations("Planner");
  const saved = useSavedSlugs();

  const selected =
    saved === null ? [] : plannerTrips.filter(({ slug }) => saved.has(slug));

  const { initial, canonicalInitial, notes } = describeShortlist(selected, {
    locale,
    formatCompareNotes: (list) => t("shortlistCompareNotes", { list }),
  });

  return (
    <TripEnquiryForm
      canonicalInitial={canonicalInitial}
      draftKey={draftKey}
      initial={initial}
      key={`${locale}:${saved === null ? "pending" : "ready"}`}
      notes={notes}
      ready={saved !== null}
    />
  );
};
