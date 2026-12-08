"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { divisions } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3.5 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold aria-[invalid=true]:border-red-700";

const enquiryOptions = [
  ...divisions.map((d) => ({ value: d.slug, label: d.name })),
  { value: "general", label: "General enquiry — The Big Sek Group" },
];

export function ContactForm() {
  const enquiryRef = useRef<HTMLSelectElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Preselect the division when arriving from a division CTA (?enquiry=slug)
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("enquiry");
    if (param && enquiryRef.current && enquiryOptions.some((o) => o.value === param)) enquiryRef.current.value = param;
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? "")) next.email = "Please enter a valid email address.";
    if (!data.message?.trim()) next.message = "Please tell us briefly how we can help.";
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-3xl border border-line bg-white p-8 md:p-12">
        <CheckCircle2 aria-hidden className="size-10 text-south" />
        <h2 className="mt-6 text-h3">Thank you — your enquiry has been received.</h2>
        <p className="mt-3 text-muted">
          A member of our team will respond as soon as possible. Your details will be handled in confidence.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 font-semibold text-gold-ink underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-3xl border border-line bg-white p-6 sm:p-8 md:p-12">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="relative sm:col-span-2">
          <label htmlFor="enquiry" className="text-sm font-semibold">
            Nature of enquiry
          </label>
          <select
            id="enquiry"
            name="enquiry"
            ref={enquiryRef}
            defaultValue="general"
            className={clsx(field, "appearance-none pr-11")}
          >
            {enquiryOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute bottom-4 right-4 size-5 text-ink/60" />
        </div>

        <Field label="Full name" name="name" autoComplete="name" error={errors.name} required />
        <Field label="Email address" name="email" type="email" autoComplete="email" error={errors.email} required />
        <Field label="Telephone (optional)" name="phone" type="tel" autoComplete="tel" />
        <Field label="Organisation (optional)" name="organisation" autoComplete="organization" />

        <div className="sm:col-span-2">
          <label htmlFor="message" className="text-sm font-semibold">
            How can we help? <span className="text-red-700" aria-hidden>*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={clsx(field, "resize-y")}
          />
          {errors.message && (
            <p id="message-error" className="mt-2 text-sm text-red-700">
              {errors.message}
            </p>
          )}
        </div>

        {/* Honeypot */}
        <div aria-hidden className="hidden">
          <label>
            Leave this field empty
            <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted">
        Please avoid sharing sensitive personal or medical details here. We will arrange a private conversation. See
        our{" "}
        <a href="/privacy" className="underline underline-offset-4 hover:text-ink">
          privacy notice
        </a>
        .
      </p>

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          Something went wrong sending your enquiry. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-7 font-semibold text-ivory transition-colors hover:bg-ink-800 disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? (
          <>
            <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send enquiry
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  error,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold">
        {label} {required && <span className="text-red-700" aria-hidden>*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={field}
      />
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
