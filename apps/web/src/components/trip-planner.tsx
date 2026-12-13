"use client";

import { ArrowRight, Check, Copy, ExternalLink, Mail } from "lucide-react";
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
import { contact } from "@/lib/contact";
import { describeShortlist } from "@/lib/trip-paths";
import type { PlannerTrip } from "@/lib/trip-paths";

type CopyKind = "body" | "email" | "subject";

type CopyState = CopyKind | "failed" | null;

type TripMode = "custom" | "guide" | "trip";

const toMailtoAscii = (value: string) =>
  value
    .replaceAll(/[‘’]/gu, "'")
    .replaceAll(/[“”]/gu, '"')
    .replaceAll(/[–—]/gu, "-")
    .replaceAll("·", "-");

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

const DraftPreview = ({
  headingRef,
  subject,
  message,
  copyStatus,
  onChangeMessage,
  onCopy,
  onEdit,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  subject: string;
  message: string;
  copyStatus: CopyState;
  onChangeMessage: (value: string) => void;
  onCopy: (value: string, kind: CopyKind) => Promise<void>;
  onEdit: () => void;
}) => {
  const safeSubject = toMailtoAscii(subject);
  const safeBody = toMailtoAscii(message);

  const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(safeBody)}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}&su=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(safeBody)}`;
  const outlookHref = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(contact.email)}&subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(safeBody)}`;
  const mailtoTooLong = mailtoHref.length > 1800;

  return (
    <div className="review-enquiry">
      <h2 ref={headingRef} tabIndex={-1}>
        Your email draft
      </h2>
      <p>
        Edit any wording below, then open it in your email app, open in webmail
        or copy it into a new message.
      </p>
      <dl className="draft-headers">
        <div>
          <dt>To</dt>
          <dd>
            <span>{contact.email}</span>
            <Button
              type="button"
              variant="ghost"
              className="copy-mini"
              onClick={async () => {
                await onCopy(contact.email, "email");
              }}
            >
              {copyStatus === "email" ? (
                <>
                  <Check size={14} /> Copied
                </>
              ) : (
                <>
                  <Copy size={14} /> Copy email
                </>
              )}
            </Button>
          </dd>
        </div>
        <div>
          <dt>Subject</dt>
          <dd>
            <span>{subject}</span>
            <Button
              type="button"
              variant="ghost"
              className="copy-mini"
              onClick={async () => {
                await onCopy(subject, "subject");
              }}
            >
              {copyStatus === "subject" ? (
                <>
                  <Check size={14} /> Copied
                </>
              ) : (
                <>
                  <Copy size={14} /> Copy subject
                </>
              )}
            </Button>
          </dd>
        </div>
      </dl>
      <div className="draft-editor">
        <label htmlFor="draft-body">Email message (editable)</label>
        <Textarea
          id="draft-body"
          className="draft-textarea"
          rows={11}
          value={message}
          onChange={(event) => {
            onChangeMessage(event.currentTarget.value);
          }}
        />
      </div>
      {mailtoTooLong && (
        <p className="draft-warning">
          This draft is longer than some desktop email apps accept in a single
          link. If your app clips the bottom lines, use Copy message below.
        </p>
      )}
      <div className="detail-actions">
        <a className="cta cta-accent" href={mailtoHref}>
          <Mail size={18} />
          Open email app
        </a>
        <Button
          type="button"
          variant="outline"
          className="copy"
          onClick={async () => {
            await onCopy(message, "body");
          }}
        >
          {copyStatus === "body" ? (
            <>
              <Check /> Copied
            </>
          ) : (
            <>
              <Copy /> Copy message
            </>
          )}
        </Button>
      </div>
      <div className="webmail-links">
        <span>Or compose in browser:</span>
        <a
          href={gmailHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          Open in Gmail <ExternalLink size={15} />
        </a>
        <a
          href={outlookHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          Open in Outlook Web <ExternalLink size={15} />
        </a>
      </div>
      <output>
        {copyStatus === "body" &&
          "Message copied. Paste it into a new email to send it."}
        {copyStatus === "email" && `Email address ${contact.email} copied.`}
        {copyStatus === "subject" && "Subject line copied."}
        {copyStatus === "failed" &&
          "Couldn’t copy automatically. Select the text above and copy it manually."}
      </output>
      <div className="after-send">
        <h3>What happens after you send</h3>
        <p>
          Once you send from your own inbox, our Kathmandu team reviews your
          dates and questions and replies directly with route options and an
          itemised quote. You can also call us on{" "}
          <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>
            {contact.phone}
          </a>
          .
        </p>
      </div>
      <Button
        type="button"
        variant="link"
        className="min-h-11 px-1"
        onClick={onEdit}
      >
        Edit enquiry
      </Button>
    </div>
  );
};

interface BuiltDraft {
  subject: string;
  body: string;
}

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
  buildDraft,
  children,
}: {
  defaultSubject: string;
  ready?: boolean;
  primaryFieldRef: RefObject<HTMLInputElement | null>;
  buildDraft: (form: FormData) => BuiltDraft;
  children: ReactNode;
}) => {
  const hydrated = useHydrated();
  const isReady = ready && hydrated;
  const [step, setStep] = useState<"build" | "review">("build");
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState(defaultSubject);
  const [copyStatus, setCopyStatus] = useState<CopyState>(null);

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

  return (
    <div className="planner-panel">
      <ol className="form-progress" aria-label="Enquiry steps">
        <li aria-current={step === "review" ? "false" : "step"}>
          1. Build your draft
        </li>
        <li aria-current={step === "review" ? "step" : "false"}>
          2. Check &amp; open in email
        </li>
      </ol>
      <noscript>
        Please email or call the Boudha office above. The draft builder needs
        JavaScript.
      </noscript>
      <Activity mode={step === "review" ? "hidden" : "visible"}>
        <ViewTransition default="none" enter="fade-in" exit="fade-out">
          <form
            method="post"
            onSubmit={(event) => {
              event.preventDefault();
              const next = buildDraft(new FormData(event.currentTarget));
              clearCopyTimer();
              startTransition(() => {
                setSubject(next.subject.replaceAll(/[\r\n]+/gu, " "));
                setMessage(next.body);
                setCopyStatus(null);
                setStep("review");
              });
            }}
          >
            <fieldset disabled={!isReady}>
              <FieldGroup>{children}</FieldGroup>
            </fieldset>
            <p>
              Next step opens an editable preview here—nothing is sent from this
              website.
            </p>
            <Button
              disabled={!isReady}
              type="submit"
              className="cta cta-accent"
            >
              Preview email draft <ArrowRight />
            </Button>
          </form>
        </ViewTransition>
      </Activity>
      {step === "review" && (
        <ViewTransition default="none" enter="slide-up" exit="slide-down">
          <DraftPreview
            headingRef={preview}
            subject={subject}
            message={message}
            copyStatus={copyStatus}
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
          />
        </ViewTransition>
      )}
    </div>
  );
};

