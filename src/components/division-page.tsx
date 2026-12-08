import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Check, LifeBuoy, ShieldCheck } from "lucide-react";
import { Faq } from "./faq";
import { divisions, type Division } from "@/lib/site";
import { ButtonLink, Eyebrow, SectionHeading, tones } from "./kit";
import { ProcessSection } from "./sections";
import { Parallax, Reveal, SplitText, Stagger } from "./motion";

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
            <div className="animate-fade">
              <Eyebrow tone={division.tone} className="mb-7">
                Division {division.index} · {division.sector}
              </Eyebrow>
            </div>
            <h1 className="animate-rise text-display text-ink [animation-delay:80ms]">{division.name}</h1>
            <p className="mt-8 max-w-xl animate-fade text-lead text-muted [animation-delay:280ms]">{division.intro}</p>
            <div className="mt-10 flex animate-fade flex-col gap-3 [animation-delay:420ms] sm:flex-row">
              <ButtonLink href={`/contact?enquiry=${division.slug}`} size="lg">
                {division.ctaLabel}
              </ButtonLink>
              <ButtonLink href="#services" variant="outline" size="lg">
                View services
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative">
              <Parallax offset={30} className="aspect-[4/3] rounded-[2rem]">
                {/* Morphs from the division card on the home page */}
                <ViewTransition name={`division-${division.slug}`} share="morph" default="none">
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
                </ViewTransition>
              </Parallax>
              <div
                aria-hidden
                className={cn(
                  "absolute inset-x-8 -bottom-1.5 h-1.5 origin-left animate-[grow_1.2s_var(--ease-out-soft)_0.5s_both] rounded-full",
                  t.solid,
                )}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overview + focus areas */}
      <section className={cn("section-y", t.soft)}>
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading tone={division.tone} eyebrow="Focus areas" title="How we support our clients." />
            </div>
            <Reveal className="lg:col-span-7 lg:pt-12" delay={0.15}>
              <p className="text-lead text-ink/75">{division.overview}</p>
            </Reveal>
          </div>
          <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:gap-6">
            {division.pillars.map((p, i) => (
              <article
                key={p.title}
                className="group flex h-full flex-col rounded-3xl bg-white p-8 transition-[transform,box-shadow] duration-700 ease-out-soft hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgba(24,31,48,0.4)] md:p-10"
              >
                <span
                  className={cn(
                    "font-serif text-[2.5rem] italic leading-none transition-transform duration-500 ease-out-soft group-hover:translate-x-1",
                    t.ink,
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 text-h3">{p.title}</h3>
                <p className="mt-3 text-muted">{p.body}</p>
              </article>
            ))}
          </Stagger>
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
              <Reveal variant="wipe" className="mt-10 hidden lg:block">
                <Parallax offset={40} className="aspect-[4/5] rounded-[2rem]">
                  <Image
                    src={division.secondaryImage}
                    alt={division.secondaryAlt}
                    fill
                    placeholder="blur"
                    sizes="32rem"
                    className="object-cover"
                  />
                </Parallax>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Stagger as="ul" variant="left" className="divide-y divide-line border-y border-line">
              {division.services.map((s) => (
                <li key={s} className="group flex items-start gap-5 py-6 md:py-7">
                  <span
                    className={cn(
                      "mt-1 grid size-7 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-out-soft group-hover:scale-110",
                      t.soft,
                      t.ink,
                    )}
                  >
                    <Check aria-hidden className="size-4" />
                  </span>
                  <span className="text-[1.125rem] font-medium leading-snug text-ink transition-transform duration-500 ease-out-soft group-hover:translate-x-1 md:text-[1.25rem]">
                    {s}
                  </span>
                </li>
              ))}
            </Stagger>

            <Stagger className="mt-12 grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-line bg-white p-7">
                <h3 className="eyebrow font-sans text-muted">Who we serve</h3>
                <ul className="mt-4 space-y-2">
                  {division.audience.map((a) => (
                    <li key={a} className="flex items-center gap-3">
                      <span aria-hidden className={cn("size-1.5 rounded-full", t.solid)} />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={cn("rounded-3xl p-7", t.soft)}>
                <ShieldCheck aria-hidden className={cn("size-6", t.ink)} />
                <p className="mt-4 font-medium text-ink">
                  {isSoul
                    ? "Every conversation is handled with care, compassion and strict confidentiality."
                    : "Client and business information is handled with discretion and professional confidentiality."}
                </p>
              </div>
            </Stagger>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="relative overflow-hidden bg-ink text-ivory">
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl",
            isSoul ? "bg-soul" : "bg-south",
          )}
        />
        <div className="container-page section-y relative max-w-5xl! text-center">
          <Reveal variant="fade">
            <Eyebrow dark className="mb-8 justify-center">
              Our philosophy
            </Eyebrow>
          </Reveal>
          <SplitText as="p" className="font-serif text-h2 leading-[1.2]! text-ivory">
            {`“${division.philosophy}”`}
          </SplitText>
        </div>
      </section>

      <ProcessSection />

      {/* FAQ */}
      <section className="section-y border-t border-line">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading tone={division.tone} eyebrow="Questions" title="What to expect." />
            {isSoul && (
              <Reveal delay={0.2}>
                <div className="mt-10 flex gap-4 rounded-3xl border border-line bg-white p-6">
                  <LifeBuoy aria-hidden className="mt-0.5 size-5 shrink-0 text-soul-ink" />
                  <p className="text-[0.9375rem] text-muted">
                    <span className="font-semibold text-ink">Not an emergency service.</span> If you or someone else is
                    in immediate danger, please contact your local emergency services straight away.
                  </p>
                </div>
              </Reveal>
            )}
          </div>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <Faq items={division.faqs} />
          </Reveal>
        </div>
      </section>

      {/* CTA + sibling division */}
      <section className="container-page pb-20 md:pb-28">
        <Stagger className="grid gap-6 lg:grid-cols-12">
          <div className={cn("relative overflow-hidden rounded-[2rem] p-8 md:p-14 lg:col-span-8", t.soft)}>
            <Eyebrow tone={division.tone} className="mb-5">
              Get in touch
            </Eyebrow>
            <h2 className="max-w-xl text-h2">
              {isSoul ? "Take the first step, at your own pace." : "Let’s talk about where your business is going."}
            </h2>
            <ButtonLink href={`/contact?enquiry=${division.slug}`} size="lg" className="mt-10">
              {division.ctaLabel}
            </ButtonLink>
          </div>
          <Link
            href={`/${other.slug}`}
            className="group flex flex-col justify-between rounded-[2rem] border border-line bg-white p-8 transition-[border-color,transform,box-shadow] duration-700 ease-out-soft hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_30px_60px_-35px_rgba(24,31,48,0.4)] md:p-10 lg:col-span-4"
          >
            <span className={cn("eyebrow", tones[other.tone].ink)}>Also in the Group</span>
            <span className="mt-10 block">
              <span className="block font-serif text-h3">{other.name}</span>
              <span className="mt-2 block text-muted">{other.sector}</span>
              <span className={cn("mt-6 inline-flex items-center gap-1.5 font-semibold", tones[other.tone].ink)}>
                Explore
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </span>
          </Link>
        </Stagger>
      </section>
    </>
  );
}
