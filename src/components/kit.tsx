import Link from "next/link";
import { RiLoginCircleLine } from "@remixicon/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SplitText } from "./motion";
import { Underline } from "./blocks";
import type { Division } from "@/lib/site";

export const tones = {
  group: { ink: "text-gold-ink", soft: "bg-gold-soft", solid: "bg-gold", border: "border-gold" },
  soul: { ink: "text-soul-ink", soft: "bg-soul-soft", solid: "bg-soul", border: "border-soul" },
  south: { ink: "text-south-ink", soft: "bg-south-soft", solid: "bg-south", border: "border-south" },
} as const;

export type Tone = keyof typeof tones | Division["tone"];

/** Template eyebrow: tracked uppercase label in the accent colour. */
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
    <p className={cn("eyebrow", dark ? "text-gold-light" : tone === "group" ? "text-gold-ink" : tones[tone].ink, className)}>
      {children}
    </p>
  );
}

/**
 * Template section heading: eyebrow, Castoro title with an italic accent word
 * carrying the hand-drawn underline, and an optional lead paragraph.
 */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  lead,
  tone = "group",
  align = "left",
  dark = false,
  as = "h2",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  accent?: string;
  lead?: React.ReactNode;
  tone?: Tone;
  align?: "left" | "center";
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Eyebrow tone={tone} dark={dark} className="mb-4">
          {eyebrow}
        </Eyebrow>
      )}
      <SplitText as={as} className={cn(as === "h1" ? "text-h1" : "text-h2", dark ? "text-white" : "text-ink")}>
        {title}
        {accent && (
          <>
            {" "}
            <Underline>{accent}</Underline>
          </>
        )}
      </SplitText>
      {lead && <p className={cn("mt-7 text-[1.0625rem] leading-[1.8]", dark ? "text-white/80" : "text-muted")}>{lead}</p>}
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
  variant?: "default" | "dark" | "outline" | "light" | "ghost" | "gold";
  size?: "default" | "sm" | "lg";
  className?: string;
}) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link href={href}>
        {children}
        <RiLoginCircleLine aria-hidden data-icon="arrow" />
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
