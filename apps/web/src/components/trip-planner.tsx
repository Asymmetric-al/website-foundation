"use client";

import { ArrowRight, Check, Copy, ExternalLink, Mail } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  Activity,
  ViewTransition,
  startTransition,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { KeyboardEvent, ReactNode, RefObject } from "react";

import { BdiLtr } from "@/components/bdi-ltr";
import { useSavedSnapshot } from "@/components/saved-trips";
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
import { contact } from "@/lib/contact";
import { buildEmailLinks, buildEnquiryDraft } from "@/lib/enquiry";
import type {
  DraftTemplates,
  EnquiryFormatMode,
  EnquiryInput,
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

  return {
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
  };
};

const DraftPreview = ({
  headingRef,
  locale,
  draftFormat,
  subject,
  message,
  copyStatus,
  onChangeFormat,
  onChangeMessage,
  onCopy,
  onEdit,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  locale: SiteLocale;
  draftFormat: EnquiryFormatMode;
  subject: string;
  message: string;
  copyStatus: CopyState;
  onChangeFormat: (nextFormat: EnquiryFormatMode) => void;
  onChangeMessage: (value: string) => void;
  onCopy: (value: string, kind: CopyKind) => Promise<void>;
  onEdit: () => void;
}) => {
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
            className="min-h-11"
            data-draft-format="english-header"
            onClick={() => {
              onChangeFormat("english-header");
            }}
            type="button"
            variant={draftFormat === "english-header" ? "default" : "outline"}
          >
            {t("formatEnglishHeader")}
          </Button>
          <Button
            aria-pressed={draftFormat === "local"}
            className="min-h-11"
            data-draft-format="local"
            onClick={() => {
              onChangeFormat("local");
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
                await onCopy(contact.email, "email");
              }}
              type="button"
              variant="ghost"
            >
              {copyStatus === "email" ? (
                <>
                  <Check aria-hidden="true" size={14} /> {t("copied")}
                </>
              ) : (
                <>
                  <Copy aria-hidden="true" size={14} /> {t("copyEmail")}
                </>
              )}
            </Button>
          </dd>
        </div>
        <div>
          <dt>{t("subjectLabel")}</dt>
          <dd>
            <span>{subject}</span>
            <Button
              className="copy-mini"
              onClick={async () => {
                await onCopy(subject, "subject");
              }}
              type="button"
              variant="ghost"
            >
              {copyStatus === "subject" ? (
                <>
                  <Check aria-hidden="true" size={14} /> {t("copied")}
                </>
              ) : (
                <>
                  <Copy aria-hidden="true" size={14} /> {t("copySubject")}
                </>
              )}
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
            onChangeMessage(event.currentTarget.value);
          }}
          rows={11}
          value={message}
        />
      </div>
      {(links.mailtoTooLong || links.webmailTooLong) && (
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
            await onCopy(message, "body");
          }}
          type="button"
          variant="outline"
        >
          {copyStatus === "body" ? (
            <>
              <Check aria-hidden="true" /> {t("copied")}
            </>
          ) : (
            <>
              <Copy aria-hidden="true" /> {t("copyMessage")}
            </>
          )}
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
          <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>
            <BdiLtr>{contact.phone}</BdiLtr>
          </a>
          {afterSendAfter}
        </p>
      </div>
      <Button
        className="min-h-11 px-1"
        onClick={onEdit}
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
  defaultSubject,
  ready = true,
  primaryFieldRef,
  collectInput,
  children,
}: {
  defaultSubject: string;
  ready?: boolean;
  primaryFieldRef: RefObject<HTMLInputElement | null>;
  collectInput: (form: FormData) => EnquiryInput;
  children: ReactNode;
}) => {
  const rawLocale = useLocale();
  const locale: SiteLocale = isSiteLocale(rawLocale) ? rawLocale : "en";
  const t = useTranslations("Planner");
  const localTemplates = useDraftTemplates();
  const hydrated = useHydrated();
  const isReady = ready && hydrated;
  const [step, setStep] = useState<"build" | "review">("build");

  const [draftFormat, setDraftFormat] = useState<EnquiryFormatMode>(() =>
    locale === "en" ? "local" : "english-header"
  );

  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState(defaultSubject);
  const [copyStatus, setCopyStatus] = useState<CopyState>(null);

  const lastInput = useRef<EnquiryInput | null>(null);
  const preview = useRef<HTMLHeadingElement>(null);
  const restoreField = useRef(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current !== null) {
        clearTimeout(copyTimer.current);
      }
    },
    []
  );

  useLayoutEffect(() => {
    if (step === "review") {
      preview.current?.focus();
    } else if (restoreField.current) {
      restoreField.current = false;
      primaryFieldRef.current?.focus();
    }
  }, [step, primaryFieldRef]);

  const clearCopyTimer = () => {
    if (copyTimer.current !== null) {
      clearTimeout(copyTimer.current);
      copyTimer.current = null;
    }
  };

  const copyText = async (value: string, kind: CopyKind) => {
    clearCopyTimer();

    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(kind);
      copyTimer.current = setTimeout(() => {
        copyTimer.current = null;
        setCopyStatus(null);
      }, 2500);
    } catch {
      setCopyStatus("failed");
    }
  };

  const handleFormatChange = (nextFormat: EnquiryFormatMode) => {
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
  };

  return (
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
            <fieldset disabled={!isReady}>
              <FieldGroup>{children}</FieldGroup>
            </fieldset>
            <p>{t("nextStepNote")}</p>
            <Button
              className="cta cta-accent"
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
          <DraftPreview
            copyStatus={copyStatus}
            draftFormat={draftFormat}
            headingRef={preview}
            locale={locale}
            message={message}
            onChangeFormat={handleFormatChange}
            onChangeMessage={(next) => {
              clearCopyTimer();
              setMessage(next);
              setCopyStatus(null);
            }}
            onCopy={copyText}
            onEdit={() => {
              restoreField.current = true;
              clearCopyTimer();
              startTransition(() => {
                setStep("build");
                setMessage("");
              });
            }}
            subject={subject}
          />
        </ViewTransition>
      )}
    </div>
  );
};

