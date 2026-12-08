import type { Metadata } from "next";
import { LifeBuoy, Lock, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/sections";
import { ContactForm } from "@/components/contact-form";
import { Toaster } from "@/components/ui/sonner";
import { Reveal, Stagger } from "@/components/motion";
import { divisions, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Enquiries",
  description: "Contact The Big Sek Group, The Resilient Soul or Southbridge Consulting.",
};

export default function ContactPage() {
  const details = [
    { icon: Mail, label: "Email", value: site.contact.email, href: site.contact.email && `mailto:${site.contact.email}` },
    { icon: Phone, label: "Telephone", value: site.contact.phone, href: site.contact.phone && `tel:${site.contact.phone}` },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact & enquiries"
        title={
          <>
            Let’s begin a <span className="italic text-gold-ink">conversation.</span>
          </>
        }
        lead="Tell us a little about what you need. Your enquiry will be directed to the right division and handled with care and confidentiality."
      />

      <section className="container-page pb-20 md:pb-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <Stagger className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-ink p-8 text-ivory md:p-10">
              <h2 className="eyebrow font-sans text-gold">Direct contact</h2>
              <ul className="mt-6 space-y-6">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex gap-4">
                    <Icon aria-hidden className="mt-1 size-5 shrink-0 text-gold" />
                    <div>
                      <p className="text-sm text-ivory/60">{label}</p>
                      {value && href ? (
                        <a href={href} className="text-lg hover:text-gold">
                          {value}
                        </a>
                      ) : (
                        <p className="text-lg text-ivory/60">To be confirmed</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-line bg-white p-8 md:p-10">
              <h2 className="eyebrow font-sans text-muted">Our divisions</h2>
              <ul className="mt-6 space-y-6">
                {divisions.map((d) => (
                  <li key={d.slug} className="flex gap-4">
                    <span aria-hidden className={`mt-2.5 size-2 shrink-0 rounded-full ${d.tone === "soul" ? "bg-soul" : "bg-south"}`} />
                    <div>
                      <p className="font-serif text-[1.375rem] leading-tight">{d.name}</p>
                      <p className="mt-1 text-sm text-muted">{d.sector}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 rounded-3xl bg-soul-soft p-8">
              <Lock aria-hidden className="mt-1 size-5 shrink-0 text-soul-ink" />
              <p className="text-ink/80">
                <span className="font-semibold text-ink">Confidentiality first.</span> We respect the privacy of every
                client and partner. Information you share is used only to respond to your enquiry.
              </p>
            </div>

            <div className="flex gap-4 rounded-3xl border border-line p-8">
              <LifeBuoy aria-hidden className="mt-1 size-5 shrink-0 text-muted" />
              <p className="text-sm text-muted">
                This form is not for urgent or emergency support. If you or someone else is in immediate danger, please
                contact your local emergency services.
              </p>
            </div>
          </Stagger>
        </div>
      </section>
      <Toaster />
    </>
  );
}
