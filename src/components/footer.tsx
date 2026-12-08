import Link from "next/link";
import { LogoStacked } from "./logo";
import { divisions, site } from "@/lib/site";

async function Year() {
  "use cache";
  return new Date().getFullYear();
}

const pending = <span className="text-ivory/60">To be confirmed</span>;

export function Footer() {
  return (
    <footer className="bg-ink-950 text-ivory">
      <div className="container-page pb-10 pt-20 md:pt-24">
        <div className="grid gap-14 border-b border-ivory/10 pb-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <LogoStacked dark className="w-52 md:w-60" />
            <p className="mt-10 max-w-md font-serif text-[1.625rem] leading-snug text-ivory/90">
              Building people. Strengthening businesses. Creating lasting impact.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="eyebrow font-sans text-gold">The Group</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem] text-ivory/75">
                <li><Link className="hover:text-ivory" href="/about">About us</Link></li>
                <li><Link className="hover:text-ivory" href="/about#founder">Our founder</Link></li>
                <li><Link className="hover:text-ivory" href="/about#values">Our values</Link></li>
                <li><Link className="hover:text-ivory" href="/#approach">Our approach</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="eyebrow font-sans text-gold">Divisions</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem] text-ivory/75">
                {divisions.map((d) => (
                  <li key={d.slug}>
                    <Link className="hover:text-ivory" href={`/${d.slug}`}>{d.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow font-sans text-gold">Contact</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem] text-ivory/75">
                <li>
                  <span className="block text-xs text-ivory/60">Email</span>
                  {site.contact.email ? <a className="hover:text-ivory" href={`mailto:${site.contact.email}`}>{site.contact.email}</a> : pending}
                </li>
                <li>
                  <span className="block text-xs text-ivory/60">Telephone</span>
                  {site.contact.phone ? <a className="hover:text-ivory" href={`tel:${site.contact.phone}`}>{site.contact.phone}</a> : pending}
                </li>
                <li><Link className="text-gold hover:text-ivory" href="/contact">Send an enquiry</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-sm text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>© <Year /> {site.name}. Founded by {site.founder}.</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <span>The Resilient Soul · Southbridge Consulting</span>
            <Link className="hover:text-ivory" href="/privacy">Privacy notice</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
