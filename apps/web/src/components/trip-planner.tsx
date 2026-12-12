"use client";

import { ArrowRight, Copy, Mail } from "lucide-react";
import { useRef, useState } from "react";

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
  initial?: string;
  notes?: string;
  shortlist: boolean;
}

export const TripPlanner = ({ initial, notes, shortlist }: PlannerProps) => {
  const snapshot = useSavedSnapshot();

  const saved = new Set(shortlist ? snapshot?.split(",") : []);

  const selected = trips.filter(({ slug }) => saved.has(slug));

  const comparing = selected.length > 1;

  const names = new Intl.ListFormat("en-GB").format(
    selected.map((trip) => trip.name)
  );

  const prompt = comparing
    ? `Could you compare ${names} for our group? We’d like to understand the longest walking day, overnight stops and cost of each option.`
    : selected[0]?.question;

  return (
    <EnquiryForm
      key={snapshot === null ? "pending" : "ready"}
      ready={snapshot !== null}
      initial={
        initial ?? (comparing ? "comparing routes in Nepal" : selected[0]?.name)
      }
      notes={notes ?? prompt}
    />
  );
};

const EnquiryForm = ({
  initial,
  notes,
  ready,
}: {
  initial?: string;
  notes?: string;
  ready: boolean;
}) => {
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");
  const preview = useRef<HTMLHeadingElement>(null);
  const route = useRef<HTMLInputElement>(null);

  const review = (form: FormData) => {
    const text = (field: string) => {
      const value = form.get(field);

      return value === null || value instanceof File ? "" : value.trim();
    };

    const lines = [
      "Hello Frontier Treks,",
      "",
      `I’m interested in ${text("trip")}.`,
      `Travel dates: ${text("dates")}`,
      `Group size: ${text("group")}`,
      text("notes"),
      "",
      "Could you send a suggested itinerary, available dates and a quote?",
      "",
      text("name"),
    ];

    setMessage(lines.join("\n"));
    setFeedback("");
    requestAnimationFrame(() => preview.current?.focus());
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setFeedback("Enquiry copied.");
    } catch {
      setFeedback("Select the message above to copy it manually.");
    }
  };

  return (
    <div className="planner-panel">
      <noscript>
        Please email or call the office above. The draft editor needs
        JavaScript.
      </noscript>
      <form
        method="post"
        hidden={Boolean(message)}
        onSubmit={(event) => {
          event.preventDefault();
          review(new FormData(event.currentTarget));
        }}
      >
        <fieldset disabled={!ready}>
          <FieldGroup>
            <Field>
              <FieldLabel>Trip or destination</FieldLabel>
              <Input
                ref={route}
                required
                pattern=".*\S.*"
                maxLength={90}
                name="trip"
                defaultValue={initial}
                placeholder="A route, region or custom trip"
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
                  placeholder="Month or flexible"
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
                Anything else? <span>(Optional)</span>
              </FieldLabel>
              <Textarea
                rows={notes !== undefined && notes.length > 135 ? 7 : 4}
                name="notes"
                defaultValue={notes}
                maxLength={500}
                placeholder="Your experience, preferred pace or questions"
              />
              <FieldError />
            </Field>
          </FieldGroup>
        </fieldset>
        <p>Review your enquiry here, then send it from your email app.</p>
        <Button disabled={!ready} type="submit" className="cta">
          Review enquiry <ArrowRight />
        </Button>
      </form>
      {message && (
        <div className="review-enquiry">
          <h2 ref={preview} tabIndex={-1}>
            Your enquiry
          </h2>
          <p>
            Send to <strong>{contact.email}</strong> from your email app.
          </p>
          <pre>{message}</pre>
          <div className="detail-actions">
            <a
              className="cta"
              href={`mailto:${contact.email}?subject=Trip%20enquiry&body=${encodeURIComponent(message)}`}
            >
              <Mail size={18} />
              Open email app
            </a>
            <Button variant="outline" className="copy" onClick={copy}>
              <Copy />
              Copy message
            </Button>
          </div>
          <output>{feedback}</output>
          <Button
            variant="link"
            onClick={() => {
              setMessage("");
              requestAnimationFrame(() => route.current?.focus());
            }}
          >
            Edit enquiry
          </Button>
        </div>
      )}
    </div>
  );
};
