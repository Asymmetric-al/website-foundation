"use client";

import { ArrowRight, Check, Copy, Mail } from "lucide-react";
import {
  Activity,
  ViewTransition,
  startTransition,
  useRef,
  useState,
  useLayoutEffect,
} from "react";

import { useSavedSnapshot } from "@/components/saved-trips";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contact } from "@/lib/contact";
import { trips } from "@/lib/trips";

interface PlannerProps {
  purpose?: string;
  initial?: string;
  notes?: string;
  shortlist: boolean;
}

export const TripPlanner = ({
  initial,
  notes,
  shortlist,
  purpose,
}: PlannerProps) => {
  const snapshot = useSavedSnapshot();

  const saved = new Set(shortlist ? snapshot?.split(",") : []);

  const selected = trips.filter(({ slug }) => saved.has(slug));

  const comparing = selected.length > 1;

  const names = new Intl.ListFormat("en-GB").format(
    selected.map((trip) => trip.name)
  );

  const prompt = comparing
    ? `Could you compare ${names} for our group? How much time would we need for each trip, what experience would you recommend and what would the price include?`
    : selected[0]?.question;

  return (
    <EnquiryForm
      key={snapshot === null ? "pending" : "ready"}
      purpose={purpose}
      ready={snapshot !== null}
      initial={
        initial ?? (comparing ? "comparing these trips" : selected[0]?.name)
      }
      notes={notes ?? prompt}
    />
  );
};

const fieldsFor = (purpose?: string) => {
  if (purpose === "partner") {
    return {
      subject: "Travel partnership",
      label: "Organisation",
      hint: "Agency, club or group name",
      details: "What would you like us to arrange?",
      example: "Group size, preferred dates and what you’d like us to arrange",
    };
  }

  if (purpose === "community") {
    return {
      subject: "Community work",
      label: "Project or topic",
      hint: "Schooling, training or another topic",
      details: "Your question",
      example: "Which projects are active in Bhotkhola?",
    };
  }

  if (purpose === "guide") {
    return {
      subject: "Guide enquiry",
      label: "Trip or destination",
      hint: "A route or region",
      details: "Questions for the guide",
      example: "Route experience or languages",
    };
  }

  const custom = purpose === "custom";

  return {
    subject: custom ? "Custom trip" : "Trip enquiry",
    label: "Trip or destination",
    hint: "A route, region or custom trip",
    details: "Anything else?",
    example: custom
      ? "Days available, room preferences and budget per person with currency"
      : "Your experience, preferred pace or questions",
  };
};

