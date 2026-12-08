import clsx from "clsx";
import { Plus } from "lucide-react";
import { tones, type Tone } from "./ui";

/** Accessible accordion built on native <details>/<summary>. */
export function Faq({ items, tone = "group" }: { items: { q: string; a: string }[]; tone?: Tone }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <details key={item.q} className="group" open={i === 0}>
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
            <span className="font-serif text-[1.25rem] leading-snug text-ink md:text-[1.5rem]">{item.q}</span>
            <span
              aria-hidden
              className={clsx(
                "grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-300 ease-out-soft group-open:rotate-45",
                tones[tone].soft,
                tones[tone].ink,
              )}
            >
              <Plus className="size-4" />
            </span>
          </summary>
          <p className="max-w-2xl pb-7 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
