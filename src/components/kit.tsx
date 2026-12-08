import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SplitText } from "./motion";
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
    <p className={cn("eyebrow flex items-center gap-3", dark ? "text-gold" : tones[tone].ink, className)}>
      <span aria-hidden className={cn("h-px w-8", dark ? "bg-gold" : tones[tone].solid)} />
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
  as = "h2",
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
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center [&>p:first-child]:justify-center")}>
      {eyebrow && (
        <Eyebrow tone={tone} dark={dark} className="mb-5">
          {eyebrow}
        </Eyebrow>
      )}
      <SplitText as={as} className={cn(as === "h1" ? "text-h1" : "text-h2", dark ? "text-ivory" : "text-ink")}>
        {title}
      </SplitText>
      {lead && <p className={cn("mt-6 text-lead", dark ? "text-ivory/75" : "text-muted")}>{lead}</p>}
    </div>
  );
}

/** Brand call-to-action link built on the design-system Button. */
export function ButtonLink({
  href,
  children,
  variant = "default",
  size,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "default" | "outline" | "light" | "ghost" | "gold";
  size?: "default" | "sm" | "lg";
  className?: string;
}) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link href={href}>
        {children}
        <ArrowRight aria-hidden data-icon="arrow" />
      </Link>
    </Button>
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
      className={cn(
        "group inline-flex items-center gap-1.5 font-semibold underline decoration-current/30 decoration-1 underline-offset-[6px] transition-colors hover:decoration-current",
        tones[tone].ink,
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
