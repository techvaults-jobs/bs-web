import Image from "next/image";
import { ButtonLink, Eyebrow, SectionHeading, TextLink } from "@/components/kit";
import { CtaBand, DivisionsGrid, ProcessSection, ValuesMarquee } from "@/components/sections";
import { Parallax, Reveal, SplitText, Stagger } from "@/components/motion";
import { audience, divisions, site } from "@/lib/site";
import heroImage from "../../public/images/hero-group.jpg";
import connectionImage from "../../public/images/group-connection.jpg";

export default function Home() {
  return (
    <>
      {/* Hero — on-load entrance (CSS keyframes; the LCP image is never hidden) */}
      <section className="container-page pb-16 pt-10 md:pb-24 md:pt-16 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="animate-fade">
              <Eyebrow className="mb-7">Behavioural health · Strategic advisory</Eyebrow>
            </div>
            <h1 className="text-display text-ink">
              <span className="block animate-rise [animation-delay:60ms]">Building people.</span>
              <span className="block animate-rise [animation-delay:200ms]">
                <span className="italic text-gold-ink">Strengthening</span> businesses.
              </span>
            </h1>
            <p className="mt-8 max-w-xl animate-fade text-lead text-muted [animation-delay:380ms]">
              A diversified business group delivering professional services across behavioural health, psychological
              wellness, executive consulting and strategic business advisory.
            </p>
            <div className="mt-10 flex animate-fade flex-col gap-3 [animation-delay:520ms] sm:flex-row">
              <ButtonLink href="/#divisions" size="lg">
                Explore our divisions
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline" size="lg">
                Make an enquiry
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <Parallax offset={36} className="aspect-[4/5] rounded-[2rem] bg-sand">
                <Image
                  src={heroImage}
                  alt="A confident woman looking out over a city at golden hour"
                  fill
                  preload
                  fetchPriority="high"
                  placeholder="blur"
                  sizes="(min-width: 1024px) 34rem, 100vw"
                  className="animate-settle object-cover object-[50%_30%]"
                />
              </Parallax>
              <div className="absolute -bottom-6 left-4 right-4 animate-fade [animation-delay:700ms] sm:left-auto sm:right-6 sm:w-72 lg:-left-10 lg:right-auto">
                <div className="animate-[float_7s_ease-in-out_1.8s_infinite] rounded-2xl border border-line bg-ivory/95 p-5 shadow-[0_20px_50px_-25px_rgba(24,31,48,0.4)] backdrop-blur">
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
        </div>
      </section>

      <ValuesMarquee />

      {/* Group overview */}
      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4" variant="left">
            <Eyebrow>Group overview</Eyebrow>
          </Reveal>
          <div className="lg:col-span-8">
            <SplitText as="p" className="font-serif text-h3 leading-[1.35]! text-ink md:text-[2.25rem]!">
              A group built around people and progress — bringing together specialist businesses with a shared
              commitment to excellence, innovation, human development and sustainable growth.
            </SplitText>
            <Stagger className="mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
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
            </Stagger>
            <Reveal delay={0.2}>
              <TextLink href="/about" className="mt-10">
                More about the Group
              </TextLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section id="divisions" className="section-y bg-sand">
        <div className="container-page">
          <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Our divisions" title="One parent identity. Two specialist brands." />
            </div>
            <Reveal className="lg:col-span-5" delay={0.15}>
              <p className="text-lead text-muted">
                Each business serves a distinct need — the individual and the organisation — under the shared standards
                of the Group.
              </p>
            </Reveal>
          </div>
          <DivisionsGrid />
        </div>
      </section>

      {/* Philosophy */}
      <section className="relative overflow-hidden bg-ink text-ivory">
        <div className="container-page section-y grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
          <div className="lg:col-span-7">
            <Reveal variant="fade">
              <Eyebrow dark className="mb-8">
                Our corporate philosophy
              </Eyebrow>
            </Reveal>
            <blockquote>
              <SplitText as="p" className="font-serif text-h2 leading-[1.15]! text-ivory">
                “Strong individuals build strong organisations, and strong organisations contribute to stronger
                communities.”
              </SplitText>
            </blockquote>
            <Reveal delay={0.3}>
              <p className="mt-8 max-w-xl text-ivory/70">
                The Resilient Soul focuses on the individual and psychological well-being. Southbridge Consulting focuses
                on business growth, executive development and organisational advancement. Together, they represent our
                commitment to both human and institutional development.
              </p>
            </Reveal>
          </div>
          <Reveal variant="wipe" className="lg:col-span-5">
            <Parallax offset={50} className="aspect-square rounded-[2rem]">
              <Image
                src={connectionImage}
                alt="Two hands reaching towards each other"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 30rem, 100vw"
                className="object-cover opacity-90"
              />
            </Parallax>
          </Reveal>
        </div>
      </section>

      <ProcessSection />

      {/* Founder + audience */}
      <section className="section-y border-t border-line">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6">
            <Reveal variant="fade">
              <Eyebrow className="mb-6">Leadership</Eyebrow>
            </Reveal>
            <SplitText className="text-h2">The vision behind the Group.</SplitText>
            <Reveal delay={0.2}>
              <p className="mt-6 text-lead text-muted">
                Founded and owned by <span className="text-ink">{site.founder}</span>, an entrepreneur with an academic
                background in Psychology and a strong interest in human behaviour, leadership, relationships and
                organisational development.
              </p>
              <TextLink href="/about#founder" className="mt-8">
                Meet our founder
              </TextLink>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-3xl border border-line bg-white p-8 md:p-10">
              <h2 className="eyebrow font-sans text-gold-ink">Who we serve</h2>
              <Stagger as="ul" variant="left" className="mt-6 divide-y divide-line">
                {audience.map((a) => (
                  <li key={a} className="group flex items-center justify-between py-4 text-[1.0625rem]">
                    <span className="transition-transform duration-500 ease-out-soft group-hover:translate-x-1.5">{a}</span>
                    <span
                      aria-hidden
                      className="size-1.5 rounded-full bg-gold transition-transform duration-500 group-hover:scale-[2]"
                    />
                  </li>
                ))}
              </Stagger>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
