import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import type { Division } from "@/lib/site";

export const tones = {
  group: { ink: "text-gold-ink", soft: "bg-gold-soft", solid: "bg-gold", border: "border-gold" },
  soul: { ink: "text-soul-ink", soft: "bg-soul-soft", solid: "bg-soul", border: "border-soul" },
  south: { ink: "text-south-ink", soft: "bg-south-soft", solid: "bg-south", border: "border-south" },
} as const;

export type Tone = keyof typeof tones | Division["tone"];

export function Eyebrow({
  children,
  tone = "group",
  className,
  dark = false,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
  dark?: boolean;
}) {
  return (
    <p className={clsx("eyebrow flex items-center gap-3", dark ? "text-gold" : tones[tone].ink, className)}>
      <span aria-hidden className={clsx("h-px w-8", dark ? "bg-gold" : tones[tone].solid)} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "group",
  align = "left",
  dark = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  tone?: Tone;
  align?: "left" | "center";
  dark?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={clsx("max-w-3xl", align === "center" && "mx-auto text-center [&>p:first-child]:justify-center")}>
      {eyebrow && (
        <Eyebrow tone={tone} dark={dark} className="mb-5">
          {eyebrow}
        </Eyebrow>
      )}
      <Tag className={clsx(Tag === "h1" ? "text-h1" : "text-h2", dark ? "text-ivory" : "text-ink")}>{title}</Tag>
      {lead && (
        <p className={clsx("mt-6 text-lead", dark ? "text-ivory/75" : "text-muted")}>{lead}</p>
      )}
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "ghost";
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  const styles = {
    primary: "bg-ink text-ivory hover:bg-ink-800",
    secondary: "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-ivory",
    light: "bg-ivory text-ink hover:bg-gold-soft",
    ghost: "border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink",
  }[variant];
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold transition-colors duration-300 ease-out-soft",
        styles,
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-1"
      />
    </Link>
  );
}

export function TextLink({
  href,
  children,
  tone = "group",
  className,
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex items-center gap-1.5 font-semibold underline decoration-1 underline-offset-[6px] transition-colors",
        tones[tone].ink,
        "decoration-current/30 hover:decoration-current",
        className,
      )}
    >
      {children}
      <ArrowUpRight
        aria-hidden
        className="size-4 transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>
  );
}
