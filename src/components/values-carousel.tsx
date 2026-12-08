"use client";

import { useRef } from "react";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiBriefcase4Line,
  RiFocus3Line,
  RiLightbulbFlashLine,
  RiLockLine,
  RiMedalLine,
  RiSeedlingLine,
  RiShieldCheckLine,
} from "@remixicon/react";
import { cn } from "@/lib/utils";
import { values } from "@/lib/site";
import { SectionHeading } from "./kit";
import { TornEdge } from "./blocks";

const icons = [RiShieldCheckLine, RiMedalLine, RiLightbulbFlashLine, RiLockLine, RiSeedlingLine, RiBriefcase4Line, RiFocus3Line];

/**
 * Template testimonial carousel, used for the Group's values (no testimonials
 * have been supplied, so none are invented). Scroll-snap track with arrows.
 */
export function ValuesCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 400) + 48), behavior: "smooth" });
  };

  return (
    <section className="relative bg-ivory">
      <TornEdge className="text-ivory" variant={0} />
      <div className="container-page section-y">
        <SectionHeading align="center" eyebrow="What Guides Us" title="Our Core" accent="Values" />

        <div className="relative mt-14 lg:mt-20">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous value"
            className="group absolute -left-2 top-28 z-10 hidden size-12 place-items-center rounded-full border border-ink/40 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white xl:-left-20 xl:grid"
          >
            <RiArrowLeftLine aria-hidden className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next value"
            className="group absolute -right-2 top-28 z-10 hidden size-12 place-items-center rounded-full border border-ink/40 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white xl:-right-20 xl:grid"
          >
            <RiArrowRightLine aria-hidden className="size-5" />
          </button>

          <ul
            ref={track}
            data-lenis-prevent=""
            className="flex snap-x snap-mandatory gap-12 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Core values"
          >
            {values.map((v, i) => {
              const Icon = icons[i];
              const gold = i % 2 === 0;
              return (
                <li key={v.title} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-1.5rem)]">
                  <div className="flex items-center gap-6">
                    <span
                      className={cn(
                        "grid size-24 shrink-0 place-items-center rounded-full md:size-28",
                        gold ? "bg-gold-soft text-gold-ink" : "bg-teal-soft text-teal",
                      )}
                    >
                      <Icon aria-hidden className="size-10 md:size-12" />
                    </span>
                    <div>
                      <p className={cn("eyebrow text-[0.8125rem]!", gold ? "text-gold-ink" : "text-teal")}>
                        Value {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 font-serif text-[1.875rem] leading-tight">{v.title}</h3>
                    </div>
                  </div>
                  <svg aria-hidden viewBox="0 0 460 8" preserveAspectRatio="none" className={cn("mt-6 h-1.5 w-full", gold ? "text-gold" : "text-teal")}>
                    <path d="M1 5.2C80 2.4 190 1.6 300 2.2c58 .3 110 1.2 158 2.4.8 0 1.3.6 1.3 1.3 0 .7-.6 1.2-1.3 1.2C410 6 357 5.4 300 5.2 190 4.8 82 5.4 1.8 7.4.8 7.4 0 6.7 0 6c0-.4.4-.8 1-.8Z" fill="currentColor" />
                  </svg>
                  <p className="mt-7 font-serif text-[1.5rem] leading-snug text-ink">{v.body}</p>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex justify-center gap-3 xl:hidden">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous value"
              className="grid size-11 place-items-center rounded-full border border-ink/40 hover:bg-ink hover:text-white"
            >
              <RiArrowLeftLine aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next value"
              className="grid size-11 place-items-center rounded-full border border-ink/40 hover:bg-ink hover:text-white"
            >
              <RiArrowRightLine aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
