import Link from "next/link";
import { RiArrowRightLine } from "@remixicon/react";
import { LogoStacked } from "./logo";
import { TornEdge } from "./blocks";
import { divisions, site } from "@/lib/site";

async function Year() {
  "use cache";
  return new Date().getFullYear();
}

const pending = <span className="text-white/80">To be confirmed</span>;

/** Template footer: navy panel with torn top edge, large serif links and a darker bottom bar. */
export function Footer() {
  return (
    <footer className="relative bg-ink text-white">
      <TornEdge className="text-ink" variant={2} />
      <div className="container-page grid gap-14 pb-16 pt-16 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-20">
        <div className="lg:col-span-4">
          <LogoStacked dark className="w-48 md:w-56" />
          <p className="mt-8 max-w-xs text-white/85">Building People. Strengthening Businesses. Creating Lasting Impact.</p>
        </div>

        <div className="lg:col-span-8">
          <ul className="space-y-3">
            {divisions.map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/${d.slug}`}
                  className="group inline-flex items-center gap-3 font-serif text-[1.625rem] leading-tight text-white hover:text-gold-light md:text-[1.75rem]"
                >
                  {d.name}
                  <RiArrowRightLine aria-hidden className="size-6 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 h-px bg-white/20" />

          <div className="mt-10 grid gap-10 sm:grid-cols-3">
            <div>
              <h2 className="eyebrow text-[0.8125rem]! text-gold-light">Links</h2>
              <ul className="mt-4 space-y-2 text-white/85">
                <li><Link className="hover:text-white" href="/about">About the Group</Link></li>
                <li><Link className="hover:text-white" href="/about#founder">Our founder</Link></li>
                <li><Link className="hover:text-white" href="/#approach">Our approach</Link></li>
                <li><Link className="hover:text-white" href="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="eyebrow text-[0.8125rem]! text-gold-light">Contact</h2>
              <ul className="mt-4 space-y-2 text-white/85">
                <li>
                  E:{" "}
                  {site.contact.email ? (
                    <a className="hover:text-white" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                  ) : (
                    pending
                  )}
                </li>
                <li>
                  T:{" "}
                  {site.contact.phone ? (
                    <a className="hover:text-white" href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>
                  ) : (
                    pending
                  )}
                </li>
                <li>
                  <Link className="text-gold-light hover:text-white" href="/#quick-booking">Book a session</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="eyebrow text-[0.8125rem]! text-gold-light">Divisions</h2>
              <ul className="mt-4 space-y-2 text-white/85">
                {divisions.map((d) => (
                  <li key={d.slug}>{d.sector}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-ink-950">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-white/70 sm:flex-row sm:items-center sm:divide-x sm:divide-white/20">
          <p className="sm:pr-5">
            © <Year /> {site.name}
          </p>
          <Link className="hover:text-white sm:px-5" href="/privacy">Privacy notice</Link>
          <span className="sm:px-5">Founded by {site.founder}</span>
        </div>
      </div>
    </footer>
  );
}
