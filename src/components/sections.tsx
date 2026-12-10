import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  RiCalendarLine,
  RiDraftLine,
  RiHandHeartLine,
  RiLoginCircleLine,
  RiQuestionAnswerLine,
  RiRefreshLine,
  RiSearchEyeLine,
} from "@remixicon/react";
import { cn } from "@/lib/utils";
import { approach, homeServices, site, type Division } from "@/lib/site";
import { ButtonLink, Eyebrow, SectionHeading } from "./kit";
import { CheckList, Scribble, TornEdge, Underline } from "./blocks";
import { Reveal, Stagger } from "./motion";
import { ContactForm } from "./contact-form";

/* ─────────────── Services showcase (template "Here to Help") ─────────────── */
export function ServicesShowcase() {
  const [a, b, c, d] = homeServices;
  return (
    <section className="relative bg-sand">
      <TornEdge className="text-sand" />
      <div className="container-page section-y grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Our Services" title="Care for Every Season of" accent="Life" />
          <Reveal delay={0.15}>
            <p className="mt-9 font-serif text-[1.4375rem] italic leading-snug text-ink">We believe effective support is:</p>
            <CheckList
              className="mt-6"
              items={[
                "Grounded in compassion and confidentiality.",
                "Tailored to you as an individual, couple or organisation.",
                "Delivered with professionalism and clear communication.",
                "Focused on meaningful, lasting change.",
              ]}
            />
            <ButtonLink href="/#quick-booking" className="mt-10">
              Book a Session
            </ButtonLink>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          <Stagger className="flex flex-col gap-5 sm:pt-16">
            <ServiceCard {...a} />
            <ServiceCard {...c} />
          </Stagger>
          <Stagger className="flex flex-col gap-5">
            <ServiceCard {...b} />
            <ServiceCard {...d} />
          </Stagger>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ eyebrow, title, href, image, alt, tone }: (typeof homeServices)[number]) {
  const dark = tone === "dark";
  return (
    <Link
      href={href}
      className={cn(
        "group block overflow-hidden rounded-[1.25rem] transition-[transform,box-shadow] duration-700 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(24,31,48,0.45)]",
        dark ? "bg-ink text-white" : "bg-white text-ink",
      )}
    >
      <div className="relative aspect-[17/10] overflow-hidden">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 100vw"
          className="object-cover object-[50%_30%] transition-transform duration-[1400ms] ease-out-soft group-hover:scale-[1.06]"
        />
      </div>
      <div className="p-7 md:p-8">
        <p className={cn("eyebrow text-[0.75rem]!", dark ? "text-gold-light" : "text-gold-ink")}>{eyebrow}</p>
        <h3 className="mt-3 font-serif text-[1.4375rem] leading-[1.35]">{title}</h3>
        <span className="mt-6 inline-flex items-center gap-2.5 text-[0.875rem] font-medium">
          Read More
          <RiLoginCircleLine aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/* ─────────────── Division feature (template "Psychotherapy" / "Couples Therapy") ─────────────── */
export function DivisionFeature({ division, variant }: { division: Division; variant: "soul" | "sand" }) {
  const soul = variant === "soul";
  const words = division.name.split(" ");
  const accent = words.pop()!;
  return (
    <section className={cn("relative", soul ? "bg-soul-ink text-white" : "bg-sand text-ink")}>
      <TornEdge className={soul ? "text-soul-ink" : "text-sand"} variant={soul ? 1 : 0} flip={!soul} />
      <div className="container-page section-y grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal variant="scale" className={cn("lg:col-span-6", !soul && "lg:order-2")}>
          <CirclePhoto
            src={division.slug === "the-resilient-soul" ? "/images/ng/feature-soul.jpg" : "/images/ng/feature-south.jpg"}
            alt={
              division.slug === "the-resilient-soul"
                ? "A joyful Nigerian woman in a head-wrap, smiling broadly"
                : "Two Nigerian colleagues smiling while working together"
            }
            dark={soul}
            disc={soul ? "bg-[#55416b]" : "bg-south-soft"}
            dot={soul ? "bg-gold" : "bg-south"}
          />
        </Reveal>

        <div className="lg:col-span-6">
          <SectionHeading
            dark={soul}
            eyebrow={`Division ${division.index} · ${soul ? "Wellness" : "Advisory"}`}
            title={words.join(" ")}
            accent={accent}
          />
          <Reveal delay={0.15}>
            <p className={cn("mt-7 max-w-xl leading-[1.8]", soul ? "text-white/85" : "text-muted")}>{division.intro}</p>
            <CheckList
              className="mt-8"
              columns={2}
              dark={soul}
              bold={!soul}
              items={division.pillars
                .map((p) => p.title)
                .concat(soul ? ["Grief & bereavement", "Wellness education"] : ["Leadership support", "Market expansion"])}
            />
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <span
                className={cn(
                  "inline-flex h-[3.3rem] items-center rounded-full border px-7 text-[0.875rem] font-medium",
                  soul ? "border-white/70" : "border-ink/60",
                )}
              >
                {soul ? "Confidential & personalised" : "Local & international"}
              </span>
              <ButtonLink
                href={soul ? "/#quick-booking" : `/contact?enquiry=${division.slug}`}
                variant={soul ? "light" : "default"}
                className={soul ? undefined : "bg-south-ink hover:bg-[#2f5051]"}
              >
                {soul ? "Book a Session" : division.ctaLabel}
              </ButtonLink>
              <Link
                href={`/${division.slug}`}
                className={cn(
                  "inline-flex items-center gap-2 text-[0.875rem] font-medium underline-offset-[6px] hover:underline",
                  soul ? "text-white" : "text-ink",
                )}
              >
                More about {division.name}
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Photo in an organic circle with a backing disc and hand-drawn scribble (template illustration frame). */
export function CirclePhoto({
  src,
  alt,
  dark = false,
  disc,
  dot,
}: {
  src: string | StaticImageData;
  alt: string;
  dark?: boolean;
  disc?: string;
  dot?: string;
}) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <div className={cn("absolute inset-[4%] translate-x-[4%] translate-y-[3%] rounded-full", disc ?? (dark ? "bg-ink-950" : "bg-[#e6dfd3]"))} />
      <div className="absolute inset-[4%] overflow-hidden rounded-full">
        <Image
          src={src}
          alt={alt}
          fill
          placeholder={typeof src === "string" ? "empty" : "blur"}
          sizes="(min-width: 1024px) 34rem, 90vw"
          className="object-cover object-[50%_25%]"
        />
      </div>
      <Scribble
        className={cn("absolute -left-[2%] top-0 w-[30%] animate-[float_9s_ease-in-out_infinite]", dark ? "text-white/80" : "text-ink/70")}
      />
      <span aria-hidden className={cn("absolute bottom-[10%] right-[2%] size-4 rounded-full", dot ?? (dark ? "bg-gold" : "bg-ink"))} />
    </div>
  );
}

/* ─────────────── Process (template "Therapy Process") ─────────────── */
const stepIcons = [RiQuestionAnswerLine, RiSearchEyeLine, RiDraftLine, RiHandHeartLine, RiRefreshLine];

export function ProcessSection({ id = "approach" }: { id?: string }) {
  return (
    <section id={id} className="relative bg-ivory">
      <TornEdge className="text-ivory" variant={2} />
      <div className="container-page section-y">
        <SectionHeading align="center" eyebrow="How We Work" title="Our" accent="Process" />
        <Stagger as="ol" className="mt-16 grid gap-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-5 lg:gap-6">
          {approach.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <li key={step.title} className="group relative text-center">
                {i < approach.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute left-[calc(50%+3.5rem)] right-[calc(-50%+3.5rem)] top-9 hidden h-px bg-ink/40 lg:block"
                  />
                )}
                <span className="relative mx-auto grid size-[4.5rem] place-items-center text-ink transition-transform duration-500 ease-out-soft group-hover:-translate-y-1">
                  <Icon aria-hidden className="size-14" />
                  <span aria-hidden className="absolute bottom-1 right-0 size-3.5 rounded-full bg-gold/80" />
                </span>
                <p className="eyebrow mt-6 text-[0.8125rem]! text-gold-ink">Step {i + 1}</p>
                <h3 className="mt-2 font-serif text-[1.875rem] leading-tight">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-[16rem] text-muted">{step.body}</p>
              </li>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

/* ─────────────── Booking / enquiry band (template "Get Matched") ─────────────── */
export function CtaBand() {
  return (
    <section className="relative bg-ink text-white">
      <TornEdge className="text-ink" variant={1} />
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <Image src="/images/ng/booking-bg.jpg" alt="" fill sizes="100vw" className="object-cover object-[50%_40%] opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/50" />
      </div>
      <div className="container-page section-y relative grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading
            dark
            eyebrow="Get in Touch"
            title="Begin a Confidential"
            accent="Conversation"
            lead="Whether you are looking for personal support or strategic advice, tell us a little about what you need and we will connect you with the right division — in person or online."
          />
          <Reveal delay={0.2}>
            <Link
              href="/#quick-booking"
              className="group mt-10 inline-flex flex-col gap-1 rounded-2xl border border-white/80 px-9 py-6 transition-colors duration-500 hover:bg-white hover:text-ink"
            >
              <span className="text-[0.875rem] font-bold uppercase tracking-[0.06em]">Book now</span>
              <span className="flex items-center gap-3 font-serif text-[1.875rem] leading-none">
                <RiCalendarLine aria-hidden className="size-7" />
                Book a Session
              </span>
            </Link>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
          <ContactForm variant="glass" />
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────── Leadership (template "Join our community" layout) ─────────────── */
export function LeadershipSection({ founder }: { founder: string }) {
  return (
    <section className="relative bg-sand">
      <TornEdge className="text-sand" />
      <div className="container-page section-y grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading eyebrow="Leadership" title="The Vision Behind the" accent="Group" />
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-xl leading-[1.8] text-muted">
              Founded and owned by <span className="font-medium text-ink">{founder}</span>, an entrepreneur with an
              academic background in Psychology and a strong interest in human behaviour, leadership, relationships and
              organisational development.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href="/about#founder">Meet Our Founder</ButtonLink>
              <ButtonLink href="/about" variant="outline">
                About the Group
              </ButtonLink>
            </div>
          </Reveal>
        </div>
        <Reveal variant="scale" className="lg:col-span-6">
          <div className="relative mx-auto max-w-[34rem]">
            <CirclePhoto src={site.founderSquare} alt={`${founder}, founder of ${site.name}`} />
            <div className="absolute bottom-[6%] left-0 rounded-2xl bg-white px-5 py-4 shadow-[0_24px_50px_-30px_rgba(24,31,48,0.55)] sm:left-[2%] md:px-6">
              <p className="font-serif text-[1.125rem] leading-tight text-ink md:text-[1.25rem]">{founder}</p>
              <p className="mt-1 text-[0.8125rem] font-medium tracking-wide text-gold-ink">Founder &amp; Owner</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────── Inner page banner (template inner-page hero) ─────────────── */
export function PageHero({
  eyebrow,
  title,
  accent,
  lead,
  image = "/images/ng/booking-bg.jpg",
}: {
  eyebrow: string;
  title: React.ReactNode;
  accent?: string;
  lead?: React.ReactNode;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink pb-[clamp(4rem,8vw,7rem)] text-white">
      <div className="absolute inset-0" aria-hidden>
        <Image src={image} alt="" fill preload sizes="100vw" className="animate-settle object-cover object-[50%_35%]" />
        <div className="absolute inset-0 bg-ink/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/50 to-transparent" />
      </div>
      <div className="container-page relative pt-40 md:pt-48 lg:pt-56">
        <div className="animate-fade">
          <Eyebrow dark className="mb-5">
            {eyebrow}
          </Eyebrow>
        </div>
        <h1 className="draw-in max-w-4xl text-h1 text-white">
          {title}
          {accent && (
            <>
              {" "}
              <Underline>{accent}</Underline>
            </>
          )}
        </h1>
        {lead && (
          <p className="mt-7 max-w-2xl animate-fade text-[1.0625rem] leading-[1.8] text-white/80 [animation-delay:250ms]">{lead}</p>
        )}
      </div>
      {/* Torn edge into the page body */}
      <TornEdge className="top-auto! bottom-0 text-ivory" variant={2} />
    </section>
  );
}
