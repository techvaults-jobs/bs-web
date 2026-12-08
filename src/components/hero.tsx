"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLenis } from "lenis/react";
import {
  RiArrowDownLine,
  RiArrowRightUpLine,
  RiCalendarLine,
  RiCheckboxCircleLine,
  RiLoader4Line,
  RiLoginCircleLine,
  RiPauseLine,
  RiPlayLine,
  RiServiceLine,
  RiSunLine,
} from "@remixicon/react";
import { cn } from "@/lib/utils";
import { bookingSchema, type Booking, type BookingInput } from "@/lib/enquiry";
import { heroSlides, sessionTypes } from "@/lib/site";
import { Underline } from "./blocks";
import { Eyebrow } from "./kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const SLIDE_MS = 7000;

const cards = [
  { title: "Psychotherapy", icon: RiServiceLine, href: "/the-resilient-soul#services" },
  { title: "Counselling", icon: RiSunLine, href: "/the-resilient-soul#services" },
  { title: "Book a Session", icon: RiCalendarLine, href: "#quick-booking", accent: true }, // toggles the booking form
] as const;

/** Home hero (template layout): photo slider, headline, three service cards and a quick-booking bar. */
export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  // The first headline paints immediately (it is the LCP element); later slides animate in
  const [rotated, setRotated] = useState(false);
  const show = (i: number) => {
    setRotated(true);
    setIndex(i);
  };
  // Quick-booking form is hidden until "Book a Session" is chosen
  const lenis = useLenis();
  const [formOpen, setFormOpen] = useState(false);
  const openForm = (focus: boolean) => {
    setFormOpen(true);
    // Wait for the panel to expand, then bring it into view
    setTimeout(() => {
      const el = document.getElementById("quick-booking");
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: -140 });
      else el.scrollIntoView({ behavior: "smooth", block: "center" });
      if (focus) document.getElementById("qb-name")?.focus({ preventScroll: true });
    }, 450);
  };
  // Any "Book a Session" link on the site (/#quick-booking or /#book) opens the form
  useEffect(() => {
    const isBookingHash = (h: string) => h === "#quick-booking" || h === "#book";
    // Arriving from another page via /#quick-booking: open once mounted
    const initial = isBookingHash(window.location.hash) ? setTimeout(() => openForm(false), 0) : undefined;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname === window.location.pathname && isBookingHash(url.hash)) {
        e.preventDefault();
        openForm(true);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => {
      clearTimeout(initial);
      document.removeEventListener("click", onClick, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lenis]);

  // Load later slides only after the first has painted (keeps LCP lean)
  const [loadRest, setLoadRest] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoadRest(true), 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (paused || hovered || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!loadRest) return;
    const t = setTimeout(() => show((index + 1) % heroSlides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, paused, hovered, loadRest]);

  const slide = heroSlides[index];

  return (
    <section
      id="book"
      aria-roledescription="carousel"
      aria-label="Introduction"
      className="relative overflow-hidden bg-ink pb-[clamp(5rem,9vw,8rem)] text-white"
    >
      {/* Slides */}
      <div className="absolute inset-0" aria-hidden>
        {heroSlides.map((s, i) => (i > 0 && !loadRest ? null : (
          <div
            key={s.image}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1400ms] ease-in-out-soft",
              i === index ? "opacity-100" : "opacity-0",
            )}
          >
            <Image
              src={s.image}
              alt=""
              fill
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : "auto"}
              sizes="100vw"
              className={cn(
                "object-cover object-[60%_40%]",
                i === index && "animate-[kenburns_12s_ease-out_both]",
              )}
            />
          </div>
        )))}
        <div className="absolute inset-0 bg-ink/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/40 to-transparent" />
      </div>

      <div
        className="container-page relative pt-36 md:pt-44 lg:pt-52"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setHovered(true)}
        onBlurCapture={() => setHovered(false)}
      >
        {/* Per-slide headline — keyed so the entrance replays on each slide */}
        <div key={index} aria-live="polite" className="max-w-4xl">
          <div className={cn(rotated && "animate-fade")}>
            <Eyebrow dark className="mb-5">
              {slide.eyebrow}
            </Eyebrow>
          </div>
          <h1 className="draw-in text-display text-white">
            <span className={cn("block", rotated && "animate-rise [animation-delay:80ms]")}>{slide.title}</span>
            <span className={cn("block", rotated && "animate-rise [animation-delay:220ms]")}>
              <Underline>{slide.accent}</Underline>
            </span>
          </h1>
        </div>

        {/* Three template cards (titles + icons) */}
        <ul className="mt-12 grid animate-fade overflow-hidden rounded-[1.25rem] [animation-delay:450ms] sm:grid-cols-3 md:mt-16">
          {cards.map(({ title, icon: Icon, href, ...c }) => (
            <li key={title} className={cn("accent" in c ? "bg-gold text-ink" : "bg-[#262c3b]/75 backdrop-blur-md", "group")}>
              {"accent" in c ? (
                <button
                  type="button"
                  aria-expanded={formOpen}
                  aria-controls="quick-booking-panel"
                  onClick={() => (formOpen ? setFormOpen(false) : openForm(true))}
                  className="flex h-full w-full items-center justify-between gap-4 px-7 py-7 text-left transition-colors duration-500 hover:bg-[#c9a873] md:px-9 md:py-9"
                >
                  <span className="flex items-center gap-4">
                    <Icon aria-hidden className="size-9 shrink-0 text-ink md:size-10" />
                    <span className="font-serif text-[1.625rem] leading-none md:text-[2rem]">{title}</span>
                  </span>
                  <RiArrowDownLine
                    aria-hidden
                    className={cn("size-5 shrink-0 text-ink/70 transition-transform duration-500 ease-out-soft", formOpen && "rotate-180")}
                  />
                </button>
              ) : (
                <Link
                  href={href}
                  className="flex h-full items-center justify-between gap-4 px-7 py-7 transition-colors duration-500 hover:bg-white/[0.06] md:px-9 md:py-9"
                >
                  <span className="flex items-center gap-4">
                    <Icon aria-hidden className="size-9 shrink-0 text-gold md:size-10" />
                    <span className="font-serif text-[1.625rem] leading-none md:text-[2rem]">{title}</span>
                  </span>
                  <RiArrowRightUpLine
                    aria-hidden
                    className="size-5 shrink-0 text-white/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Quick booking — revealed by the "Book a Session" card */}
        <div
          id="quick-booking-panel"
          inert={!formOpen}
          className={cn(
            "grid transition-[grid-template-rows,opacity,margin] duration-500 ease-out-soft",
            formOpen ? "mt-4 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <QuickBooking />
          </div>
        </div>

        {/* Slider controls */}
        <div className="mt-8 flex items-center gap-3">
          {heroSlides.map((s, i) => (
            <button
              key={s.image}
              type="button"
              onClick={() => show(i)}
              aria-label={`Show slide ${i + 1} of ${heroSlides.length}`}
              aria-current={i === index}
              className="group grid h-8 place-items-center"
            >
              <span
                className={cn(
                  "block h-1 rounded-full transition-all duration-500",
                  i === index ? "w-10 bg-gold" : "w-5 bg-white/40 group-hover:bg-white/70",
                )}
              />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="ml-1 grid size-8 place-items-center rounded-full border border-white/30 text-white/80 hover:border-white hover:text-white"
          >
            {paused ? <RiPlayLine className="size-4" aria-hidden /> : <RiPauseLine className="size-4" aria-hidden />}
          </button>
        </div>
      </div>
    </section>
  );
}

function QuickBooking() {
  const [sent, setSent] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const { register, control, handleSubmit, formState, reset } = useForm<BookingInput, unknown, Booking>({
    resolver: zodResolver(bookingSchema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", email: "", session: "", company_website: "" },
  });
  const { errors, isSubmitting } = formState;

  async function onSubmit(data: Booking) {
    setFailed(false);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setSent(data.name.split(" ")[0]);
      reset();
    } catch {
      setFailed(true);
    }
  }

  const label = "mb-2 block text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-white/80";
  const error = "mt-1.5 text-[0.8125rem] text-[#ffc2c2]";

  if (sent) {
    return (
      <div
        role="status"
        className="flex animate-in items-center gap-4 rounded-[1.25rem] border border-white/15 bg-white/10 p-6 backdrop-blur-md fade-in-0 zoom-in-95 duration-500 md:p-7"
      >
        <RiCheckboxCircleLine aria-hidden className="size-9 shrink-0 text-gold" />
        <div>
          <p className="font-serif text-[1.375rem]">Thank you, {sent} — your session request has been received.</p>
          <p className="mt-1 text-white/75">We’ll be in touch shortly to confirm a time. Everything you share is confidential.</p>
        </div>
        <button type="button" onClick={() => setSent(null)} className="ml-auto shrink-0 text-sm underline underline-offset-4">
          New request
        </button>
      </div>
    );
  }

  return (
    <form
      id="quick-booking"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      aria-label="Quick booking"
      className="scroll-mt-28 rounded-[1.25rem] border border-white/15 bg-white/10 p-5 backdrop-blur-md md:p-6"
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.25fr_auto] lg:items-start">
        <div>
          <label htmlFor="qb-name" className={label}>
            Full name
          </label>
          <Input
            id="qb-name"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "qb-name-err" : undefined}
            {...register("name")}
          />
          {errors.name && <p id="qb-name-err" className={error}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="qb-phone" className={label}>
            Phone number
          </label>
          <Input
            id="qb-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+234 …"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "qb-phone-err" : undefined}
            {...register("phone")}
          />
          {errors.phone && <p id="qb-phone-err" className={error}>{errors.phone.message}</p>}
        </div>
        <div>
          <label htmlFor="qb-email" className={label}>
            Email
          </label>
          <Input
            id="qb-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "qb-email-err" : undefined}
            {...register("email")}
          />
          {errors.email && <p id="qb-email-err" className={error}>{errors.email.message}</p>}
        </div>
        <Controller
          control={control}
          name="session"
          render={({ field, fieldState }) => (
            <div>
              <label htmlFor="qb-session" className={label}>
                Session type
              </label>
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="qb-session"
                  onBlur={field.onBlur}
                  aria-invalid={fieldState.invalid}
                  aria-describedby={fieldState.error ? "qb-session-err" : undefined}
                >
                  <SelectValue placeholder="Choose a session" />
                </SelectTrigger>
                <SelectContent position="popper">
                  {sessionTypes.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.error && <p id="qb-session-err" className={error}>{fieldState.error.message}</p>}
            </div>
          )}
        />
        <div className="md:col-span-2 lg:col-span-1">
          <span aria-hidden className={cn(label, "invisible hidden lg:block")}>
            Book
          </span>
          <Button type="submit" variant="gold" disabled={isSubmitting} className="h-13 w-full px-8 lg:w-auto">
            {isSubmitting ? (
              <>
                <RiLoader4Line aria-hidden className="animate-spin" /> Booking…
              </>
            ) : (
              <>
                Book Now
                <RiLoginCircleLine aria-hidden data-icon="arrow" />
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Honeypot */}
      <div aria-hidden className="hidden">
        <input type="text" tabIndex={-1} autoComplete="off" {...register("company_website")} />
      </div>

      <p className="mt-4 text-[0.8125rem] text-white/70">
        {failed ? (
          <span role="alert" className="text-[#ffc2c2]">
            We couldn’t send your request. Please check your connection and try again.
          </span>
        ) : (
          <>
            Confidential. By booking you agree to our{" "}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-white">
              privacy notice
            </Link>
            .
          </>
        )}
      </p>
    </form>
  );
}
