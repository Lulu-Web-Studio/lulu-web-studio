import type {Metadata} from "next";
import ServicesHero from "./components/ServicesHero";
import ServicesGrid from "./components/ServicesGrid";

const title = "Web Design, SEO & App Development Services";
const description =
  "Custom website design, SEO, Google and Meta ads management, mobile app design, logo design, and custom scripting from Lulu Web Studio, a Philadelphia web design studio.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {canonical: "/services"},
  openGraph: {
    type: "website",
    url: "/services",
    title,
    description,
    images: [{url: "/images/services/new-hero-service.jpg", width: 1200, height: 630, alt: "Lulu Web Studio services"}],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/services/new-hero-service.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <ServicesHero />
      <ServicesGrid />
    </div>
  );
}