const EnquiryForm = ({
  initial,
  notes,
  ready,
  purpose,
}: {
  purpose?: string;
  initial?: string;
  notes?: string;
  ready: boolean;
}) => {
  const partner = purpose === "partner";
  const community = purpose === "community";

  const fields = fieldsFor(purpose);

  const [message, setMessage] = useState("");

  const [copyStatus, setCopyStatus] = useState<"copied" | "failed" | null>(
    null
  );

  const preview = useRef<HTMLHeadingElement>(null);
  const route = useRef<HTMLInputElement>(null);

  const restoreField = useRef(false);

  useLayoutEffect(() => {
    if (message) {
      preview.current?.focus();
    } else if (restoreField.current) {
      restoreField.current = false;
      route.current?.focus();
    }
  }, [message]);

  const review = (form: FormData) => {
    const text = (field: string) => {
      const value = form.get(field);

      return value === null || value instanceof File ? "" : value.trim();
    };

    const request = () => {
      if (partner) {
        return [
          `Organisation: ${text("trip")}`,
          `Role: ${text("dates")}`,
          `Country: ${text("group")}`,
          "I would like to discuss working together.",
        ];
      }

      if (community) {
        return [`I would like to learn more about ${text("trip")}.`];
      }

      return [
        `I’m interested in ${text("trip")}.`,
        `Travel dates: ${text("dates")}`,
        `Group size: ${text("group")}`,
      ];
    };

    const lines = [
      "Hello Frontier Treks,",
      "",
      ...request(),
      text("notes"),
      "",
      ...(partner || community || purpose === "guide"
        ? []
        : [
            "Could you send a suggested itinerary, available dates and a quote?",
          ]),
      "",
      text("name"),
    ];

    startTransition(() => {
      setMessage(lines.join("\n"));
      setCopyStatus(null);
    });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  return (
    <div className="planner-panel">
      <ol className="form-progress" aria-label="Enquiry steps">
        <li aria-current={message ? "false" : "step"}>1. Details</li>
        <li aria-current={message ? "step" : "false"}>2. Review &amp; send</li>
      </ol>
      <noscript>
        Please email or call the office above. The draft editor needs
        JavaScript.
      </noscript>
      <Activity mode={message ? "hidden" : "visible"}>
        <ViewTransition default="none" enter="fade-in" exit="fade-out">
          <form
            method="post"
            onSubmit={(event) => {
              event.preventDefault();
              review(new FormData(event.currentTarget));
            }}
          >
            <fieldset disabled={!ready}>
              <FieldGroup>
                <Field>
                  <FieldLabel>{fields.label}</FieldLabel>
                  <Input
                    ref={route}
                    required
                    pattern=".*\S.*"
                    maxLength={90}
                    name="trip"
                    defaultValue={initial}
                    placeholder={fields.hint}
                  />
                  <FieldError />
                </Field>
                {!community && (
                  <div className="field-row">
                    <Field>
                      <FieldLabel>
                        {partner ? "Your role" : "Travel dates"}
                      </FieldLabel>
                      <Input
                        required
                        pattern=".*\S.*"
                        name="dates"
                        maxLength={70}
                        placeholder={
                          partner ? "Job title" : "October or flexible"
                        }
                      />
                      <FieldError />
                    </Field>
                    <Field>
                      <FieldLabel>
                        {partner ? "Country" : "Group size"}
                      </FieldLabel>
                      {partner ? (
                        <Input
                          required
                          name="group"
                          maxLength={60}
                          pattern=".*\S.*"
                        />
                      ) : (
                        <Input
                          required
                          max={999}
                          name="group"
                          type="number"
                          min={1}
                          step={1}
                          defaultValue="2"
                        />
                      )}
                      <FieldError />
                    </Field>
                  </div>
                )}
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
                    {fields.details} <span>(Optional)</span>
                  </FieldLabel>
                  <Textarea
                    rows={notes !== undefined && notes.length > 135 ? 7 : 4}
                    name="notes"
                    defaultValue={notes}
                    maxLength={2000}
                    placeholder={fields.example}
                  />
                  <FieldError />
                </Field>
              </FieldGroup>
            </fieldset>
            <p>
              You can edit your draft after reviewing it. Nothing is sent here.
            </p>
            <Button disabled={!ready} type="submit" className="cta">
              Review enquiry <ArrowRight />
            </Button>
          </form>
        </ViewTransition>
      </Activity>
      {message && (
        <ViewTransition default="none" enter="slide-up" exit="slide-down">
          <div className="review-enquiry">
            <h2 ref={preview} tabIndex={-1}>
              Your enquiry
            </h2>
            <p>
              Send this from your email app or copy it into a new email to{" "}
              <strong>{contact.email}</strong>.
            </p>
            <pre>{message}</pre>
            <div className="detail-actions">
              <a
                className="cta"
                href={`mailto:${contact.email}?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(message)}`}
              >
                <Mail size={18} />
                Open email app
              </a>
              <Button variant="outline" className="copy" onClick={copy}>
                {copyStatus === "copied" ? (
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
            <output>
              {copyStatus === "copied" &&
                "Enquiry copied. Paste it into a new email to send it."}
              {copyStatus === "failed" &&
                "Couldn’t copy the message. Select the text above and copy it manually."}
            </output>
            <Button
              variant="link"
              onClick={() => {
                restoreField.current = true;
                startTransition(() => {
                  setMessage("");
                });
              }}
            >
              Edit enquiry
            </Button>
          </div>
        </ViewTransition>
      )}
    </div>
  );
};
