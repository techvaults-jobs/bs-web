"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2, RotateCcw } from "lucide-react";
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

export function ContactForm() {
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
