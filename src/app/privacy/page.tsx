import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How The Big Sek Group collects, uses and protects personal information shared through this website.",
};

/*
 * Reflects what this website actually does today (an enquiry form, no
 * analytics or tracking cookies). Have it reviewed against the client's
 * jurisdiction before launch and update it whenever the site's data
 * handling changes.
 */
const sections = [
  {
    title: "Who we are",
    body: [
      `${site.name} is the parent company of The Resilient Soul (behavioural health and psychological wellness) and Southbridge Consulting (executive consulting and strategic advisory). In this notice, “we”, “us” and “our” refer to ${site.name} and its divisions.`,
    ],
  },
  {
    title: "Information we collect",
    body: [
      "When you submit an enquiry, we collect the details you choose to provide: your name, email address, and optionally your telephone number, organisation and the content of your message, along with the division your enquiry relates to.",
      "We ask that you do not include sensitive personal or medical information in the enquiry form. Where support requires such information, we will arrange a private conversation.",
    ],
  },
  {
    title: "How we use your information",
    body: [
      "We use the information you provide only to respond to your enquiry, direct it to the appropriate division and, where you choose to proceed, arrange the services you have asked about.",
      "We do not sell your personal information, and we do not use it for marketing without your consent.",
    ],
  },
  {
    title: "Cookies and analytics",
    body: [
      "This website does not use advertising or analytics cookies, and it does not track you across other websites. If this changes, we will update this notice and ask for your consent where required.",
    ],
  },
  {
    title: "Sharing and storage",
    body: [
      "Your enquiry is transmitted securely and delivered to the team responsible for responding. We use trusted service providers to host this website and deliver enquiries; they process information only on our instructions.",
      "We keep enquiry information only for as long as needed to respond and to meet any legal or professional obligations.",
    ],
  },
  {
    title: "Confidentiality",
    body: [
      "Confidentiality is one of our core values. Information shared with The Resilient Soul and Southbridge Consulting is handled with discretion and care, in line with professional standards.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "Subject to applicable data protection law, you may ask to access, correct or delete the personal information we hold about you, or object to how it is used. To make a request, please contact us using the details below.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy notice" title="Your Privacy Matters" accent="to Us" image="/images/ng/hands-lagos.jpg" lead="This notice explains what information we collect through this website, how we use it and the choices you have." />
      <section className="container-page pb-20 md:pb-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <nav aria-label="On this page" className="hidden lg:col-span-4 lg:block">
            <ol className="sticky top-32 space-y-3 border-l border-line pl-6 text-[0.9375rem] text-muted">
              {sections.map((s, i) => (
                <li key={s.title}>
                  <a href={`#s${i + 1}`} className="transition-colors hover:text-ink">
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="transition-colors hover:text-ink">
                  Contact us
                </a>
              </li>
            </ol>
          </nav>
          <div className="max-w-2xl space-y-12 lg:col-span-8">
            {sections.map((s, i) => (
              <section key={s.title} id={`s${i + 1}`}>
                <h2 className="text-h3">{s.title}</h2>
                <div className="mt-4 space-y-4 text-muted">
                  {s.body.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
            <section id="contact">
              <h2 className="text-h3">Contact us</h2>
              <p className="mt-4 text-muted">
                For any privacy question or request, please{" "}
                <Link href="/contact" className="font-semibold text-gold-ink underline underline-offset-4">
                  send us an enquiry
                </Link>
                {site.contact.email && (
                  <>
                    {" "}or email{" "}
                    <a href={`mailto:${site.contact.email}`} className="font-semibold text-gold-ink underline underline-offset-4">
                      {site.contact.email}
                    </a>
                  </>
                )}
                .
              </p>
              <p className="mt-8 text-sm text-muted">Last updated: December 2026</p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
