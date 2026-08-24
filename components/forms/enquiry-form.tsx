"use client";

import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, ChevronDown, Clock, Loader2, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s()-]{7,15}$/;

export interface EnquiryFormProps {
  /** Names shown in the optional "interested in" select. */
  interests: string[];
}

interface EnquiryValues {
  name: string;
  contact: string;
  interest: string;
  message: string;
}

type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

type FieldKey = keyof EnquiryValues;

const initialValues: EnquiryValues = {
  name: "",
  contact: "",
  interest: "",
  message: "",
};

const fieldBase =
  "h-12 w-full rounded-lg border bg-white px-4 text-base text-text placeholder:text-support/40 transition-colors duration-150 focus:outline-none focus-visible:ring-2";
const fieldValid =
  "border-primary/20 focus-visible:border-primary focus-visible:ring-secondary-dark";
const fieldInvalid = "border-red-600 focus-visible:border-red-600 focus-visible:ring-red-600";

function validateField(key: FieldKey, value: string): string {
  switch (key) {
    case "name": {
      const trimmed = value.trim();
      if (!trimmed) return "Please tell us your name.";
      if (trimmed.length < 2) return "Your name needs at least two characters.";
      return "";
    }
    case "contact": {
      const trimmed = value.trim();
      if (!trimmed) return "Please add an email or phone number so we can reply.";
      if (!EMAIL_RE.test(trimmed) && !PHONE_RE.test(trimmed)) {
        return "That doesn't look like a valid email address or phone number.";
      }
      return "";
    }
    case "message": {
      const trimmed = value.trim();
      if (!trimmed) return "Please include a short message.";
      if (trimmed.length < 10) {
        return "A sentence or two helps us pull the right pieces for you.";
      }
      return "";
    }
    default:
      return "";
  }
}

// Submission seam — the single place that talks to a backend. Point this at a
// real email/form API later; every UI state around it stays untouched.
async function sendEnquiry(payload: EnquiryValues): Promise<void> {
  void payload;
  await new Promise((resolve) => setTimeout(resolve, 1400));
}

