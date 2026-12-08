import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { approach, divisions, values, type Division } from "@/lib/site";
import { ButtonLink, Eyebrow, SectionHeading, tones } from "./kit";
import { Marquee, Reveal, ScrollLine, SplitText, Stagger } from "./motion";

/** Large division card — the signature component of the group site. */
export function DivisionCard({ division }: { division: Division }) {
  const t = tones[division.tone];
  return (
    <Link
      href={`/${division.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-[box-shadow,transform] duration-700 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-40px_rgba(24,31,48,0.45)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
        {/* Shares a view-transition name with the division page hero, so the photo morphs on navigation */}
        <ViewTransition name={`division-${division.slug}`} share="morph" default="none">
          <Image
            src={division.image}
            alt={division.imageAlt}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 40rem, 100vw"
            className="object-cover transition-transform duration-[1400ms] ease-out-soft group-hover:scale-[1.06]"
          />
        </ViewTransition>
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        />
        <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-ink backdrop-blur">
          <span aria-hidden className={cn("size-2 rounded-full", t.solid)} />
          Division {division.index}
        </span>
        <span
          aria-hidden
          className="absolute bottom-5 right-5 grid size-12 translate-y-3 place-items-center rounded-full bg-ivory text-ink opacity-0 transition-all duration-500 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7 md:p-10">
        <p className={cn("eyebrow", t.ink)}>{division.sector}</p>
        <h3 className="mt-4 text-h3 text-ink">{division.name}</h3>
        <p className="mt-4 text-muted">{division.short}</p>
        <ul className="mt-7 flex flex-wrap gap-2">
          {division.pillars.map((p) => (
            <li
              key={p.title}
              className={cn(
                "rounded-full border border-line px-3.5 py-1.5 text-sm text-ink/80 transition-colors duration-500",
                division.tone === "soul" ? "group-hover:border-soul/50" : "group-hover:border-south/50",
              )}
            >
              {p.title}
            </li>
          ))}
        </ul>
        <span className={cn("mt-auto inline-flex items-center gap-1.5 pt-9 font-semibold", t.ink)}>
          Explore {division.name}
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}

export function DivisionsGrid() {
  return (
    <Stagger className="grid gap-6 lg:grid-cols-2 lg:gap-8">
      {divisions.map((d) => (
        <div key={d.slug} className="h-full">
          <DivisionCard division={d} />
        </div>
      ))}
    </Stagger>
  );
}

export function ProcessSection({ id = "approach" }: { id?: string }) {
  return (
    <section id={id} data-scroll-scope="" className="section-y border-t border-line">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="How we work" title="A thoughtful, professional approach." />
          </div>
          <Reveal className="lg:col-span-5" delay={0.15}>
            <p className="text-lead text-muted">
              Our delivery model is shaped by the needs of each client and engagement — whether the work is personal or
              organisational.
            </p>
          </Reveal>
        </div>
        <ScrollLine className="mt-14 hidden lg:mt-20 lg:block" />
        <Stagger
          as="ol"
          data-scroll-timeline=""
          className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:mt-8 lg:grid-cols-5"
        >
          {approach.map((step, i) => (
            <li
              key={step.title}
              className="group flex flex-col bg-ivory p-6 transition-colors duration-500 hover:bg-white sm:p-7 lg:p-8"
            >
              <span className="font-serif text-[2.25rem] italic leading-none text-gold-ink transition-transform duration-500 ease-out-soft group-hover:-translate-y-1 lg:text-[2.75rem]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-sans text-h4 font-semibold text-ink lg:mt-12">{step.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Values ticker — a quiet, continuous statement of what the Group stands for. */
export function ValuesMarquee() {
  return (
    <section aria-label="Our values" className="border-y border-line bg-ivory py-7 md:py-9">
      <Marquee className="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {values.map((v) => (
          <span key={v.title} className="flex items-center">
            <span className="px-8 font-serif text-[1.75rem] italic text-ink md:px-12 md:text-[2.5rem]">{v.title}</span>
            <span aria-hidden className="size-2 rotate-45 bg-gold" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="container-page pb-20 md:pb-28">
      <Reveal variant="scale">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-ivory md:px-14 md:py-20 lg:px-20 lg:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-32 -top-32 size-[28rem] animate-[pulse_8s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(185,151,96,0.28),transparent_65%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-40 -left-24 size-[26rem] rounded-full bg-[radial-gradient(circle,rgba(169,142,193,0.22),transparent_65%)]"
          />
          <div className="relative grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow dark className="mb-5">
                Begin a conversation
              </Eyebrow>
              <SplitText className="text-h2 text-ivory">
                Whether the next step is personal or professional, we are ready to listen.
              </SplitText>
            </div>
            <Stagger className="flex flex-col gap-3 lg:col-span-5">
              {divisions.map((d) => (
                <Link
                  key={d.slug}
                  href={`/contact?enquiry=${d.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-ivory/15 p-5 transition-[border-color,background-color,transform] duration-500 ease-out-soft hover:-translate-y-0.5 hover:border-ivory/40 hover:bg-ivory/5"
                >
                  <span>
                    <span className={cn("eyebrow block", d.tone === "soul" ? "text-soul" : "text-south-light")}>{d.name}</span>
                    <span className="mt-1 block text-lg font-medium">{d.ctaLabel}</span>
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-ivory/20 transition-colors duration-500 group-hover:border-ivory group-hover:bg-ivory group-hover:text-ink">
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </Link>
              ))}
              <div className="mt-2">
                <ButtonLink href="/contact" variant="light">
                  General enquiry
                </ButtonLink>
              </div>
            </Stagger>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/** Interior page hero — editorial title with an on-load entrance. */
export function PageHero({
  eyebrow,
  title,
  lead,
  tone = "group",
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  tone?: keyof typeof tones;
}) {
  return (
    <section className="container-page pb-14 pt-14 md:pb-20 md:pt-20 lg:pt-28">
      <div className="animate-fade">
        <Eyebrow tone={tone} className="mb-6">
          {eyebrow}
        </Eyebrow>
      </div>
      <h1 className="max-w-5xl animate-rise text-h1 text-ink [animation-delay:80ms]">{title}</h1>
      {lead && <p className="mt-8 max-w-2xl animate-fade text-lead text-muted [animation-delay:250ms]">{lead}</p>}
      <div aria-hidden className="mt-14 h-px origin-left animate-[grow_1.4s_var(--ease-out-soft)_0.4s_both] bg-line md:mt-20" />
    </section>
  );
}
