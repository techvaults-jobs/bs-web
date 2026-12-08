import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, Check, LifeBuoy, ShieldCheck } from "lucide-react";
import { Faq } from "./faq";
import { divisions, type Division } from "@/lib/site";
import { Button, Eyebrow, SectionHeading, tones } from "./ui";
import { ProcessSection } from "./sections";
import { Reveal } from "./reveal";
import { Mark } from "./logo";

export function DivisionPage({ division }: { division: Division }) {
  const t = tones[division.tone];
  const other = divisions.find((d) => d.slug !== division.slug)!;
  const isSoul = division.tone === "soul";

  return (
    <>
      {/* Hero */}
      <section className="container-page pb-16 pt-10 md:pb-24 md:pt-16 lg:pt-20">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Mark tone={division.tone} className="mb-8 size-12 md:size-14" />
            <Eyebrow tone={division.tone} className="mb-7">
              Division {division.index} · {division.sector}
            </Eyebrow>
            <h1 className="text-display text-ink">{division.name}</h1>
            <p className="mt-8 max-w-xl text-lead text-muted">{division.intro}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href={`/contact?enquiry=${division.slug}`}>{division.ctaLabel}</Button>
              <Button href="#services" variant="secondary">
                View services
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image
                src={division.image}
                alt={division.imageAlt}
                fill
                preload
                fetchPriority="high"
                placeholder="blur"
                sizes="(min-width: 1024px) 40rem, 100vw"
                className="object-cover"
              />
              <div className={clsx("absolute inset-x-0 bottom-0 h-1.5", t.solid)} aria-hidden />
            </div>
          </div>
        </div>
      </section>

      {/* Overview + focus areas */}
      <section className={clsx("section-y", t.soft)}>
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading tone={division.tone} eyebrow="Focus areas" title="How we support our clients." />
            </div>
            <p className="text-lead text-ink/75 lg:col-span-7 lg:pt-12">{division.overview}</p>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:gap-6">
            {division.pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <article className="flex h-full flex-col rounded-3xl bg-white p-8 md:p-10">
                  <span className={clsx("font-serif text-[2.5rem] italic leading-none", t.ink)}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-8 text-h3">{p.title}</h3>
                  <p className="mt-3 text-muted">{p.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section-y">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                tone={division.tone}
                eyebrow={isSoul ? "Our services" : "Proposed service areas"}
                title={isSoul ? "Care for every season of life." : "Advisory for every stage of growth."}
              />
              <div className="relative mt-10 hidden aspect-[4/5] overflow-hidden rounded-[2rem] lg:block">
                <Image
                  src={division.secondaryImage}
                  alt={division.secondaryAlt}
                  fill
                  placeholder="blur"
                  sizes="32rem"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ul className="divide-y divide-line border-y border-line">
              {division.services.map((s) => (
                <li key={s} className="flex items-start gap-5 py-6 md:py-7">
                  <span className={clsx("mt-1 grid size-7 shrink-0 place-items-center rounded-full", t.soft, t.ink)}>
                    <Check aria-hidden className="size-4" />
                  </span>
                  <span className="text-[1.125rem] font-medium leading-snug text-ink md:text-[1.25rem]">{s}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-line bg-white p-7">
                <h3 className="eyebrow font-sans text-muted">Who we serve</h3>
                <ul className="mt-4 space-y-2">
                  {division.audience.map((a) => (
                    <li key={a} className="flex items-center gap-3">
                      <span aria-hidden className={clsx("size-1.5 rounded-full", t.solid)} />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={clsx("rounded-3xl p-7", t.soft)}>
                <ShieldCheck aria-hidden className={clsx("size-6", t.ink)} />
                <p className="mt-4 font-medium text-ink">
                  {isSoul
                    ? "Every conversation is handled with care, compassion and strict confidentiality."
                    : "Client and business information is handled with discretion and professional confidentiality."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-ink text-ivory">
        <div className="container-page section-y max-w-5xl! text-center">
          <Reveal>
            <Eyebrow dark className="mb-8 justify-center">
              Our philosophy
            </Eyebrow>
            <p className="font-serif text-h2 leading-[1.2]! text-ivory">“{division.philosophy}”</p>
          </Reveal>
        </div>
      </section>

      <ProcessSection />

      {/* FAQ */}
      <section className="section-y border-t border-line">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading tone={division.tone} eyebrow="Questions" title="What to expect." />
            {isSoul && (
              <div className="mt-10 flex gap-4 rounded-3xl border border-line bg-white p-6">
                <LifeBuoy aria-hidden className="mt-0.5 size-5 shrink-0 text-soul-ink" />
                <p className="text-[0.9375rem] text-muted">
                  <span className="font-semibold text-ink">Not an emergency service.</span> If you or someone else is in
                  immediate danger, please contact your local emergency services straight away.
                </p>
              </div>
            )}
          </div>
          <div className="lg:col-span-7">
            <Faq items={division.faqs} tone={division.tone} />
          </div>
        </div>
      </section>

      {/* CTA + sibling division */}
      <section className="container-page pb-20 md:pb-28">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className={clsx("rounded-[2rem] p-8 md:p-14 lg:col-span-8", t.soft)}>
            <Eyebrow tone={division.tone} className="mb-5">
              Get in touch
            </Eyebrow>
            <h2 className="max-w-xl text-h2">
              {isSoul ? "Take the first step, at your own pace." : "Let’s talk about where your business is going."}
            </h2>
            <Button href={`/contact?enquiry=${division.slug}`} className="mt-10">
              {division.ctaLabel}
            </Button>
          </div>
          <Link
            href={`/${other.slug}`}
            className="group flex flex-col justify-between rounded-[2rem] border border-line bg-white p-8 transition-colors hover:border-ink/30 md:p-10 lg:col-span-4"
          >
            <span className={clsx("eyebrow", tones[other.tone].ink)}>Also in the Group</span>
            <span className="mt-10 block">
              <span className="block font-serif text-h3">{other.name}</span>
              <span className="mt-2 block text-muted">{other.sector}</span>
              <span className={clsx("mt-6 inline-flex items-center gap-1.5 font-semibold", tones[other.tone].ink)}>
                Explore
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