const NameAndNotesFields = ({
  detailsLabel,
  placeholder,
  defaultName,
  defaultNotes,
  hasStarterNotes,
  draftKey,
}: {
  detailsLabel: string;
  placeholder: string;
  defaultName: string;
  defaultNotes: string;
  hasStarterNotes: boolean;
  draftKey: string;
}) => {
  const t = useTranslations("Planner");

  return (
    <>
      <Field>
        <FieldLabel>{t("yourName")}</FieldLabel>
        <Input
          autoComplete="name"
          defaultValue={defaultName}
          dir="auto"
          maxLength={80}
          name="name"
          onChange={(event) => {
            updatePlannerDraftField(
              draftKey,
              "name",
              event.currentTarget.value,
              true
            );
          }}
          pattern=".*\S.*"
          required
        />
        <RequiredTextFieldErrors />
      </Field>
      <Field>
        <FieldLabel>
          {detailsLabel} <span>{t("optionalTag")}</span>
        </FieldLabel>
        <Textarea
          defaultValue={defaultNotes}
          dir="auto"
          maxLength={2000}
          name="notes"
          onChange={(event) => {
            updatePlannerDraftField(
              draftKey,
              "notes",
              event.currentTarget.value,
              true
            );
          }}
          onKeyDown={submitOnShortcut}
          placeholder={placeholder}
          rows={defaultNotes.length > 135 ? 6 : 4}
        />
        {hasStarterNotes && (
          <FieldDescription className="field-hint">
            {t("notesPreFilledHint")}
          </FieldDescription>
        )}
        <OptionalNotesFieldErrors />
      </Field>
    </>
  );
};

const collectPartnerInput = (form: FormData): EnquiryInput => ({
  kind: "partner",
  organisation: readFormText(form, "organisation"),
  role: readFormText(form, "role"),
  country: readFormText(form, "country"),
  name: readFormText(form, "name"),
  notes: readFormText(form, "notes"),
});

