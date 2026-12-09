import type {Metadata} from "next";
import Link from "next/link";
import {ArrowUpRight, Check} from "lucide-react";

const SITE_URL = "https://www.luluwebstudio.com";
const title = "Pricing | Websites, Hosting, SEO & Ads";
const description =
  "Transparent pricing from Lulu Web Studio in Philadelphia: custom websites from $1,500, hosting from $29/month, SEO for $1,000/month, and Google and Meta ads management.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {canonical: "/pricing"},
  openGraph: {type: "website", url: "/pricing", title, description, images: [{url: "/og-image.png", width: 1200, height: 630, alt: "Lulu Web Studio pricing"}]},
  twitter: {card: "summary_large_image", title, description, images: ["/og-image.png"]},
};

type Plan = {name: string; price: string; unit?: string; note?: string; features: string[]; href?: string};

// Source of truth: the "Lulu Web Studio – Pricing" doc. Keep these in sync when prices change.
const build: Plan = {
  name: "Custom Website",
  price: "$1,500",
  unit: "starting, one-time",
  note: "Final price depends on page count, features, and integrations. You get a fixed quote after a short discovery call.",
  features: [
    "Custom-designed, mobile-friendly website",
    "Contact and quote forms with email delivery",
    "On-page SEO set up at launch",
    "A content management system where you need one",
  ],
  href: "/services/custom-website-development",
};

const plans: Plan[] = [
  {
    name: "Hosting",
    price: "$29",
    unit: "/month",
    features: [
      "Hosting, SSL, and domain/DNS management",
      "Uptime monitoring, security, and dependency updates",
      "Backups",
      "Form spam protection",
      "Email support",
    ],
  },
  {
    name: "Growth",
    price: "$99",
    unit: "/month",
    note: "Everything in Hosting, plus:",
    features: [
      "Technical SEO upkeep: local schema, titles and meta, Core Web Vitals",
      "Google Business Profile management: posts, photos, hours, and services",
      "Replies to your 4- and 5-star Google reviews",
      "Review requests sent to your customers",
      "A one-page monthly report in plain English",
      "Priority support",
    ],
  },
];

const marketing: Plan[] = [
  {
    name: "SEO",
    price: "$1,000",
    unit: "/month",
    note: "One plan, not tiers: SEO works when every part happens together, so every client gets the full program.",
    features: [
      "Keyword research and strategy for your services and area",
      "New content each month: service pages and blog posts",
      "Local SEO: Google Business Profile and directory citations",
      "Link building",
      "Technical fixes and on-page optimization",
      "Monthly ranking, traffic, and leads report",
    ],
    href: "/services/seo",
  },
  {
    name: "Google Ads Management",
    price: "$500",
    unit: "/month",
    features: [
      "Campaign setup, keyword research, and ad copy",
      "Ongoing bid, keyword, and negative keyword management",
      "Conversion and call tracking",
      "Monthly performance report",
    ],
    href: "/services/google-ads",
  },
  {
    name: "Meta Ads Management",
    price: "$1,000",
    unit: "/month",
    features: [
      "Facebook and Instagram campaign strategy and targeting",
      "Ad creative and copy",
      "Meta Pixel and conversion tracking",
      "Ongoing testing, optimization, and monthly reports",
    ],
    href: "/services/meta-ads",
  },
];

const faqs = [
  {q: "Is ad spend included in the ads management price?", a: "No. Management fees cover our work. You pay Google or Meta directly for your ads, so you always control and see your ad budget."},
  {q: "How are content edits billed?", a: "Content edits on Hosting and Growth plans are billed hourly, so you only pay for the changes you ask for."},
  {q: "What's the difference between the Growth plan and SEO?", a: "Growth keeps your site technically healthy and your Google Business Profile current. SEO is a full campaign: research, new content every month, citations, and link building to grow your rankings."},
  {q: "Can I add automated review requests from my CRM?", a: "Yes. If you use a CRM such as Jobber, Housecall Pro, or QuickBooks, we can connect it so review requests go out automatically, for a one-time setup fee of $150–$300."},
];

