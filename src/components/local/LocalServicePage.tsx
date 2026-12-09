import Link from "next/link";
import {ArrowUpRight, Check} from "lucide-react";
import type {City} from "@/data/cities";

const SITE_URL = "https://www.luluwebstudio.com";

export type LocalServiceKind = "custom-website-development" | "seo";

type ServiceCopy = {
  heading: string;
  intro: string;
  bullets: string[];
  faqs: {q: string; a: string}[];
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  serviceSchemaName: string;
  serviceSchemaDescription: string;
};

// Prices match our published pricing (see /pricing).
const WEBSITE_STARTING_PRICE = "$1,500";
const SEO_MONTHLY_PRICE = "$1,000";

const COPY: Record<LocalServiceKind, (city: City) => ServiceCopy> = {
  "custom-website-development": (city) => ({
    heading: `Web Design in ${city.name}, ${city.stateAbbr}`,
    intro: city.webIntro,
    bullets: [
      "Custom design built around your services and customers, not a template",
      "Mobile-first development and accessibility built in",
      "Core Web Vitals optimization for fast load times",
      "On-page SEO at launch: titles, schema, and internal links",
      `Google Business Profile and local schema set up for ${city.name}`,
      "Hosting, support, and updates after launch",
    ],
    faqs: [
      {
        q: `How much does a custom website cost in ${city.name}?`,
        a: `Our custom websites start at ${WEBSITE_STARTING_PRICE}. The final price depends on the number of pages, custom features, ecommerce, and integrations, and we give you a fixed quote after a short discovery call. Hosting plans start at $29/month.`,
      },
      {
        q: "How long does it take to build a website?",
        a: "A standard marketing site typically takes 4–8 weeks from kickoff to launch. Larger builds with ecommerce or custom features take longer, and we agree on a timeline before we start.",
      },
      city.localFaq,
      {
        q: "What technology do you build on?",
        a: "We build with Next.js and React, hosted on Vercel, which keeps sites fast and secure. When you need to edit content yourself, we add a CMS such as Sanity.",
      },
    ],
    relatedServiceSlug: "seo",
    relatedServiceLabel: "SEO",
    serviceSchemaName: `Web Design in ${city.name}, ${city.stateAbbr}`,
    serviceSchemaDescription: `Custom web design and development for ${city.name}, ${city.stateAbbr} businesses from a Philadelphia studio. Fast, mobile-first websites starting at ${WEBSITE_STARTING_PRICE}.`,
  }),
  seo: (city) => ({
    heading: `SEO Services in ${city.name}, ${city.stateAbbr}`,
    intro: city.seoIntro,
    bullets: [
      `Local SEO for the ${city.name} towns and neighborhoods you serve`,
      "Google Business Profile optimization and directory citations",
      "Keyword research and strategy for your services and service area",
      "New content each month: service pages and blog posts",
      "Link building, technical fixes, and on-page optimization",
      "Monthly report on rankings, traffic, and leads",
    ],
    faqs: [
      {
        q: `How much does SEO cost in ${city.name}?`,
        a: `We offer one SEO plan at ${SEO_MONTHLY_PRICE}/month, not tiers. SEO works when research, content, local listings, links, and technical fixes happen together, so every client gets the full program.`,
      },
      {
        q: "How long until I see results from SEO?",
        a: "Local SEO often shows measurable movement in 60–90 days. More competitive keywords take longer. We report every month so you can see what's moving.",
      },
      city.localFaq,
      {
        q: "Do you guarantee #1 rankings?",
        a: "No. Nobody can honestly guarantee rankings. We guarantee consistent work, transparent monthly reporting, and a plan focused on qualified leads rather than vanity metrics.",
      },
    ],
    relatedServiceSlug: "custom-website-development",
    relatedServiceLabel: "Web Design",
    serviceSchemaName: `SEO Services in ${city.name}, ${city.stateAbbr}`,
    serviceSchemaDescription: `Local SEO for ${city.name}, ${city.stateAbbr} businesses from a Philadelphia studio: Google Business Profile, content, links, and technical SEO for ${SEO_MONTHLY_PRICE}/month.`,
  }),
};

interface LocalServicePageProps {
  kind: LocalServiceKind;
  city: City;
}

export function buildLocalServiceJsonLd({kind, city}: LocalServicePageProps) {
  const copy = COPY[kind](city);
  const pageUrl = `${SITE_URL}/${kind}/${city.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: copy.serviceSchemaName,
        description: copy.serviceSchemaDescription,
        url: pageUrl,
        provider: {"@id": `${SITE_URL}/#business`},
        areaServed: {
          "@type": city.name.endsWith("County") ? "AdministrativeArea" : "City",
          name: city.name,
          containedInPlace: {"@type": "State", name: city.state},
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: copy.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {"@type": "Answer", text: faq.a},
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {"@type": "ListItem", position: 1, name: "Home", item: SITE_URL},
          {
            "@type": "ListItem",
            position: 2,
            name: kind === "custom-website-development" ? "Web Design" : "SEO",
            item: `${SITE_URL}/services/${kind}`,
          },
          {"@type": "ListItem", position: 3, name: city.name, item: pageUrl},
        ],
      },
    ],
  };
}

