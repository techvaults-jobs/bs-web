import type { Metadata } from "next";
import clsx from "clsx";
import { Download } from "lucide-react";
import { Mark } from "@/components/logo";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Brand Assets",
  robots: { index: false, follow: false },
};

const marks = [
  { key: "group", tone: "group", name: "The Big Sek", sub: "Group", subClass: "text-gold-ink", subDark: "text-gold" },
  { key: "resilient-soul", tone: "soul", name: "The Resilient Soul", sub: "Behavioural Health & Wellness", subClass: "text-soul-ink", subDark: "text-soul" },
  { key: "southbridge", tone: "south", name: "Southbridge", sub: "Consulting", subClass: "text-south-ink", subDark: "text-south-light" },
] as const;

const palette = [
  { name: "Ink", hex: "#181F30", use: "Primary text, dark sections", cls: "bg-ink" },
  { name: "Ivory", hex: "#FAF8F4", use: "Page background", cls: "bg-ivory border border-line" },
  { name: "Sand", hex: "#F2EEE7", use: "Alternate sections", cls: "bg-sand" },
  { name: "Gold", hex: "#B99760", use: "Group accent (on dark)", cls: "bg-gold" },
  { name: "Gold ink", hex: "#7D6234", use: "Group accent text (on light)", cls: "bg-gold-ink" },
  { name: "Lavender", hex: "#A98EC1", use: "The Resilient Soul", cls: "bg-soul" },
  { name: "Teal", hex: "#4C7B7C", use: "Southbridge Consulting", cls: "bg-south" },
];

function Files({ base }: { base: string }) {
  const files = [
    ["Logo", `${base}-logo`],
    ["Logo (reverse)", `${base}-logo-reverse`],
    ["Symbol", `${base}-symbol`],
    ["Symbol (reverse)", `${base}-symbol-reverse`],
  ];
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {files.flatMap(([label, f]) =>
        ["svg", "png"].map((ext) => (
          <li key={f + ext}>
            <a
              href={`/brand/${f}.${ext}`}
              download
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm text-ink transition-colors hover:border-ink"
            >
              <Download aria-hidden className="size-3.5" />
              {label} · {ext.toUpperCase()}
            </a>
          </li>
        )),
      )}
    </ul>
  );
}

export default function BrandPage() {
  return (
    <div className="container-page section-y">
      <Eyebrow className="mb-6">Brand assets</Eyebrow>
      <h1 className="max-w-4xl text-h1">The Rise mark.</h1>
      <p className="mt-6 max-w-2xl text-lead text-muted">
        The individual, rising from the bridge. One symbol expresses the Group’s purpose — building people and
        strengthening businesses — and adapts to each division through colour.
      </p>

      <div className="mt-16 space-y-6">
        {marks.map((m) => (
          <section key={m.key} className="overflow-hidden rounded-3xl border border-line bg-white">
            <div className="grid md:grid-cols-2">
              <div className="flex items-center gap-4 p-10 md:p-14">
                <Mark tone={m.tone} className="size-14" />
                <span className="flex flex-col leading-none">
                  <span className="font-serif text-[2rem] tracking-tight">{m.name}</span>
                  <span className={clsx("eyebrow mt-2 tracking-[0.3em]!", m.subClass)}>{m.sub}</span>
                </span>
              </div>
              <div className="flex items-center gap-4 bg-ink p-10 md:p-14">
                <Mark tone={m.tone} dark className="size-14" />
                <span className="flex flex-col leading-none">
                  <span className="font-serif text-[2rem] tracking-tight text-ivory">{m.name}</span>
                  <span className={clsx("eyebrow mt-2 tracking-[0.3em]!", m.subDark)}>{m.sub}</span>
                </span>
              </div>
            </div>
            <div className="border-t border-line px-8 py-6">
              <Files base={m.key} />
            </div>
          </section>
        ))}
      </div>

      <section className="mt-20">
        <h2 className="text-h2">Colour</h2>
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

      <section className="mt-20 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-line bg-white p-10">
          <p className="eyebrow text-muted">Display</p>
          <p className="mt-4 font-serif text-[3.5rem] leading-none">Newsreader</p>
          <p className="mt-4 font-serif text-xl italic text-gold-ink">Building people. Strengthening businesses.</p>
        </div>
        <div className="rounded-3xl border border-line bg-white p-10">
          <p className="eyebrow text-muted">Text &amp; interface</p>
          <p className="mt-4 text-[3.5rem] font-semibold leading-none tracking-tight">Manrope</p>
          <p className="mt-4 text-xl text-muted">Clear, warm and highly legible at every size.</p>
        </div>
      </section>

      <section className="mt-20 rounded-3xl bg-sand p-10">
        <h2 className="text-h3">Usage</h2>
        <ul className="mt-6 grid gap-3 text-muted md:grid-cols-2">
          <li>Keep clear space around the mark equal to the height of the circle.</li>
          <li>Minimum size: 24px symbol on screen; 10mm in print.</li>
          <li>Use the reverse versions on Ink or photography; never on mid-tones.</li>
          <li>Do not recolour, rotate, outline or add effects to the mark.</li>
        </ul>
      </section>
    </div>
  );
}
