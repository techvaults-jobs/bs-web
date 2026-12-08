import { RiCheckLine } from "@remixicon/react";
import { cn } from "@/lib/utils";

/*
 * Template building blocks (layout language of the Lycka "Trendy" theme,
 * recreated as original artwork — no theme assets are used).
 */

/* ── Torn brush-stroke edge ─────────────────────────────────────────────
 * Generated once from a seeded PRNG so every render is identical. The edge
 * rises slightly from left to right, with fine jitter, occasional tears and
 * loose flecks above the line, like a dry-brush paint stroke.
 */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function tornPath(seed: number, w = 1440, h = 80) {
  const r = rng(seed);
  const pts: string[] = [];
  const flecks: string[] = [];
  let x = 0;
  while (x <= w) {
    const base = h * 0.78 - (x / w) * h * 0.5; // gentle upward slant
    let y = base + (r() - 0.5) * 3;
    if (r() > 0.94) y += (r() - 0.3) * 9; // occasional tear
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    if (r() > 0.88) {
      const fx = x + r() * 6;
      const fy = base - 3 - r() * 9;
      const fw = 1 + r() * 7;
      flecks.push(`M${fx.toFixed(1)},${fy.toFixed(1)}h${fw.toFixed(1)}v${(0.8 + r() * 1.4).toFixed(1)}h-${fw.toFixed(1)}z`);
    }
    x += 3 + r() * 5;
  }
  return { fill: `M0,${h} L${pts.join(" L")} L${w},${h} Z`, flecks: flecks.join(" ") };
}

const EDGES = [tornPath(7), tornPath(19), tornPath(42)];

/** Place at the very top of a section; it bleeds upward into the previous section in this section's colour. */
export function TornEdge({
  className,
  variant = 0,
  flip = false,
}: {
  className?: string; // text colour sets the fill, e.g. "text-sand"
  variant?: 0 | 1 | 2;
  flip?: boolean;
}) {
  const e = EDGES[variant];
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 -top-[clamp(1.75rem,4vw,3.75rem)] z-10 h-[calc(clamp(1.75rem,4vw,3.75rem)+1px)] w-full",
        flip && "-scale-x-100",
        className,
      )}
    >
      <path d={e.fill} fill="currentColor" />
      <path d={e.flecks} fill="currentColor" opacity="0.85" />
    </svg>
  );
}

/* ── Hand-drawn brush underline under an accent word ────────────────────── */
export function Underline({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span data-split-keep="" className={cn("relative inline-block whitespace-nowrap italic", className)}>
      {children}
      <svg
        aria-hidden
        viewBox="0 0 260 14"
        preserveAspectRatio="none"
        className="underline-stroke absolute -bottom-[0.12em] -left-[2%] h-[0.16em] min-h-[5px] w-[104%] text-gold"
      >
        <path
          d="M2 9.5C38 5.2 92 3.4 150 3.6c40 .2 76 1.6 106 3.6.9.1 1.5.9 1.4 1.8-.1.8-.8 1.4-1.6 1.4C226 9 190 7.9 150 7.8c-57-.2-110 1.6-146 5.2-1.2.1-2.2-.7-2.3-1.9-.1-.9.5-1.6 1.3-1.6Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

Underline.splitKeep = true;

/* ── Check list (template: gold check, relaxed rows, optional two columns) ── */
export function CheckList({
  items,
  columns = 1,
  dark = false,
  className,
  bold = false,
}: {
  items: string[];
  columns?: 1 | 2;
  dark?: boolean;
  className?: string;
  bold?: boolean;
}) {
  return (
    <ul className={cn("grid gap-x-10 gap-y-3.5", columns === 2 && "sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li key={item} className={cn("flex items-start gap-3", dark ? "text-white" : "text-ink", bold && "font-medium")}>
          <RiCheckLine aria-hidden className="mt-0.5 size-5 shrink-0 text-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ── Loose hand-drawn scribble (decorative, like the template's illustrations) ── */
function scribblePath(seed: number) {
  const r = rng(seed);
  let d = "";
  for (let i = 0; i < 9; i++) {
    const cx = 60 + (r() - 0.5) * 26;
    const cy = 55 + (r() - 0.5) * 20;
    const rx = 34 + r() * 18;
    const ry = 26 + r() * 16;
    const rot = r() * Math.PI;
    const pts: [number, number][] = [];
    for (let a = 0; a <= Math.PI * 2 + 0.5; a += Math.PI / 7) {
      const wob = 1 + (r() - 0.5) * 0.12;
      pts.push([
        cx + wob * (rx * Math.cos(a) * Math.cos(rot) - ry * Math.sin(a) * Math.sin(rot)),
        cy + wob * (rx * Math.cos(a) * Math.sin(rot) + ry * Math.sin(a) * Math.cos(rot)),
      ]);
    }
    // Quadratic midpoint smoothing: always a valid, smooth path
    const mid = (p: [number, number], q: [number, number]) => `${((p[0] + q[0]) / 2).toFixed(1)} ${((p[1] + q[1]) / 2).toFixed(1)}`;
    d += `M${mid(pts[0], pts[1])}`;
    for (let k = 1; k < pts.length - 1; k++) d += ` Q${pts[k][0].toFixed(1)} ${pts[k][1].toFixed(1)} ${mid(pts[k], pts[k + 1])}`;
    d += " ";
  }
  return d;
}
const SCRIBBLE = scribblePath(11);

export function Scribble({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 110" className={cn("pointer-events-none", className)} fill="none">
      <path d={SCRIBBLE} stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