const NameAndNotesFields = ({
  detailsLabel,
  placeholder,
  notes,
}: {
  detailsLabel: string;
  placeholder: string;
  notes?: string;
}) => (
  <>
    <Field>
      <FieldLabel>Your name</FieldLabel>
      <Input
        required
        pattern=".*\S.*"
        name="name"
        autoComplete="name"
        maxLength={80}
      />
      <FieldError />
    </Field>
    <Field>
      <FieldLabel>
        {detailsLabel} <span>(Optional)</span>
      </FieldLabel>
      <Textarea
        rows={notes !== undefined && notes.length > 135 ? 6 : 4}
        name="notes"
        defaultValue={notes}
        maxLength={2000}
        placeholder={placeholder}
        onKeyDown={submitOnShortcut}
      />
      {Boolean(notes) && (
        <FieldDescription className="field-hint">
          Pre-filled with a starter question—edit or replace it with your own
          questions.
        </FieldDescription>
      )}
      <FieldError />
    </Field>
  </>
);

const tripModeConfig = (mode: TripMode) => {
  if (mode === "guide") {
    return {
      subject: "Guide enquiry",
      hint: "A route or region",
      details: "Questions for the guide",
      example: "Route experience, languages or pacing preferences",
      includeQuoteLine: false,
    };
  }

  if (mode === "custom") {
    return {
      subject: "Custom trip",
      hint: "A route, region or custom idea",
      details: "Questions or trip notes",
      example:
        "Days available, walking pace, lodge preferences and indicative budget",
      includeQuoteLine: true,
    };
  }

  return {
    subject: "Trip enquiry",
    hint: "A route, region or custom idea",
    details: "Questions or trip notes",
    example: "Your experience, preferred pace or questions for our team",
    includeQuoteLine: true,
  };
};