const collectCommunityInput = (form: FormData): EnquiryInput => ({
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
      : (notes ?? ""),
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

  const collectInput = (form: FormData): EnquiryInput => {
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
      primaryFieldRef={primaryField}
      ready={ready}
    >
      <Field>
        <FieldLabel>{t("tripOrDestination")}</FieldLabel>
        <Input
          defaultValue={restored.trip}
          dir="auto"
          maxLength={140}
          name="trip"
          onChange={(event) => {
            updatePlannerDraftField(
              resolvedDraftKey,
              "trip",
              event.currentTarget.value,
              true
            );
          }}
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
          <Input
            defaultValue={restored.dates}
            dir="auto"
            maxLength={70}
            name="dates"
            onChange={(event) => {
              updatePlannerDraftField(
                resolvedDraftKey,
                "dates",
                event.currentTarget.value,
                true
              );
            }}
            pattern=".*\S.*"
            placeholder={t("travelDatesPlaceholder")}
            required
          />
          <RequiredTextFieldErrors />
        </Field>
        <Field>
          <FieldLabel>{t("groupSize")}</FieldLabel>
          <Input
            defaultValue={restored.group}
            dir="ltr"
            max={999}
            min={1}
            name="group"
            onChange={(event) => {
              updatePlannerDraftField(
                resolvedDraftKey,
                "group",
                event.currentTarget.value,
                true
              );
            }}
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
        draftKey={resolvedDraftKey}
        hasStarterNotes={Boolean(notes)}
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
      primaryFieldRef={primaryField}
    >
      <Field>
        <FieldLabel>{t("organisation")}</FieldLabel>
        <Input
          defaultValue={restored.organisation}
          dir="auto"
          maxLength={140}
          name="organisation"
          onChange={(event) => {
            updatePlannerDraftField(
              draftKey,
              "organisation",
              event.currentTarget.value,
              true
            );
          }}
          pattern=".*\S.*"
          placeholder={t("organisationPlaceholder")}
          ref={primaryField}
          required
        />
        <RequiredTextFieldErrors />
      </Field>
      <div className="field-row">
        <Field>
          <FieldLabel>{t("yourRole")}</FieldLabel>
          <Input
            defaultValue={restored.role}
            dir="auto"
            maxLength={70}
            name="role"
            onChange={(event) => {
              updatePlannerDraftField(
                draftKey,
                "role",
                event.currentTarget.value,
                true
              );
            }}
            pattern=".*\S.*"
            placeholder={t("yourRolePlaceholder")}
            required
          />
          <RequiredTextFieldErrors />
        </Field>
        <Field>
          <FieldLabel>{t("country")}</FieldLabel>
          <Input
            autoComplete="country-name"
            defaultValue={restored.country}
            dir="auto"
            maxLength={60}
            name="country"
            onChange={(event) => {
              updatePlannerDraftField(
                draftKey,
                "country",
                event.currentTarget.value,
                true
              );
            }}
            pattern=".*\S.*"
            required
          />
          <RequiredTextFieldErrors />
        </Field>
      </div>
      <NameAndNotesFields
        defaultName={restored.name}
        defaultNotes={restored.notes}
        detailsLabel={t("partnerDetailsLabel")}
        draftKey={draftKey}
        hasStarterNotes={false}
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
      primaryFieldRef={primaryField}
    >
      <Field>
        <FieldLabel>{t("projectOrTopic")}</FieldLabel>
        <Input
          defaultValue={restored.topic}
          dir="auto"
          maxLength={140}
          name="topic"
          onChange={(event) => {
            updatePlannerDraftField(
              draftKey,
              "topic",
              event.currentTarget.value,
              true
            );
          }}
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
        draftKey={draftKey}
        hasStarterNotes={false}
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
  const snapshot = useSavedSnapshot();
  const saved = new Set(snapshot?.split(",").filter(Boolean));
  const selected = plannerTrips.filter(({ slug }) => saved.has(slug));

  const { initial, canonicalInitial, notes } = describeShortlist(selected, {
    locale,
    formatCompareNotes: (list) => t("shortlistCompareNotes", { list }),
  });

  return (
    <TripEnquiryForm
      canonicalInitial={canonicalInitial}
      draftKey={draftKey}
      initial={initial}
      key={`${locale}:${snapshot === null ? "pending" : "ready"}`}
      notes={notes}
      ready={snapshot !== null}
    />
  );
};
