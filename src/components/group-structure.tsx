import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { divisions, site } from "@/lib/site";
import { tones } from "./kit";
import Image from "next/image";

const focus = {
  soul: "Focuses on the individual and psychological well-being.",
  south: "Focuses on business growth, executive development and organisational advancement.",
} as const;

/** Parent → divisions diagram, after slide 3 of the corporate profile. */
export function GroupStructure() {
  return (
    <figure aria-label="Group structure: The Big Sek Group and its two divisions" className="mx-auto max-w-4xl">
      <div className="mx-auto max-w-md rounded-3xl bg-ink p-7 text-center text-ivory md:p-8">
        <Image src="/brand/bsg-monogram-reverse.svg" alt="" width={48} height={48} unoptimized className="mx-auto mb-4 h-12 w-auto" />
        <p className="eyebrow text-gold">Parent company</p>
        <p className="mt-3 font-serif text-[1.75rem] leading-tight md:text-[2rem]">{site.name}</p>
        <p className="mt-2 text-sm text-ivory/70">Founder &amp; Owner · {site.founder}</p>
      </div>

      {/* Connectors */}
      <div aria-hidden className="relative mx-auto h-12 md:h-16">
        <span className="absolute left-1/2 top-0 h-full w-px bg-line md:h-1/2" />
        <span className="absolute left-1/4 right-1/4 top-1/2 hidden h-px bg-line md:block" />
        <span className="absolute left-1/4 top-1/2 hidden h-1/2 w-px bg-line md:block" />
        <span className="absolute right-1/4 top-1/2 hidden h-1/2 w-px bg-line md:block" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {divisions.map((d, i) => (
          <div key={d.slug} className="contents">
            {i > 0 && <span aria-hidden className="mx-auto -my-1 block h-8 w-px bg-line md:hidden" />}
            <Link
              href={`/${d.slug}`}
              className={clsx(
                "group rounded-3xl border-t-4 bg-white p-7 shadow-[0_1px_0_var(--color-line)] transition-shadow hover:shadow-[0_24px_50px_-30px_rgba(24,31,48,0.4)] md:p-8",
                tones[d.tone].border,
              )}
            >
              <div className="flex items-center justify-between">
                <p className={clsx("eyebrow", tones[d.tone].ink)}>Division {d.index}</p>
                <span aria-hidden className={clsx("size-2.5 rounded-full", tones[d.tone].solid)} />
              </div>
              <p className="mt-3 font-serif text-[1.625rem] leading-tight">{d.name}</p>
              <p className="mt-1 text-sm font-medium text-muted">{d.sector}</p>
              <p className="mt-5 text-[0.9375rem] text-muted">{focus[d.tone]}</p>
              <span className={clsx("mt-6 inline-flex items-center gap-1.5 text-sm font-semibold", tones[d.tone].ink)}>
                View division
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        ))}
      </div>
      <figcaption className="mt-8 text-center text-sm text-muted">
        Together, they represent our commitment to both human and institutional development.
      </figcaption>
    </figure>
  );
}