export const TripEnquiryForm = ({
  mode = "trip",
  initial,
  notes,
  ready = true,
}: {
  mode?: TripMode;
  initial?: string;
  notes?: string;
  ready?: boolean;
}) => {
  const primaryField = useRef<HTMLInputElement>(null);
  const config = tripModeConfig(mode);

  const buildDraft = (form: FormData): BuiltDraft => {
    const tripTopic = readFormText(form, "trip");
    const noteLine = readFormText(form, "notes");

    const lines = [
      "Hello Frontier Treks,",
      "",
      `I’m interested in ${tripTopic}.`,
      `Travel dates: ${readFormText(form, "dates")}`,
      `Group size: ${readFormText(form, "group")}`,
      ...(noteLine ? ["", noteLine] : []),
      ...(config.includeQuoteLine
        ? [
            "",
            "Could you send a suggested day-by-day itinerary, guide availability and an itemised written quote?",
          ]
        : []),
      "",
      readFormText(form, "name"),
    ];

    return {
      subject: tripTopic ? `${config.subject}: ${tripTopic}` : config.subject,
      body: lines.join("\n"),
    };
  };

  return (
    <EnquiryShell
      defaultSubject={config.subject}
      ready={ready}
      primaryFieldRef={primaryField}
      buildDraft={buildDraft}
    >
      <Field>
        <FieldLabel>Trip or destination</FieldLabel>
        <Input
          ref={primaryField}
          required
          pattern=".*\S.*"
          maxLength={140}
          name="trip"
          defaultValue={initial}
          placeholder={config.hint}
        />
        <FieldError />
      </Field>
      <div className="field-row">
        <Field>
          <FieldLabel>Travel dates</FieldLabel>
          <Input
            required
            pattern=".*\S.*"
            name="dates"
            maxLength={70}
            placeholder="e.g. Spring (April), Autumn (October) or flexible"
          />
          <FieldError />
        </Field>
        <Field>
          <FieldLabel>Group size</FieldLabel>
          <Input
            required
            max={999}
            name="group"
            type="number"
            min={1}
            step={1}
            defaultValue="2"
          />
          <FieldError />
        </Field>
      </div>
      <NameAndNotesFields
        detailsLabel={config.details}
        placeholder={config.example}
        notes={notes}
      />
    </EnquiryShell>
  );
};

const buildPartnerDraft = (form: FormData): BuiltDraft => {
  const organisation = readFormText(form, "organisation");
  const noteLine = readFormText(form, "notes");

  const lines = [
    "Hello Frontier Treks,",
    "",
    `Organisation: ${organisation}`,
    `Role: ${readFormText(form, "role")}`,
    `Country: ${readFormText(form, "country")}`,
    "I would like to discuss working together.",
    ...(noteLine ? ["", noteLine] : []),
    "",
    readFormText(form, "name"),
  ];

  return {
    subject: organisation
      ? `Travel partnership: ${organisation}`
      : "Travel partnership",
    body: lines.join("\n"),
  };
};

export const PartnerEnquiryForm = () => {
  const primaryField = useRef<HTMLInputElement>(null);

  return (
    <EnquiryShell
      defaultSubject="Travel partnership"
      primaryFieldRef={primaryField}
      buildDraft={buildPartnerDraft}
    >
      <Field>
        <FieldLabel>Organisation</FieldLabel>
        <Input
          ref={primaryField}
          required
          pattern=".*\S.*"
          maxLength={140}
          name="organisation"
          placeholder="Agency, church, school or club name"
        />
        <FieldError />
      </Field>
      <div className="field-row">
        <Field>
          <FieldLabel>Your role</FieldLabel>
          <Input
            required
            pattern=".*\S.*"
            name="role"
            maxLength={70}
            placeholder="Job title"
          />
          <FieldError />
        </Field>
        <Field>
          <FieldLabel>Country</FieldLabel>
          <Input
            required
            name="country"
            autoComplete="country-name"
            maxLength={60}
            pattern=".*\S.*"
          />
          <FieldError />
        </Field>
      </div>
      <NameAndNotesFields
        detailsLabel="What would you like us to arrange?"
        placeholder="Group size, preferred dates, support needed and any ground logistics"
      />
    </EnquiryShell>
  );
};

const buildCommunityDraft = (form: FormData): BuiltDraft => {
  const topic = readFormText(form, "topic");
  const noteLine = readFormText(form, "notes");

  const lines = [
    "Hello Frontier Treks,",
    "",
    `I would like to learn more about ${topic}.`,
    ...(noteLine ? ["", noteLine] : []),
    "",
    readFormText(form, "name"),
  ];

  return {
    subject: topic ? `Community work: ${topic}` : "Community work",
    body: lines.join("\n"),
  };
};

export const CommunityEnquiryForm = () => {
  const primaryField = useRef<HTMLInputElement>(null);

  return (
    <EnquiryShell
      defaultSubject="Community work"
      primaryFieldRef={primaryField}
      buildDraft={buildCommunityDraft}
    >
      <Field>
        <FieldLabel>Project or topic</FieldLabel>
        <Input
          ref={primaryField}
          required
          pattern=".*\S.*"
          maxLength={140}
          name="topic"
          placeholder="Education, training or another topic"
        />
        <FieldError />
      </Field>
      <NameAndNotesFields
        detailsLabel="Your question"
        placeholder="Which community projects are active in Bhotkhola?"
      />
    </EnquiryShell>
  );
};

export const ShortlistTripPlanner = ({
  plannerTrips,
}: {
  plannerTrips: PlannerTrip[];
}) => {
  const snapshot = useSavedSnapshot();
  const saved = new Set(snapshot?.split(",").filter(Boolean));
  const selected = plannerTrips.filter(({ slug }) => saved.has(slug));
  const { initial, notes } = describeShortlist(selected);

  return (
    <TripEnquiryForm
      key={snapshot === null ? "pending" : "ready"}
      ready={snapshot !== null}
      initial={initial}
      notes={notes}
    />
  );
};
