/**
 * Single source of truth for site content.
 * All copy is drawn from The Big Sek Group corporate profile (December 2026).
 * Items marked `null` are not yet supplied by the client — the UI renders
 * them as "To be confirmed" rather than inventing details.
 */

import type { StaticImageData } from "next/image";
import soulSession from "../../public/images/ng/hero-1.jpg";
import soulCouples from "../../public/images/ng/hands-lagos.jpg";
import southPartnership from "../../public/images/ng/hero-2.jpg";
import southTowers from "../../public/images/ng/portrait-man.jpg";
import founderPortrait from "../../public/images/founder/founder-portrait.jpg";
import founderSquare from "../../public/images/founder/founder-square.jpg";

export const siteUrl =
  process.env.SITE_URL ??
  (process.env.RAILWAY_PUBLIC_DOMAIN ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}` : "http://localhost:3000");

export const site = {
  name: "The Big Sek Group",
  tagline: "Building People. Strengthening Businesses. Creating Lasting Impact.",
  description:
    "The Big Sek Group is a diversified business group delivering professional services across behavioural health, psychological wellness, executive consulting and strategic business advisory.",
  founder: "Babatola Sekinat Moromoke",
  /** 4:5 portrait for the About page; square head-and-shoulders crop for circular frames. */
  founderPortrait: founderPortrait as StaticImageData | null,
  founderSquare,
  contact: {
    email: "thebigsekgroup@gmail.com",
    southbridgeEmail: "southbridgeconsults@gmail.com",
    /** Display format; `phoneHref` is the international form for tel: links. */
    phone: "0809 023 3341",
    phoneHref: "+2348090233341",
    social: null as string | null,
  },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Divisions", href: "/#divisions", children: "divisions" as const },
  { label: "Our Approach", href: "/#approach" },
  { label: "Contact", href: "/contact" },
];

export type Division = {
  slug: "the-resilient-soul" | "southbridge-consulting";
  name: string;
  index: string;
  sector: string;
  short: string;
  intro: string;
  overview: string;
  philosophy: string;
  tone: "soul" | "south";
  image: StaticImageData;
  imageAlt: string;
  secondaryImage: StaticImageData;
  secondaryAlt: string;
  pillars: { title: string; body: string }[];
  services: string[];
  /** Grouped service catalogue (Southbridge HR services). */
  serviceGroups?: { title: string; items: string[] }[];
  audience: string[];
  ctaLabel: string;
  faqs: { q: string; a: string }[];
};

export const divisions: Division[] = [
  {
    slug: "the-resilient-soul",
    name: "The Resilient Soul",
    index: "01",
    sector: "Behavioural Health & Psychological Wellness",
    short:
      "Supporting individuals and couples through emotional challenges, relationship transitions and personal growth.",
    intro:
      "The Resilient Soul supports individuals and couples as they navigate emotional challenges, relationship difficulties, personal development and life transitions.",
    overview:
      "Its work is grounded in compassion, confidentiality and a personalised approach to support — creating a safe space for healing, self-discovery and lasting resilience.",
    philosophy:
      "Healing, growth and resilience are essential to living a fulfilled life.",
    tone: "soul",
    image: soulSession,
    imageAlt: "Two Nigerian women laughing together in warm conversation",
    secondaryImage: soulCouples,
    secondaryAlt: "A Nigerian couple holding hands",
    pillars: [
      {
        title: "Individual support",
        body: "Self-discovery, self-esteem, confidence and emotional regulation.",
      },
      {
        title: "Couples & relationships",
        body: "Communication, relationship concerns and conflict navigation.",
      },
      {
        title: "Healing & recovery",
        body: "Breakup recovery, grief support and adjustment through difficult experiences.",
      },
      {
        title: "Wellness & assessment",
        body: "Psychological wellness assessment, tailored support and appropriate referrals.",
      },
    ],
    services: [
      "Individual therapy and self-discovery",
      "Couples and relationship therapy",
      "Breakup and emotional recovery support",
      "Grief and bereavement support",
      "Self-esteem and confidence development",
      "Psychological wellness assessments",
      "Emotional wellness programmes",
      "Mental health education and awareness",
    ],
    audience: ["Individuals", "Couples", "Working professionals"],
    ctaLabel: "Request confidential support",
    faqs: [
      {
        q: "What happens after I make an enquiry?",
        a: "We begin by listening carefully to understand your needs, your context and the outcome you hope for. We then consider the appropriate options, agree a tailored support pathway with you, and review progress together as we go.",
      },
      {
        q: "Is what I share kept confidential?",
        a: "Confidentiality is one of our core values. Our work is grounded in compassion, confidentiality and a personalised approach, and the information you share is handled with care.",
      },
      {
        q: "Do you work with couples as well as individuals?",
        a: "Yes. The Resilient Soul supports individuals and couples — including relationship concerns, communication, conflict navigation and recovery after a breakup.",
      },
      {
        q: "What if I need a different kind of support?",
        a: "Our psychological wellness assessments help identify the support that is right for you. Where appropriate, we will make a referral to another professional or service.",
      },
    ],
  },
  {
    slug: "southbridge-consulting",
    name: "Southbridge Consulting",
    index: "02",
    sector: "Executive Consulting & Strategic Advisory",
    short:
      "Strategic advisory and professional consulting for executives, entrepreneurs and organisations.",
    intro:
      "Southbridge Consulting provides strategic solutions, professional advisory and business support services to individuals, executives, entrepreneurs and organisations.",
    overview:
      "Its focus is helping clients navigate business challenges, strengthen organisational capacity, improve decision-making and pursue sustainable growth — across local and international markets.",
    philosophy:
      "Clear priorities, strong operations and informed decisions are the foundation of sustainable growth.",
    tone: "south",
    image: southPartnership,
    imageAlt: "A smiling Nigerian professional couple reviewing work on a laptop",
    secondaryImage: southTowers,
    secondaryAlt: "A confident, smiling Nigerian professional",
    pillars: [
      {
        title: "Business strategy",
        body: "Strategic planning, growth priorities and business development.",
      },
      {
        title: "Executive support",
        body: "Advisory support for professionals, leaders and decision-makers.",
      },
      {
        title: "Organisational development",
        body: "Structure, people, processes and organisational effectiveness.",
      },
      {
        title: "Operational advisory",
        body: "Process improvement, business systems and implementation support.",
      },
    ],
    services: [
      "Business strategy and advisory",
      "Executive consulting and professional support",
      "Business development and growth strategy",
      "Organisational development",
      "Corporate structuring and operational advisory",
      "Leadership and management support",
      "Business process improvement",
      "Strategic partnerships and market expansion",
    ],
    serviceGroups: [
      {
        title: "Recruitment",
        items: [
          "Executive recruitment and headhunting",
          "Permanent and contract staffing",
          "Talent sourcing and placement",
          "Background and reference checks",
        ],
      },
      {
        title: "HR Consultancy",
        items: [
          "HR policy development",
          "Employee handbook development",
          "Organisational restructuring",
          "HR audits and compliance advisory",
        ],
      },
      {
        title: "Payroll & Personnel Management",
        items: [
          "Payroll administration",
          "Employee records management",
          "Leave and attendance management",
          "Compensation and benefits advisory",
        ],
      },
      {
        title: "Learning & Development",
        items: ["Corporate training", "Leadership development", "Staff capacity building", "Performance management"],
      },
      {
        title: "Organisational Development",
        items: [
          "Employee engagement",
          "Workplace culture development",
          "Conflict resolution",
          "Employee wellness and wellbeing programmes",
        ],
      },
      {
        title: "Executive Search & Staffing",
        items: [
          "C-suite recruitment",
          "Senior management recruitment",
          "Confidential executive headhunting",
          "Domestic and international talent sourcing",
        ],
      },
    ],
    audience: [
      "Entrepreneurs & business owners",
      "Executives & leadership teams",
      "Corporate organisations",
      "International clients",
    ],
    ctaLabel: "Discuss a business need",
    faqs: [
      {
        q: "Who does Southbridge Consulting work with?",
        a: "We work with individuals, executives, entrepreneurs, business owners, leadership teams and organisations seeking strategic clarity, stronger operations and sustainable growth.",
      },
      {
        q: "How does an engagement begin?",
        a: "Every engagement starts with understanding — clarifying the challenge, the context and the outcome you want. From there we assess options, design a tailored recommendation and agree how we will support implementation.",
      },
      {
        q: "Do you work with international clients?",
        a: "Yes. Southbridge Consulting is positioned to serve clients across both local and international markets.",
      },
      {
        q: "How is business information handled?",
        a: "With discretion. Confidentiality is a core value of The Big Sek Group, and client and business information is handled carefully and responsibly.",
      },
    ],
  },
];

export const approach = [
  { title: "Understand", body: "Listen carefully and clarify the need, context and desired outcome." },
  { title: "Assess", body: "Consider the situation and identify appropriate options or support." },
  { title: "Design", body: "Develop a tailored plan, recommendation or service pathway." },
  { title: "Support", body: "Deliver agreed services with care, professionalism and clear communication." },
  { title: "Review", body: "Reflect on progress and identify practical next steps." },
];

export const values = [
  { title: "Integrity", body: "Upholding honesty, transparency and accountability." },
  { title: "Excellence", body: "Maintaining high standards in service delivery." },
  { title: "Innovation", body: "Embracing progressive ideas and effective solutions." },
  { title: "Confidentiality", body: "Respecting the privacy of our clients and partners." },
  { title: "Empowerment", body: "Helping individuals and organisations reach their potential." },
  { title: "Professionalism", body: "Building relationships through competence, respect and responsibility." },
  { title: "Impact", body: "Creating meaningful and measurable value." },
];

export const audience = [
  "Individuals and families",
  "Couples and professionals",
  "Corporate organisations",
  "Business owners and entrepreneurs",
  "Senior executives and leadership teams",
  "Local and international clients",
];

export const vision =
  "To build a globally recognised business group delivering innovative, high-quality solutions across human development, behavioural health, executive consulting and strategic business advisory.";

export const mission =
  "To empower individuals, strengthen organisations and create sustainable value through professional services that promote psychological wellness, personal development, business growth and organisational excellence.";

/** Quick-booking session types (hero form). Grounded in the divisions' published services. */
export const sessionTypes = [
  { value: "psychotherapy", label: "Individual therapy (psychotherapy)" },
  { value: "counselling", label: "Counselling session" },
  { value: "couples", label: "Couples & relationship therapy" },
  { value: "grief", label: "Grief & bereavement support" },
  { value: "breakup", label: "Breakup & emotional recovery" },
  { value: "confidence", label: "Self-esteem & confidence" },
  { value: "assessment", label: "Psychological wellness assessment" },
  { value: "executive", label: "Executive / business consultation" },
  { value: "hr", label: "HR services consultation" },
] as const;

export const heroSlides = [
  {
    eyebrow: "The Resilient Soul",
    title: "Healing, Growth &",
    accent: "Resilience",
    image: "/images/ng/hero-1.jpg",
    alt: "Two Nigerian women laughing together over coffee",
  },
  {
    eyebrow: "The Big Sek Group",
    title: "Building People, Strengthening",
    accent: "Businesses",
    image: "/images/ng/hero-2.jpg",
    alt: "A smiling Nigerian professional couple reviewing work on a laptop",
  },
] as const;

/** Home "services" masonry cards. */
export const homeServices = [
  {
    eyebrow: "Therapy",
    title: "Individual Therapy & Self-Discovery",
    href: "/the-resilient-soul#services",
    image: "/images/ng/svc-individual.jpg",
    alt: "A young Nigerian woman smiling warmly",
    tone: "light",
  },
  {
    eyebrow: "Counselling",
    title: "Couples & Relationship Therapy",
    href: "/the-resilient-soul#services",
    image: "/images/ng/svc-couples.jpg",
    alt: "A Nigerian couple in traditional attire smiling together",
    tone: "dark",
  },
  {
    eyebrow: "Wellness",
    title: "Building Your Self-Esteem & Confidence",
    href: "/the-resilient-soul#services",
    image: "/images/ng/svc-confidence.jpg",
    alt: "A Nigerian woman with headphones smiling at her desk",
    tone: "dark",
  },
  {
    eyebrow: "Southbridge",
    title: "Executive Consulting & Strategy",
    href: "/southbridge-consulting",
    image: "/images/ng/svc-executive.jpg",
    alt: "A smiling Nigerian professional working on a laptop",
    tone: "light",
  },
] as const;