function PlanCard({plan, highlight = false}: {plan: Plan; highlight?: boolean}) {
  return (
    <article className={`flex flex-col rounded-3xl border p-7 md:p-8 ${highlight ? "bg-white text-black border-white" : "bg-white/5 border-white/10"}`}>
      <h3 className="text-xl font-semibold">{plan.name}</h3>
      <p className="mt-4">
        <span className="text-4xl md:text-5xl font-bold tracking-tight">{plan.price}</span>
        {plan.unit && <span className={highlight ? "text-neutral-600" : "text-white/60"}> {plan.unit}</span>}
      </p>
      {plan.note && <p className={`mt-4 text-sm leading-relaxed ${highlight ? "text-neutral-600" : "text-white/70"}`}>{plan.note}</p>}
      <ul className="mt-6 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3">
            <Check className="w-4 h-4 mt-1 flex-shrink-0" />
            <span className={highlight ? "text-neutral-800" : "text-white/85"}>{f}</span>
          </li>
        ))}
      </ul>
      {plan.href && (
        <Link href={plan.href} className="mt-auto pt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4">
          About this service <ArrowUpRight className="w-4 h-4" />
        </Link>
      )}
    </article>
  );
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {"@type": "ListItem", position: 1, name: "Home", item: SITE_URL},
        {"@type": "ListItem", position: 2, name: "Pricing", item: `${SITE_URL}/pricing`},
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({"@type": "Question", name: f.q, acceptedAnswer: {"@type": "Answer", text: f.a}})),
    },
  ],
};

export default function PricingPage() {
  return (
    <article className="min-h-screen bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}} />

      <header className="max-w-6xl mx-auto px-6 lg:px-12 pt-32 md:pt-40 pb-12">
        <p className="uppercase text-xs sm:text-sm tracking-widest text-white/60 mb-4">Pricing</p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">Simple, transparent pricing</h1>
        <p className="text-lg md:text-xl text-white/80 max-w-3xl leading-relaxed">
          No packages padded with things you don&apos;t need. Here&apos;s what a custom website, ongoing care, and
          marketing cost with our Philadelphia studio.
        </p>
      </header>

      <section className="max-w-6xl mx-auto px-6 lg:px-12 py-10 md:py-14" aria-labelledby="build-title">
        <h2 id="build-title" className="text-2xl md:text-3xl font-bold mb-8">Your website</h2>
        <div className="grid md:grid-cols-3 gap-5">
          <PlanCard plan={build} highlight />
          {plans.map((p) => <PlanCard key={p.name} plan={p} />)}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 lg:px-12 py-10 md:py-14" aria-labelledby="marketing-title">
        <h2 id="marketing-title" className="text-2xl md:text-3xl font-bold mb-3">Marketing</h2>
        <p className="text-white/70 mb-8">Monthly management fees. Ad spend is paid directly to Google or Meta and isn&apos;t included.</p>
        <div className="grid md:grid-cols-3 gap-5">
          {marketing.map((p) => <PlanCard key={p.name} plan={p} />)}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 lg:px-12 py-12 md:py-20" aria-labelledby="faq-title">
        <h2 id="faq-title" className="text-2xl md:text-3xl font-bold mb-8">Pricing FAQs</h2>
        <div className="space-y-5">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl bg-white/5 border border-white/10 p-6 md:p-8">
              <h3 className="text-xl font-semibold mb-3">{f.q}</h3>
              <p className="text-white/80 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 lg:px-12 py-12 md:py-24">
        <div className="rounded-3xl bg-white text-black p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get a fixed quote</h2>
          <p className="text-neutral-600 text-lg mb-8 max-w-xl mx-auto">Tell us about your project and we&apos;ll get back to you within one business day.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-black px-8 py-4 text-white font-medium hover:bg-neutral-800 transition-colors">
            Start the Conversation <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </article>
  );
}
