import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { approach, divisions, type Division } from "@/lib/site";
import { Button, Eyebrow, SectionHeading, tones } from "./ui";
import { Reveal } from "./reveal";
import { Mark } from "./logo";

/** Large division card — the signature component of the group site. */
export function DivisionCard({ division, priority = false }: { division: Division; priority?: boolean }) {
  const t = tones[division.tone];
  return (
    <Link
      href={`/${division.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-shadow duration-500 ease-out-soft hover:shadow-[0_30px_70px_-30px_rgba(24,31,48,0.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
        <Image
          src={division.image}
          alt={division.imageAlt}
          fill
          preload={priority}
          placeholder="blur"
          sizes="(min-width: 1024px) 40rem, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out-soft group-hover:scale-[1.04]"
        />
        <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/95 py-1.5 pl-2 pr-3.5 text-xs font-semibold text-ink backdrop-blur">
          <Mark tone={division.tone} className="size-5" />
          Division {division.index}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7 md:p-10">
        <p className={clsx("eyebrow", t.ink)}>{division.sector}</p>
        <h3 className="mt-4 text-h3 text-ink">{division.name}</h3>
        <p className="mt-4 text-muted">{division.short}</p>
        <ul className="mt-7 flex flex-wrap gap-2">
          {division.pillars.map((p) => (
            <li key={p.title} className="rounded-full border border-line px-3.5 py-1.5 text-sm text-ink/80">
              {p.title}
            </li>
          ))}
        </ul>
        <span className={clsx("mt-auto inline-flex items-center gap-1.5 pt-9 font-semibold", t.ink)}>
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
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
      {divisions.map((d, i) => (
        <Reveal key={d.slug} delay={i * 0.1} className="h-full">
          <DivisionCard division={d} />
        </Reveal>
      ))}
    </div>
  );
}

export function ProcessSection({ id = "approach" }: { id?: string }) {
  return (
    <section id={id} className="section-y border-t border-line">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="How we work" title="A thoughtful, professional approach." />
          </div>
          <p className="text-lead text-muted lg:col-span-5">
            Our delivery model is shaped by the needs of each client and engagement — whether the work is personal or
            organisational.
          </p>
        </div>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-5">
          {approach.map((step, i) => (
            <li key={step.title} className="flex flex-col bg-ivory p-6 sm:p-7 lg:p-8">
              <span className="font-serif text-[2.25rem] italic leading-none text-gold-ink lg:text-[2.75rem]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-sans text-h4 font-semibold text-ink lg:mt-12">{step.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="container-page pb-20 md:pb-28">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-ivory md:px-14 md:py-20 lg:px-20 lg:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(185,151,96,0.28),transparent_65%)]"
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
            <h2 className="text-h2 text-ivory">Whether the next step is personal or professional, we are ready to listen.</h2>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5">
            {divisions.map((d) => (
              <Link
                key={d.slug}
                href={`/contact?enquiry=${d.slug}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-ivory/15 p-5 transition-colors hover:border-ivory/40 hover:bg-ivory/5"
              >
                <span>
                  <span className={clsx("eyebrow block", d.tone === "soul" ? "text-soul" : "text-south-light")}>
                    {d.name}
                  </span>
                  <span className="mt-1 block text-lg font-medium">{d.ctaLabel}</span>
                </span>
                <ArrowUpRight aria-hidden className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ))}
            <Button href="/contact" variant="light" className="mt-2 self-start">
              General enquiry
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Interior page hero — editorial title with optional image. */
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
      <div>
        <Eyebrow tone={tone} className="mb-6">
          {eyebrow}
        </Eyebrow>
        <h1 className="max-w-5xl text-h1 text-ink">{title}</h1>
        {lead && <p className="mt-8 max-w-2xl text-lead text-muted">{lead}</p>}
      </div>
    </section>
  );
}
