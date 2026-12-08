import Link from "next/link";
import clsx from "clsx";

type MarkTone = "group" | "soul" | "south";

const markColors: Record<MarkTone, { head: string; arch: string; headDark: string; archDark: string }> = {
  group: { head: "var(--color-gold)", arch: "var(--color-ink)", headDark: "var(--color-gold)", archDark: "var(--color-ivory)" },
  soul: { head: "var(--color-soul)", arch: "var(--color-ink)", headDark: "var(--color-soul)", archDark: "var(--color-ivory)" },
  south: { head: "var(--color-ink)", arch: "var(--color-south)", headDark: "var(--color-ivory)", archDark: "var(--color-south-light)" },
};

/**
 * The "Rise" symbol — the individual (circle) rising from the bridge (arches).
 * Exported artwork lives in /public/brand.
 */
export function Mark({ tone = "group", dark = false, className }: { tone?: MarkTone; dark?: boolean; className?: string }) {
  const c = markColors[tone];
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={clsx("shrink-0", className)}>
      <circle cx="32" cy="13.5" r="6.5" fill={dark ? c.headDark : c.head} />
      <path d="M9.25 57V48a22.75 22.75 0 0 1 45.5 0v9" fill="none" stroke={dark ? c.archDark : c.arch} strokeWidth="4.5" />
      <path d="M20.25 57V48a11.75 11.75 0 0 1 23.5 0v9" fill="none" stroke={dark ? c.archDark : c.arch} strokeWidth="4.5" />
    </svg>
  );
}

export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" className={clsx("group inline-flex items-center gap-3", className)}>
      <Mark dark={dark} className="size-10 transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5" />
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
