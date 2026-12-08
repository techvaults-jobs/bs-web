"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2, RotateCcw } from "lucide-react";
import { RiLoginCircleLine } from "@remixicon/react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { enquiryLabels, enquirySchema, enquiryTypes, type Enquiry, type EnquiryInput } from "@/lib/enquiry";
import { divisions } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const MESSAGE_MAX = 2000;

const sectorOf = (value: string) => divisions.find((d) => d.slug === value)?.sector ?? "The Big Sek Group";

export function ContactForm({ variant = "default" }: { variant?: "default" | "glass" }) {
  if (variant === "glass") return <GlassForm />;
  return <FullForm />;
}

function FullForm() {
  const [sent, setSent] = useState<string | null>(null);
  const form = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: { enquiry: "general", name: "", email: "", phone: "", organisation: "", message: "", company_website: "" },
  });
  const { register, control, handleSubmit, formState, setValue, reset } = form;
  const { errors, isSubmitting } = formState;
  const messageLength = (useWatch({ control, name: "message" }) ?? "").length;

  // Preselect the division when arriving from a division CTA (?enquiry=slug)
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("enquiry");
    if (param && (enquiryTypes as readonly string[]).includes(param)) {
      setValue("enquiry", param as Enquiry["enquiry"]);
    }
  }, [setValue]);

  async function onSubmit(data: Enquiry) {
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setSent(data.name.split(" ")[0]);
      toast.success("Enquiry sent", { description: `Routed to ${enquiryLabels[data.enquiry]}.` });
      reset();
    } catch {
      toast.error("We couldn’t send your enquiry", { description: "Please check your connection and try again." });
    }
  }

  if (sent) {
    return (
      <div
        role="status"
        className="animate-in fade-in-0 zoom-in-95 rounded-3xl border border-line bg-white p-8 duration-700 ease-out-soft md:p-12"
      >
        <span className="grid size-14 place-items-center rounded-full bg-south-soft text-south-ink">
          <CheckCircle2 aria-hidden className="size-7 animate-in zoom-in-50 delay-200 duration-700 fill-mode-both" />
        </span>
        <h2 className="mt-8 text-h3">Thank you, {sent}. Your enquiry has been received.</h2>
        <p className="mt-3 max-w-lg text-muted">
          A member of our team will respond as soon as possible. Everything you have shared will be handled in confidence.
        </p>
        <Button variant="outline" className="mt-8" onClick={() => setSent(null)}>
          <RotateCcw aria-hidden />
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-3xl border border-line bg-white p-6 shadow-[0_30px_80px_-50px_rgba(24,31,48,0.4)] sm:p-8 md:p-12"
    >
      <FieldGroup className="gap-7">
        <Controller
          control={control}
          name="enquiry"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid || undefined}>
              <FieldLabel htmlFor="enquiry">How can we help?</FieldLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="enquiry" aria-invalid={fieldState.invalid} onBlur={field.onBlur}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent position="popper">
                  {enquiryTypes.map((value) => (
                    <SelectItem key={value} value={value}>
                      <span
                        aria-hidden
                        className={cn(
                          "size-2 rounded-full",
                          value === "the-resilient-soul" ? "bg-soul" : value === "southbridge-consulting" ? "bg-south" : "bg-gold",
                        )}
                      />
                      {enquiryLabels[value]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldDescription>{sectorOf(field.value)}</FieldDescription>
            </Field>
          )}
        />

        <div className="grid gap-7 sm:grid-cols-2">
          <TextField label="Full name" required error={errors.name?.message} {...register("name")} autoComplete="name" />
          <TextField
            label="Email address"
            required
            type="email"
            error={errors.email?.message}
            {...register("email")}
            autoComplete="email"
            inputMode="email"
          />
          <TextField
            label="Telephone"
            optional
            type="tel"
            error={errors.phone?.message}
            {...register("phone")}
            autoComplete="tel"
            inputMode="tel"
          />
          <TextField label="Organisation" optional {...register("organisation")} autoComplete="organization" />
        </div>

        <Field data-invalid={!!errors.message || undefined}>
          <div className="flex items-baseline justify-between gap-4">
            <FieldLabel htmlFor="message">
              Your message <span className="text-destructive" aria-hidden>*</span>
            </FieldLabel>
            <span
              aria-live="polite"
              className={cn("text-xs tabular-nums text-muted", messageLength > MESSAGE_MAX && "text-destructive")}
            >
              {messageLength.toLocaleString()} / {MESSAGE_MAX.toLocaleString()}
            </span>
          </div>
          <Textarea
            id="message"
            rows={5}
            placeholder="A few lines about what you’re looking for…"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : "message-hint"}
            {...register("message")}
          />
          {errors.message ? (
            <FieldError id="message-error">{errors.message.message}</FieldError>
          ) : (
            <FieldDescription id="message-hint">
              Please avoid sensitive personal or medical details here — we’ll arrange a private conversation.
            </FieldDescription>
          )}
        </Field>

        {/* Honeypot — hidden from people and assistive tech */}
        <div aria-hidden className="hidden">
          <label>
            Leave this field empty
            <input type="text" tabIndex={-1} autoComplete="off" {...register("company_website")} />
          </label>
        </div>

        <Controller
          control={control}
          name="consent"
          render={({ field, fieldState }) => (
            <Field orientation="horizontal" data-invalid={fieldState.invalid || undefined} className="items-start">
              <Checkbox
                id="consent"
                checked={field.value === true}
                onCheckedChange={(v) => field.onChange(v === true)}
                onBlur={field.onBlur}
                aria-invalid={fieldState.invalid}
                aria-describedby={fieldState.error ? "consent-error" : undefined}
              />
              <div className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="consent" className="block w-auto font-normal leading-relaxed text-muted">
                  I agree to The Big Sek Group using these details to respond to my enquiry, as described in the{" "}
                  <Link href="/privacy" className="font-semibold text-ink underline underline-offset-4">
                    privacy notice
                  </Link>
                  .
                </FieldLabel>
                {fieldState.error && <FieldError id="consent-error">{fieldState.error.message}</FieldError>}
              </div>
            </Field>
          )}
        />

        <div className="flex flex-col-reverse items-start gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">We aim to respond promptly and in confidence.</p>
          <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
            {isSubmitting ? (
              <>
                <Loader2 aria-hidden className="animate-spin" /> Sending…
              </>
            ) : (
              <>
                Send enquiry
                <ArrowRight aria-hidden data-icon="arrow" />
              </>
            )}
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}

type TextFieldProps = React.ComponentProps<"input"> & {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
};

function TextField({ label, name, error, required, optional, ...props }: TextFieldProps) {
  return (
    <Field data-invalid={!!error || undefined}>
      <FieldLabel htmlFor={name}>
        {label}
        {required && (
          <span className="text-destructive" aria-hidden>
            *
          </span>
        )}
        {optional && <span className="font-normal text-muted">(optional)</span>}
      </FieldLabel>
      <Input
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-required={required || undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        {...props}
      />
      {error && <FieldError id={`${name}-error`}>{error}</FieldError>}
    </Field>
  );
}

/** Template "Get Matched" form: underline fields on a glass panel (dark sections). */
function GlassForm() {
  const [sent, setSent] = useState(false);
  const { register, control, handleSubmit, formState, reset } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: { enquiry: "general", name: "", email: "", phone: "", organisation: "", message: "", company_website: "" },
  });
  const { errors, isSubmitting } = formState;

  async function onSubmit(data: Enquiry) {
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      reset();
    } catch {
      toast.error("We couldn’t send your enquiry", { description: "Please try again." });
    }
  }

  const line =
    "h-14 w-full border-0 border-b border-white/35 bg-transparent px-1 text-white placeholder:text-white/80 outline-none transition-colors focus:border-gold aria-invalid:border-[#ffc2c2]";
  const err = "mt-1.5 text-[0.8125rem] text-[#ffc2c2]";

  if (sent) {
    return (
      <div role="status" className="rounded-[1.25rem] border border-white/25 bg-white/10 p-9 backdrop-blur-md">
        <CheckCircle2 aria-hidden className="size-9 text-gold" />
        <p className="mt-5 font-serif text-[1.625rem] leading-snug">Thank you — your enquiry has been received.</p>
        <p className="mt-2 text-white/75">We’ll respond as soon as possible, in confidence.</p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm underline underline-offset-4">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      aria-label="Enquiry"
      className="rounded-[1.25rem] border border-white/25 bg-white/[0.07] p-6 backdrop-blur-md md:p-8"
    >
      <div className="space-y-2">
        <div>
          <label htmlFor="g-name" className="sr-only">Name</label>
          <input id="g-name" placeholder="Name" autoComplete="name" className={line} aria-invalid={!!errors.name} {...register("name")} />
          {errors.name && <p className={err}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="g-email" className="sr-only">E-mail</label>
          <input id="g-email" type="email" placeholder="E-mail" autoComplete="email" className={line} aria-invalid={!!errors.email} {...register("email")} />
          {errors.email && <p className={err}>{errors.email.message}</p>}
        </div>
        <Controller
          control={control}
          name="enquiry"
          render={({ field }) => (
            <div>
              <label htmlFor="g-enquiry" className="sr-only">Nature of enquiry</label>
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="g-enquiry"
                  className="h-14 rounded-none border-0 border-b border-white/35 bg-transparent px-1 text-white shadow-none hover:border-white/60 focus-visible:ring-0 data-[state=open]:ring-0 [&_svg]:text-white/80"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent position="popper">
                  {enquiryTypes.map((value) => (
                    <SelectItem key={value} value={value}>
                      {enquiryLabels[value]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        />
        <div>
          <label htmlFor="g-message" className="sr-only">Message</label>
          <textarea
            id="g-message"
            rows={3}
            placeholder="Message"
            className={cn(line, "h-auto min-h-24 resize-y py-4")}
            aria-invalid={!!errors.message}
            {...register("message")}
          />
          {errors.message && <p className={err}>{errors.message.message}</p>}
        </div>
      </div>

      <Controller
        control={control}
        name="consent"
        render={({ field, fieldState }) => (
          <div className="mt-6">
            <label className="flex items-start gap-3 text-[0.8125rem] leading-relaxed text-white/80">
              <Checkbox
                checked={field.value === true}
                onCheckedChange={(v) => field.onChange(v === true)}
                onBlur={field.onBlur}
                aria-invalid={fieldState.invalid}
                className="border-white/50 bg-transparent data-[state=checked]:border-gold data-[state=checked]:bg-gold data-[state=checked]:text-ink"
              />
              <span>
                I agree to my details being used to respond, as described in the{" "}
                <Link href="/privacy" className="underline underline-offset-4">privacy notice</Link>.
              </span>
            </label>
            {fieldState.error && <p className={err}>{fieldState.error.message}</p>}
          </div>
        )}
      />

      <div aria-hidden className="hidden">
        <input type="text" tabIndex={-1} autoComplete="off" {...register("company_website")} />
      </div>

      <Button type="submit" disabled={isSubmitting} className="mt-7 w-full">
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send Enquiry
            <RiLoginCircleLine aria-hidden data-icon="arrow" />
          </>
        )}
      </Button>
    </form>
  );
}
