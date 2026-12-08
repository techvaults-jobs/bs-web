import Image from "next/image";
import { Button, Eyebrow, SectionHeading, TextLink } from "@/components/ui";
import { CtaBand, DivisionsGrid, ProcessSection } from "@/components/sections";
import { Reveal } from "@/components/reveal";
import { audience, divisions, site } from "@/lib/site";
import heroImage from "../../public/images/hero-group.jpg";
import connectionImage from "../../public/images/group-connection.jpg";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="container-page pb-16 pt-10 md:pb-24 md:pt-16 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-7">Behavioural health · Strategic advisory</Eyebrow>
            <h1 className="text-display text-ink">
              Building people.
              <br />
              <span className="italic text-gold-ink">Strengthening</span> businesses.
            </h1>
            <p className="mt-8 max-w-xl text-lead text-muted">
              A diversified business group delivering professional services across behavioural health, psychological
              wellness, executive consulting and strategic business advisory.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="/#divisions">Explore our divisions</Button>
              <Button href="/contact" variant="secondary">
                Make an enquiry
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand">
                <Image
                  src={heroImage}
                  alt="A confident woman looking out over a city at golden hour"
                  fill
                  preload
                  fetchPriority="high"
                  placeholder="blur"
                  sizes="(min-width: 1024px) 34rem, 100vw"
                  className="object-cover object-[50%_30%]"
                />
              </div>
              <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-line bg-ivory/95 p-5 shadow-[0_20px_50px_-25px_rgba(24,31,48,0.4)] backdrop-blur sm:left-auto sm:right-6 sm:w-72 lg:-left-10 lg:right-auto">
                <p className="eyebrow text-gold-ink">One group · Two specialist brands</p>
                <ul className="mt-3 space-y-2">
                  {divisions.map((d) => (
                    <li key={d.slug} className="flex items-center gap-3 font-serif text-lg">
                      <span aria-hidden className={`size-2 rounded-full ${d.tone === "soul" ? "bg-soul" : "bg-south"}`} />
                      {d.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Group overview */}
      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Group overview</Eyebrow>
          </Reveal>
          <Reveal delay={0.05} className="lg:col-span-8">
            <p className="font-serif text-h3 leading-[1.35]! text-ink md:text-[2.25rem]!">
              A group built around people and progress — bringing together specialist businesses with a shared
              commitment to excellence, innovation, human development and sustainable growth.
            </p>
            <div className="mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
              <div>
                <h2 className="font-sans text-h4 font-semibold">Our purpose</h2>
                <p className="mt-3 text-muted">
                  To help people and organisations move forward with clarity, confidence and practical support.
                </p>
              </div>
              <div>
                <h2 className="font-sans text-h4 font-semibold">Our model</h2>
                <p className="mt-3 text-muted">
                  Distinct specialist brands operating under one parent group identity, each retaining its own market
                  focus.
                </p>
              </div>
            </div>
            <TextLink href="/about" className="mt-10">
              More about the Group
            </TextLink>
          </Reveal>
        </div>
      </section>

      {/* Divisions */}
      <section id="divisions" className="section-y bg-sand">
        <div className="container-page">
          <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Our divisions" title="One parent identity. Two specialist brands." />
            </div>
            <p className="text-lead text-muted lg:col-span-5">
              Each business serves a distinct need — the individual and the organisation — under the shared standards of
              the Group.
            </p>
          </div>
          <DivisionsGrid />
        </div>
      </section>

      {/* Philosophy */}
      <section className="relative overflow-hidden bg-ink text-ivory">
        <div className="container-page section-y grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
          <Reveal className="lg:col-span-7">
            <Eyebrow dark className="mb-8">
              Our corporate philosophy
            </Eyebrow>
            <blockquote>
              <p className="font-serif text-h2 leading-[1.15]! text-ivory">
                “Strong individuals build strong organisations, and strong organisations contribute to stronger
                communities.”
              </p>
            </blockquote>
            <p className="mt-8 max-w-xl text-ivory/70">
              The Resilient Soul focuses on the individual and psychological well-being. Southbridge Consulting focuses
              on business growth, executive development and organisational advancement. Together, they represent our
              commitment to both human and institutional development.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-[2rem]">
              <Image
                src={connectionImage}
                alt="Two hands reaching towards each other"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 30rem, 100vw"
                className="object-cover opacity-90"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <ProcessSection />

      {/* Founder + audience */}
      <section className="section-y border-t border-line">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-6">
            <Eyebrow className="mb-6">Leadership</Eyebrow>
            <h2 className="text-h2">The vision behind the Group.</h2>
            <p className="mt-6 text-lead text-muted">
              Founded and owned by <span className="text-ink">{site.founder}</span>, an entrepreneur with an academic
              background in Psychology and a strong interest in human behaviour, leadership, relationships and
              organisational development.
            </p>
            <TextLink href="/about#founder" className="mt-8">
              Meet our founder
            </TextLink>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-3xl border border-line bg-white p-8 md:p-10">
              <h2 className="eyebrow font-sans text-gold-ink">Who we serve</h2>
              <ul className="mt-6 divide-y divide-line">
                {audience.map((a) => (
                  <li key={a} className="flex items-center justify-between py-4 text-[1.0625rem]">
                    {a}
                    <span aria-hidden className="size-1.5 rounded-full bg-gold" />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