export function EnquiryForm({ interests }: EnquiryFormProps) {
  const [values, setValues] = useState<EnquiryValues>(initialValues);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [unexpectedError, setUnexpectedError] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (status === "success") {
      successRef.current?.focus();
    }
  }, [status]);

  const handleChange =
    (key: FieldKey) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = event.target.value;
      setValues((previous) => ({ ...previous, [key]: value }));
      if (attempted) {
        setErrors((previous) => ({
          ...previous,
          [key]: validateField(key, value) || undefined,
        }));
      }
    };

  const handleBlur = (key: FieldKey) => () => {
    if (!attempted && values[key].trim()) {
      setAttempted(true);
    }
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setUnexpectedError(false);
    setAttempted(true);

    const nextErrors: EnquiryErrors = {};
    (Object.keys(values) as FieldKey[]).forEach((key) => {
      const error = validateField(key, values[key]);
      if (error) nextErrors[key] = error;
    });
    setErrors(nextErrors);

    const firstInvalid = (Object.keys(nextErrors) as FieldKey[]).find((key) => nextErrors[key]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      await sendEnquiry(values);
      trackEvent("enquiry_submit", {
        label: values.interest || "general",
        location: window.location.pathname,
      });
      setStatus("success");
    } catch {
      setStatus("idle");
      setUnexpectedError(true);
    }
  }

  function resetForm() {
    setValues(initialValues);
    setErrors({});
    setAttempted(false);
    setUnexpectedError(false);
    setStatus("idle");
  }

  const errorProps = (key: FieldKey) =>
    ({
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? `${key}-error` : undefined,
      className: cn(fieldBase, attempted && errors[key] ? fieldInvalid : fieldValid),
    }) satisfies ComponentPropsWithoutRef<"input">;

  return (
    <div className="rounded-2xl border border-primary/10 bg-surface p-6 shadow-soft sm:p-8">
      {status === "success" ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="flex flex-col items-center py-8 text-center"
        >
          <span
            aria-hidden="true"
            className="flex size-14 items-center justify-center rounded-full bg-secondary/15 text-primary-dark"
          >
            <CheckCircle2 className="size-7" />
          </span>
          <h3
            ref={successRef}
            tabIndex={-1}
            className="mt-5 font-display text-2xl tracking-tight text-text focus-visible:outline-none"
          >
            Message sent — thank you.
          </h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-support/75">
            A stylist will get back to you within one business day, usually much sooner. If it is
            urgent, WhatsApp us and we will jump on it straight away.
          </p>
          <Button variant="secondary" size="md" className="mt-6" onClick={resetForm}>
            Send Another Message
          </Button>
        </motion.div>
      ) : (
        <>
          <h2 className="font-display text-xl tracking-tight text-text sm:text-2xl">
            Send an Enquiry
          </h2>
          <p className="mt-2 flex items-center gap-2 text-xs text-support/70">
            <Clock aria-hidden="true" className="size-3.5 shrink-0 text-secondary-dark" />
            We reply within one business day — usually much sooner.
          </p>

          {unexpectedError ? (
            <p
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-lg border border-red-600/30 bg-red-50 px-4 py-3 text-xs text-red-700"
            >
              <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
              Something went wrong sending your message — please try again, or reach us on WhatsApp.
            </p>
          ) : null}

          <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-text">
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="e.g. Adaeze Nwosu"
                value={values.name}
                onChange={handleChange("name")}
                onBlur={handleBlur("name")}
                {...errorProps("name")}
              />
              {errors.name ? (
                <p
                  id="name-error"
                  role="alert"
                  className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle aria-hidden="true" className="mt-px size-3.5 shrink-0" />
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="contact" className="mb-1.5 block text-sm font-medium text-text">
                Email or Phone
              </label>
              <input
                id="contact"
                name="contact"
                type="text"
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com or +234 …"
                value={values.contact}
                onChange={handleChange("contact")}
                onBlur={handleBlur("contact")}
                {...errorProps("contact")}
              />
              {errors.contact ? (
                <p
                  id="contact-error"
                  role="alert"
                  className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle aria-hidden="true" className="mt-px size-3.5 shrink-0" />
                  {errors.contact}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="interest" className="mb-1.5 block text-sm font-medium text-text">
                Interested In <span className="font-normal text-support/50">(optional)</span>
              </label>
              <div className="relative">
                <select
                  id="interest"
                  name="interest"
                  value={values.interest}
                  onChange={handleChange("interest")}
                  onBlur={handleBlur("interest")}
                  className={cn(
                    fieldBase,
                    fieldValid,
                    "appearance-none pr-10",
                    !values.interest && "text-support/50",
                  )}
                >
                  <option value="">Not sure yet — surprise me</option>
                  {interests.map((interest) => (
                    <option key={interest} value={interest}>
                      {interest}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-support/70"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-text">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell us about the occasion, dates, or pieces you have in mind…"
                value={values.message}
                onChange={handleChange("message")}
                onBlur={handleBlur("message")}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={cn(
                  fieldBase,
                  attempted && errors.message ? fieldInvalid : fieldValid,
                  "h-auto resize-y py-3 leading-relaxed",
                )}
              />
              {errors.message ? (
                <p
                  id="message-error"
                  role="alert"
                  className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle aria-hidden="true" className="mt-px size-3.5 shrink-0" />
                  {errors.message}
                </p>
              ) : null}
            </div>

            <Button type="submit" size="lg" fullWidth disabled={status === "submitting"}>
              {status === "submitting" ? (
                <>
                  <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  <Send aria-hidden="true" className="size-4" />
                  Send Enquiry
                </>
              )}
            </Button>
            <p aria-live="polite" className="sr-only">
              {status === "submitting" ? "Sending your enquiry." : ""}
            </p>
          </form>
        </>
      )}
    </div>
  );
}
