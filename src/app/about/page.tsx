import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero } from "@/components/sections";
import { Eyebrow, SectionHeading } from "@/components/kit";
import { Parallax, Reveal, SplitText, Stagger } from "@/components/motion";
import { mission, site, values, vision } from "@/lib/site";
import { GroupStructure } from "@/components/group-structure";
import togetherImage from "../../../public/images/ng/portrait-ankara.jpg";

export const metadata: Metadata = {
  title: "About the Group",
  description:
    "The Big Sek Group brings together specialised businesses in behavioural health and executive consulting, founded and owned by Babatola Sekinat Moromoke.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Group"
        title="Human-Centred Solutions, Guided by Strategic"
        accent="Thinking"
        image="/images/ng/hero-2.jpg"
        lead="The Big Sek Group is a diversified business group established to deliver professional services across behavioural health, psychological wellness, executive consulting and strategic business advisory."
      />

      {/* Overview */}
      <section className="container-page pb-20 md:pb-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Parallax offset={40} className="aspect-[4/5] rounded-[2rem]">
              <Image
                src={togetherImage}
                alt="A smiling Nigerian woman in ankara print"
                fill
                preload
                placeholder="blur"
                sizes="(min-width: 1024px) 32rem, 100vw"
                className="object-cover"
              />
            </Parallax>
          </div>
          <div className="flex flex-col justify-center lg:col-span-7">
            <Stagger className="space-y-6 text-lead text-muted">
              <p>
                Founded and owned by <span className="text-ink">{site.founder}</span>, the Group brings together
                specialised businesses with a shared commitment to excellence, innovation, human development and
                sustainable growth.
              </p>
              <p>
                Through its business divisions, The Big Sek Group provides services to individuals, couples,
                professionals, executives, entrepreneurs and organisations.
              </p>
              <p>
                Our approach combines human-centred solutions with strategic thinking, professional service delivery and
                a commitment to creating meaningful impact.
              </p>
            </Stagger>
          </div>
        </div>
      </section>

      {/* Structure */}
      <section className="section-y border-t border-line">
        <div className="container-page">
          <div className="mb-14 lg:mb-20">
            <SectionHeading
              align="center"
              eyebrow="Group structure"
              title="One parent identity. Two specialist brands."
              lead="The Big Sek Group provides the shared corporate umbrella, while each business retains its own market focus."
            />
          </div>
          <Reveal variant="scale">
            <GroupStructure />
          </Reveal>
        </div>
      </section>

      {/* Founder */}
      <section id="founder" className="section-y bg-sand">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            {site.founderPortrait ? (
              <figure className="relative mx-auto max-w-md pb-3 pr-3 md:pb-5 md:pr-5 lg:max-w-none">
                <div aria-hidden className="absolute inset-0 left-3 top-3 rounded-[2rem] border border-gold md:left-5 md:top-5" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink">
                  <Image
                    src={site.founderPortrait}
                    alt={`Portrait of ${site.founder}, founder of ${site.name}`}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 32rem, (min-width: 640px) 28rem, 100vw"
                    className="object-cover object-[60%_20%]"
                  />
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
                    <p className="font-serif text-[1.375rem] leading-tight md:text-[1.625rem]">{site.founder}</p>
                    <p className="mt-1 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-gold-light">Founder &amp; Owner</p>
                  </figcaption>
                </div>
              </figure>
            ) : (
            <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-8 text-ivory md:p-10">
              <div
                aria-hidden
                className="absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(circle,rgba(185,151,96,0.35),transparent_65%)]"
              />
              <p className="eyebrow relative text-gold">Founder &amp; Owner</p>
              <div className="relative">
                <p aria-hidden className="animate-[float_9s_ease-in-out_infinite] font-serif text-[7rem] italic leading-none text-gold/80 md:text-[9rem]">
                  BSM
                </p>
                <p className="mt-6 font-serif text-[1.75rem] leading-tight">{site.founder}</p>
              </div>
            </div>
            )}
          </Reveal>
          <div className="flex flex-col justify-center lg:col-span-7">
            <SectionHeading eyebrow="Our founder" title={site.founder} />
            <Reveal delay={0.2}>
              <p className="mt-2 font-medium text-gold-ink">Founder and Owner, The Big Sek Group</p>
            </Reveal>
            <Stagger className="mt-8 space-y-6 text-muted">
              <p>
                {site.founder} is an entrepreneur and business leader with interests spanning behavioural health,
                psychological wellness, executive consulting and strategic business development.
              </p>
              <p>
                With an academic background in Psychology and a strong interest in human behaviour, leadership,
                relationships and organisational development, she established The Big Sek Group to bring together
                businesses that address both individual and organisational needs.
              </p>
              <p>
                Her vision is to build a diversified business group with a strong international presence, recognised for
                professionalism, integrity, innovation and quality service delivery.
              </p>
            </Stagger>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeading eyebrow="Direction" title="A clear purpose across both divisions." />
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-20">
            {[
              { label: "Our vision", body: vision },
              { label: "Our mission", body: mission },
            ].map((item) => (
              <div
                key={item.label}
                className="h-full rounded-3xl border border-line bg-white p-8 transition-[transform,box-shadow] duration-700 ease-out-soft hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgba(24,31,48,0.4)] md:p-12"
              >
                <Eyebrow>{item.label}</Eyebrow>
                <p className="mt-6 font-serif text-[1.5rem] leading-snug text-ink md:text-[1.75rem]">{item.body}</p>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Values */}
      <section id="values" className="section-y bg-ink text-ivory">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                dark
                eyebrow="What guides us"
                title="Our core values."
                lead="The principles that shape how we work, serve and grow."
              />
            </div>
          </div>
          <Stagger as="ol" className="divide-y divide-ivory/10 border-y border-ivory/10 lg:col-span-8">
            {values.map((v, i) => (
              <li
                key={v.title}
                className="group grid gap-2 py-7 transition-[padding] duration-500 ease-out-soft hover:pl-3 sm:grid-cols-12 sm:items-baseline sm:gap-6 md:py-9"
              >
                <span className="font-serif text-lg italic text-gold sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-h3 text-ivory sm:col-span-5">{v.title}</h3>
                <p className="text-ivory/70 transition-colors duration-500 group-hover:text-ivory sm:col-span-6">{v.body}</p>
              </li>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Commitment */}
      <section className="section-y">
        <div className="container-page max-w-4xl! text-center">
          <Reveal variant="fade">
            <Eyebrow className="mb-8 justify-center">Our commitment</Eyebrow>
          </Reveal>
          <SplitText as="p" className="font-serif text-h2 leading-[1.2]! text-ink">
            We aim to build lasting relationships, create opportunities, provide meaningful solutions and establish a
            legacy of excellence.
          </SplitText>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
