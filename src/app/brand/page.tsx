import type { Metadata } from "next";
import Image from "next/image";
import clsx from "clsx";
import { Download } from "lucide-react";
import { Eyebrow } from "@/components/kit";

export const metadata: Metadata = {
  title: "Brand Assets",
  robots: { index: false, follow: false },
};

const logos = [
  {
    title: "Primary logo",
    note: "The full monogram lockup as supplied. Use wherever there is room — print, presentations, social profiles.",
    variants: [
      { file: "bsg-logo", bg: "bg-ivory", w: 480, h: 357 },
      { file: "bsg-logo-reverse", bg: "bg-ink", w: 480, h: 357 },
      { file: "bsg-logo-gold", bg: "bg-ink", w: 480, h: 357 },
    ],
  },
  {
    title: "Horizontal lockup",
    note: "For headers, email signatures and other narrow spaces where the primary logo’s tagline would be too small to read.",
    variants: [
      { file: "bsg-logo-horizontal", bg: "bg-ivory", w: 640, h: 110 },
      { file: "bsg-logo-horizontal-reverse", bg: "bg-ink", w: 640, h: 110 },
    ],
  },
  {
    title: "Monogram",
    note: "For favicons, app icons, social avatars and watermarks.",
    variants: [
      { file: "bsg-monogram", bg: "bg-ivory", w: 256, h: 256 },
      { file: "bsg-monogram-reverse", bg: "bg-ink", w: 256, h: 256 },
    ],
  },
];

const palette = [
  { name: "Ink", hex: "#181F30", use: "Primary text, dark sections", cls: "bg-ink" },
  { name: "Ivory", hex: "#FAF8F4", use: "Page background", cls: "bg-ivory border border-line" },
  { name: "Sand", hex: "#F2EEE7", use: "Alternate sections", cls: "bg-sand" },
  { name: "Gold", hex: "#B99760", use: "Group accent (on dark)", cls: "bg-gold" },
  { name: "Gold ink", hex: "#7D6234", use: "Group accent text (on light)", cls: "bg-gold-ink" },
  { name: "Lavender", hex: "#A98EC1", use: "The Resilient Soul", cls: "bg-soul" },
  { name: "Teal", hex: "#4C7B7C", use: "Southbridge Consulting", cls: "bg-south" },
];

function DownloadLinks({ file }: { file: string }) {
  return (
    <div className="flex gap-2">
      {["svg", "png"].map((ext) => (
        <a
          key={ext}
          href={`/brand/${file}.${ext}`}
          download
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-sm text-ink transition-colors hover:border-ink"
        >
          <Download aria-hidden className="size-3.5" />
          {ext.toUpperCase()}
        </a>
      ))}
    </div>
  );
}

export default function BrandPage() {
  return (
    <div className="container-page section-y">
      <Eyebrow className="mb-6">Brand assets</Eyebrow>
      <h1 className="max-w-4xl text-h1">The Big Sek Group identity.</h1>
      <p className="mt-6 max-w-2xl text-lead text-muted">
        The BS monogram, redrawn as precise vector artwork from the client’s original logo, with the variants needed for
        web, print and social use.
      </p>

      <div className="mt-16 space-y-16">
        {logos.map((group) => (
          <section key={group.title}>
            <h2 className="text-h3">{group.title}</h2>
            <p className="mt-2 max-w-2xl text-muted">{group.note}</p>
            <div
              className={clsx(
                "mt-8 grid gap-6",
                group.variants.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2",
              )}
            >
              {group.variants.map((v) => (
                <figure key={v.file} className="overflow-hidden rounded-3xl border border-line">
                  <div className={clsx("flex items-center justify-center p-10", v.w / v.h > 3 ? "aspect-[2/1]" : "aspect-[4/3]", v.bg)}>
                    <Image
                      src={`/brand/${v.file}.svg`}
                      alt={`${group.title} — ${v.file.includes("reverse") ? "reverse" : v.file.includes("gold") ? "gold" : "standard"}`}
                      width={v.w}
                      height={v.h}
                      unoptimized
                      className="max-h-full w-auto max-w-full"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-4 bg-white px-6 py-4">
                    <span className="text-sm text-muted">{v.file}</span>
                    <DownloadLinks file={v.file} />
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-20">
        <h2 className="text-h2">Colour</h2>
        <p className="mt-3 max-w-2xl text-muted">
          The logo is monochrome: Ink on light backgrounds, Ivory on dark. Gold is reserved for the accent version.
        </p>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
          {palette.map((c) => (
            <li key={c.hex}>
              <div className={clsx("aspect-square rounded-2xl", c.cls)} />
              <p className="mt-3 font-semibold">{c.name}</p>
              <p className="text-sm text-muted">{c.hex}</p>
              <p className="mt-1 text-xs text-muted">{c.use}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-line bg-white p-8">
          <p className="eyebrow text-muted">Logo artwork</p>
          <p className="mt-4 text-[1.75rem] leading-tight">Bodoni Moda</p>
          <p className="mt-3 text-sm text-muted">Outlined in the logo files — no font installation needed.</p>
        </div>
        <div className="rounded-3xl border border-line bg-white p-8">
          <p className="eyebrow text-muted">Headings</p>
          <p className="mt-4 font-serif text-[1.75rem] leading-tight">Newsreader</p>
          <p className="mt-3 font-serif text-lg italic text-gold-ink">Building people. Strengthening businesses.</p>
        </div>
        <div className="rounded-3xl border border-line bg-white p-8">
          <p className="eyebrow text-muted">Text &amp; interface</p>
          <p className="mt-4 text-[1.75rem] font-semibold leading-tight tracking-tight">Manrope</p>
          <p className="mt-3 text-sm text-muted">Clear, warm and highly legible at every size.</p>
        </div>
      </section>

      <section className="mt-20 rounded-3xl bg-sand p-10">
        <h2 className="text-h3">Usage</h2>
        <ul className="mt-6 grid gap-3 text-muted md:grid-cols-2">
          <li>Keep clear space around the logo equal to the height of the tagline lettering.</li>
          <li>Minimum width: primary logo 160px (tagline legibility); horizontal lockup 180px; monogram 24px.</li>
          <li>Use the reverse versions on Ink or dark photography; never on mid-tones.</li>
          <li>Do not stretch, recolour outside the palette, rotate or add effects.</li>
        </ul>
      </section>
    </div>
  );
}
