import Link from "next/link";
import clsx from "clsx";

/**
 * Typographic wordmark. The client has not supplied a logo yet;
 * swap the monogram for the official mark once available.
 */
export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      className={clsx("group inline-flex items-center gap-3", className)}
    >
      <span
        aria-hidden
        className={clsx(
          "grid size-10 place-items-center rounded-full border font-serif text-[1.05rem] italic transition-colors duration-300",
          dark ? "border-gold/60 text-gold" : "border-ink/20 text-ink group-hover:border-gold",
        )}
      >
        bs
      </span>
      <span className="flex flex-col leading-none">
        <span className={clsx("font-serif text-[1.3rem] tracking-tight", dark ? "text-ivory" : "text-ink")}>
          The Big Sek
        </span>
        <span className={clsx("eyebrow mt-1 text-[0.625rem]! tracking-[0.3em]!", dark ? "text-gold" : "text-gold-ink")}>
          Group
        </span>
      </span>
    </Link>
  );
}
