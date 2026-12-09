// Service areas near our Philadelphia base. Each area carries its own hand-written copy so the
// local pages are genuinely different, not one template with the place name swapped.
export type City = {
  slug: string;
  name: string;
  state: string;
  stateAbbr: string;
  /** Towns and neighborhoods we serve in this area, shown on the page. */
  places: string[];
  webIntro: string;
  seoIntro: string;
  /** A section about doing business in this area specifically. */
  local: {heading: string; body: string};
  /** One question that only makes sense for this area. */
  localFaq: {q: string; a: string};
  /** A real project from this area, if we have one. */
  caseStudy?: {title: string; href: string; summary: string};
};

export const cities: City[] = [
  {
    slug: "philadelphia",
    name: "Philadelphia",
    state: "Pennsylvania",
    stateAbbr: "PA",
    places: ["Northeast Philly", "Center City", "Fishtown", "Northern Liberties", "South Philly", "Manayunk", "University City", "Port Richmond"],
    webIntro:
      "Lulu Web Studio is a Philadelphia web design studio. We design and build custom websites for Philly businesses, from neighborhood service companies and medical practices to nonprofits and growing local brands, and we meet clients in person when it helps.",
    seoIntro:
      "Lulu Web Studio is based in Philadelphia, and local SEO is how most Philly businesses we talk to win customers: showing up in the map pack and the first organic results when someone nearby searches for what they do.",
    local: {
      heading: "A local studio for Philadelphia businesses",
      body: "Philadelphia is a city of neighborhoods, and people search that way: \"plumber in Fishtown,\" \"dentist near Northeast Philly.\" We build sites and Google Business Profiles around the neighborhoods you actually serve, so you show up for the searches your customers make, not just for \"Philadelphia.\"",
    },
    localFaq: {
      q: "Can we meet in person?",
      a: "Yes. We're based in Philadelphia, so in-person kickoff meetings are easy to arrange anywhere in the city. Most of the work after that happens over calls and email.",
    },
    caseStudy: {
      title: "NAZ Group of PA",
      href: "/projects/naz-group",
      summary: "A website, service flyer, and letterhead for a Philadelphia disability services provider.",
    },
  },
  {
    slug: "bucks-county",
    name: "Bucks County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    places: ["Bensalem", "Levittown", "Langhorne", "Newtown", "Yardley", "Warminster", "Doylestown", "New Hope", "Quakertown"],
    webIntro:
      "We build custom websites for Bucks County businesses, from contractors and home service companies in Lower Bucks to restaurants, shops, and professional practices in Newtown, Doylestown, and New Hope. Our studio is just over the county line in Northeast Philadelphia.",
    seoIntro:
      "Bucks County customers search town by town. We run local SEO that gets Bucks County businesses found in Bensalem, Levittown, Newtown, Doylestown, and the rest of the towns you serve, both in the map pack and in organic results.",
    local: {
      heading: "Built for how Bucks County customers search",
      body: "Bucks County stretches from the suburbs along the Philadelphia border up to small towns in Upper Bucks, and a business in Bensalem competes in a very different search market than one in New Hope. We plan your service-area pages and Google Business Profile around the specific towns you want work from, instead of one generic \"Bucks County\" page.",
    },
    localFaq: {
      q: "Do you only work with businesses near Philadelphia?",
      a: "No, but Bucks County is right next door to our Northeast Philadelphia studio, so it's one of the areas we know best and can easily meet in person.",
    },
  },
  {
    slug: "montgomery-county",
    name: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    places: ["Abington", "Jenkintown", "Cheltenham", "Huntingdon Valley", "Willow Grove", "Lansdale", "Ambler", "Blue Bell", "Norristown", "King of Prussia"],
    webIntro:
      "We design and build custom websites for Montgomery County businesses, from medical and professional practices in Abington, Jenkintown, and Blue Bell to retailers and service companies in Willow Grove, Lansdale, and King of Prussia. Our Philadelphia studio borders the county.",
    seoIntro:
      "Montco is a competitive search market with a lot of established practices and firms. We run local SEO that helps Montgomery County businesses earn their place in the map pack and organic results for the towns and services that matter to them.",
    local: {
      heading: "For Montco's practices, firms, and local shops",
      body: "Many Montgomery County businesses are professional practices that live or die on trust: medical offices, law and accounting firms, and specialists. For them, the website has to make credentials, services, and the next step obvious on a phone. We build for that first, then make sure each office location has its own strong local presence.",
    },
    localFaq: {
      q: "We have more than one office in Montgomery County. Can you help?",
      a: "Yes. Each location should have its own page and its own Google Business Profile with consistent details. We set that structure up so every office can rank for the towns around it.",
    },
  },
];

export const getAllCities = () => cities;
export const getCityBySlug = (slug: string) => cities.find((c) => c.slug === slug);