export default function LocalServicePage({kind, city}: LocalServicePageProps) {
  const copy = COPY[kind](city);
  const otherKind: LocalServiceKind = kind === "custom-website-development" ? "seo" : "custom-website-development";
  const otherKindLabel = otherKind === "seo" ? "SEO" : "Web Design";

  return (
    <article className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildLocalServiceJsonLd({kind, city})),
        }}
      />

      <header className="max-w-5xl mx-auto px-6 lg:px-12 pt-32 md:pt-40 pb-12">
        <p className="uppercase text-xs sm:text-sm tracking-widest text-white/60 mb-4">
          {city.name}, {city.stateAbbr} · {kind === "custom-website-development" ? "Web Design" : "SEO"}
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          {copy.heading}
        </h1>
        <p className="text-lg md:text-xl text-white/80 max-w-3xl leading-relaxed">
          {copy.intro}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-black text-sm sm:text-base hover:bg-white/90 transition-colors"
          >
            Get a Free Quote
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href={`/services/${kind === "custom-website-development" ? "custom-website-development" : "seo"}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-white text-sm sm:text-base hover:border-white transition-colors"
          >
            Learn about our {kind === "custom-website-development" ? "web design" : "SEO"} process
          </Link>
        </div>
      </header>

      {/* About this area */}
      <section className="max-w-5xl mx-auto px-6 lg:px-12 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-5">{city.local.heading}</h2>
        <p className="text-white/80 text-lg leading-relaxed max-w-3xl">{city.local.body}</p>
        <h3 className="text-sm uppercase tracking-widest text-white/60 mt-10 mb-4">Areas we serve in {city.name}</h3>
        <ul className="flex flex-wrap gap-2">
          {city.places.map((place) => (
            <li key={place} className="rounded-full border border-white/20 px-4 py-1.5 text-white/85">{place}</li>
          ))}
        </ul>
        {city.caseStudy && (
          <Link href={city.caseStudy.href} className="mt-10 flex items-center justify-between gap-6 rounded-2xl bg-white/5 border border-white/10 p-6 hover:border-white/30 transition-colors">
            <span>
              <span className="block text-sm uppercase tracking-widest text-white/60 mb-1">{city.name} project</span>
              <span className="block text-xl font-semibold">{city.caseStudy.title}</span>
              <span className="block text-white/75 mt-1">{city.caseStudy.summary}</span>
            </span>
            <ArrowUpRight className="w-5 h-5 flex-shrink-0" />
          </Link>
        )}
      </section>

      {/* What's included */}
      <section className="max-w-5xl mx-auto px-6 lg:px-12 py-12 md:py-20">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">
          What&apos;s included
        </h2>
        <ul className="grid md:grid-cols-2 gap-4">
          {copy.bullets.map((b) => (
            <li
              key={b}
              className="flex items-start gap-4 rounded-2xl bg-white/5 border border-white/10 p-5"
            >
              <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                <Check className="w-4 h-4 text-black" />
              </div>
              <span className="text-white/90">{b}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-6 lg:px-12 py-12 md:py-20">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">
          {city.name} FAQs
        </h2>
        <div className="space-y-6">
          {copy.faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-2xl bg-white/5 border border-white/10 p-6 md:p-8"
            >
              <h3 className="text-xl font-semibold mb-3">{faq.q}</h3>
              <p className="text-white/80 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cross-link to sibling service */}
      <section className="max-w-5xl mx-auto px-6 lg:px-12 py-12 md:py-20">
        <div className="rounded-3xl bg-white/5 border border-white/10 p-8 md:p-10">
          <p className="text-white/70 mb-2 text-sm uppercase tracking-widest">
            Also offered in {city.name}
          </p>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {otherKindLabel} in {city.name}
          </h2>
          <p className="text-white/80 mb-6 max-w-2xl">
            A new website and ongoing SEO work best together: the site turns visitors into leads, and SEO
            brings more of the right visitors to it.
          </p>
          <Link
            href={`/${otherKind}/${city.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-black hover:bg-white/90 transition-colors"
          >
            {otherKindLabel} in {city.name}
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 lg:px-12 py-12 md:py-24">
        <div className="rounded-3xl bg-white text-black p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to grow your {city.name} business?
          </h2>
          <p className="text-neutral-600 text-lg mb-8 max-w-xl mx-auto">
            Tell us about your project and we&apos;ll get back to you within one business day.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-black px-8 py-4 text-white font-medium hover:bg-neutral-800 transition-colors"
          >
            Start the Conversation
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </article>
  );
}

export function getLocalCopy(kind: LocalServiceKind, city: City) {
  return COPY[kind](city);
}
