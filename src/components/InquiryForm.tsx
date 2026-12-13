"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail, MessageSquare } from "lucide-react";
import { BRAND } from "@/data/brand";

export type InquiryDivision = "projects" | "learning" | "events" | "general";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const DIVISION_OPTIONS: {
  id: InquiryDivision;
  label: string;
  sublabel: string;
  contextLabel: string;
  contextPlaceholder: string;
}[] = [
  {
    id: "projects",
    label: "Invytra Projects",
    sublabel: "Websites, apps & software systems",
    contextLabel: "Project Type & Stage",
    contextPlaceholder: "e.g., Business site, MVP, or capstone",
  },
  {
    id: "learning",
    label: "Invytra Learning",
    sublabel: "1:1 tutoring & mentorship",
    contextLabel: "Student Level & Focus",
    contextPlaceholder: "e.g., Class 10 Maths or Python 1:1",
  },
  {
    id: "events",
    label: "Invytra Events",
    sublabel: "Digital invitations & event sites",
    contextLabel: "Occasion & Target Date",
    contextPlaceholder: "e.g., Wedding invite, Dec 2026",
  },
  {
    id: "general",
    label: "General Enquiry",
    sublabel: "Partnerships or anything else",
    contextLabel: "Topic",
    contextPlaceholder: "e.g., Studio collaboration",
  },
];

interface InquiryFormProps {
  initialDivision?: InquiryDivision;
}

export function InquiryForm({ initialDivision = "projects" }: InquiryFormProps) {
  const [division, setDivision] = useState<InquiryDivision>(initialDivision);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [contextDetail, setContextDetail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submittedState, setSubmittedState] = useState<{
    divisionLabel: string;
    deliveryMode: string;
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  const selectedOption =
    DIVISION_OPTIONS.find((opt) => opt.id === division) ?? DIVISION_OPTIONS[0];

  function validateForm(): FieldErrors {
    const errors: FieldErrors = {};
    if (name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      errors.message =
        "Please include a short description (at least 10 characters).";
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setError("Please fix the highlighted required fields before submitting.");
      const firstInvalidId = validationErrors.name
        ? "contact-name"
        : validationErrors.email
        ? "contact-email"
        : "contact-message";
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    setFieldErrors({});

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          division,
          contextDetail: contextDetail.trim(),
          message: message.trim(),
          website: honeypot,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.ok) {
        setError(result.error ?? "Please review your inputs and try again.");
        return;
      }

      const formattedSummary = [
        `Hello Invytra,`,
        `Division: ${selectedOption.label}`,
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        phone.trim() ? `Phone: ${phone.trim()}` : null,
        contextDetail.trim()
          ? `${selectedOption.contextLabel}: ${contextDetail.trim()}`
          : null,
        `Details: ${message.trim()}`,
      ]
        .filter(Boolean)
        .join("\n");

      const whatsappUrl = `https://wa.me/918606159002?text=${encodeURIComponent(
        formattedSummary
      )}`;
      const mailtoUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(
        `[${selectedOption.label}] Enquiry from ${name.trim()}`
      )}&body=${encodeURIComponent(formattedSummary)}`;

      setSubmittedState({
        divisionLabel: selectedOption.label,
        deliveryMode: result.deliveryMode ?? "direct-handoff",
        whatsappUrl,
        mailtoUrl,
      });
    } catch {
      setError("Network error while sending your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedState) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-warm-grey bg-soft-white p-8 sm:p-10"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-burnt-orange/15 text-burnt-orange">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-6 font-display text-2xl font-semibold text-charcoal">
          Your enquiry has been prepared &amp; validated.
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Thank you, <span className="font-medium text-charcoal">{name}</span>.
          {submittedState.deliveryMode === "direct-handoff"
            ? " To connect immediately with our team for "
            : " Your enquiry has been logged for "}
          <span className="font-medium text-charcoal">
            {submittedState.divisionLabel}
          </span>
          {submittedState.deliveryMode === "direct-handoff"
            ? ", choose your preferred direct channel below with your brief pre-filled."
            : ". You can also open a direct thread on WhatsApp or email below for faster response."}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={submittedState.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-burnt-orange px-6 text-sm font-medium text-soft-white transition-colors hover:bg-burnt-orange-hover"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Send via WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={submittedState.mailtoUrl}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-charcoal/20 bg-warm-ivory px-6 text-sm font-medium text-charcoal transition-colors hover:border-charcoal"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Send via Email</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedState(null);
            setMessage("");
            setContextDetail("");
          }}
          className="mt-8 text-sm font-medium text-muted underline underline-offset-4 hover:text-charcoal"
        >
          Start another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-warm-grey bg-soft-white p-6 sm:p-10"
    >
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-burnt-orange">
          01 // Select Division
        </span>
        <div
          role="radiogroup"
          aria-label="Invytra division"
          className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {DIVISION_OPTIONS.map((opt) => {
            const active = division === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setDivision(opt.id)}
                className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-colors ${
                  active
                    ? "border-burnt-orange bg-warm-ivory"
                    : "border-warm-grey bg-soft-white hover:border-charcoal/30"
                }`}
              >
                <span className="text-sm font-semibold text-charcoal">
                  {opt.label}
                </span>
                <span className="mt-1 text-xs text-muted">{opt.sublabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Honeypot input hidden from visual and assistive users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-8 space-y-5">
        <span className="block font-mono text-xs uppercase tracking-[0.18em] text-burnt-orange">
          02 // Your Details
        </span>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-charcoal"
            >
              Full Name <span className="text-burnt-orange">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              value={name}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? "error-contact-name" : undefined}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) {
                  setFieldErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              placeholder="Your name"
              className={`mt-2 h-12 w-full rounded-xl border bg-warm-ivory/40 px-4 text-sm text-charcoal placeholder:text-muted/60 focus:bg-soft-white focus:outline-none ${
                fieldErrors.name
                  ? "border-burnt-orange ring-1 ring-burnt-orange/40"
                  : "border-warm-grey focus:border-burnt-orange"
              }`}
            />
            {fieldErrors.name && (
              <p
                id="error-contact-name"
                role="alert"
                className="mt-1.5 text-xs font-medium text-burnt-orange"
              >
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-charcoal"
            >
              Email Address <span className="text-burnt-orange">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "error-contact-email" : undefined}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              placeholder="you@example.com"
              className={`mt-2 h-12 w-full rounded-xl border bg-warm-ivory/40 px-4 text-sm text-charcoal placeholder:text-muted/60 focus:bg-soft-white focus:outline-none ${
                fieldErrors.email
                  ? "border-burnt-orange ring-1 ring-burnt-orange/40"
                  : "border-warm-grey focus:border-burnt-orange"
              }`}
            />
            {fieldErrors.email && (
              <p
                id="error-contact-email"
                role="alert"
                className="mt-1.5 text-xs font-medium text-burnt-orange"
              >
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-sm font-medium text-charcoal"
            >
              Phone or WhatsApp{" "}
              <span className="text-xs font-normal text-muted">(Optional)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 ..."
              className="mt-2 h-12 w-full rounded-xl border border-warm-grey bg-warm-ivory/40 px-4 text-sm text-charcoal placeholder:text-muted/60 focus:border-burnt-orange focus:bg-soft-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-context"
              className="block text-sm font-medium text-charcoal"
            >
              {selectedOption.contextLabel}{" "}
              <span className="text-xs font-normal text-muted">(Optional)</span>
            </label>
            <input
              id="contact-context"
              name="contextDetail"
              type="text"
              value={contextDetail}
              onChange={(e) => setContextDetail(e.target.value)}
              placeholder={selectedOption.contextPlaceholder}
              className="mt-2 h-12 w-full rounded-xl border border-warm-grey bg-warm-ivory/40 px-4 text-sm text-charcoal placeholder:text-muted/60 focus:border-burnt-orange focus:bg-soft-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-charcoal"
          >
            How can we help? <span className="text-burnt-orange">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            rows={5}
            value={message}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? "error-contact-message" : undefined}
            onChange={(e) => {
              setMessage(e.target.value);
              if (fieldErrors.message) {
                setFieldErrors((prev) => ({ ...prev, message: undefined }));
              }
            }}
            placeholder="Share your goals, timeline, or questions. Even a few lines is enough to begin."
            className={`mt-2 w-full rounded-xl border bg-warm-ivory/40 p-4 text-sm text-charcoal placeholder:text-muted/60 focus:bg-soft-white focus:outline-none ${
              fieldErrors.message
                ? "border-burnt-orange ring-1 ring-burnt-orange/40"
                : "border-warm-grey focus:border-burnt-orange"
            }`}
          />
          {fieldErrors.message && (
            <p
              id="error-contact-message"
              role="alert"
              className="mt-1.5 text-xs font-medium text-burnt-orange"
            >
              {fieldErrors.message}
            </p>
          )}
        </div>
      </div>

      <div aria-live="polite" aria-atomic="true">
        {error && (
          <p
            role="alert"
            className="mt-5 rounded-xl border border-burnt-orange/40 bg-burnt-orange/10 px-4 py-3 text-sm font-medium text-deep-brown"
          >
            {error}
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted">
          Enquiries are reviewed directly with zero automated spam. By
          submitting, you agree to our{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-charcoal underline underline-offset-2 hover:text-burnt-orange"
          >
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link
            href="/terms-and-conditions"
            className="font-medium text-charcoal underline underline-offset-2 hover:text-burnt-orange"
          >
            Terms &amp; Conditions
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-charcoal px-8 text-sm font-medium text-soft-white transition-colors hover:bg-burnt-orange disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{submitting ? "Sending..." : "Submit Enquiry"}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
