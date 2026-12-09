import type {MetadataRoute} from "next";
import {getAllServices} from "@/data/services";
import {getProjectsWithCaseStudies} from "@/data/projects";
import {getAllCities} from "@/data/cities";
import {getAllPosts} from "@/lib/blog";

const SITE_URL = "https://www.luluwebstudio.com";

function getBlogPostRoutes(): MetadataRoute.Sitemap {
  return getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
}

// Only blog posts carry lastModified: other pages have no real edit date, and a build-time date
// would claim every page changes on every deploy.
export default function sitemap(): MetadataRoute.Sitemap {

  const staticRoutes: MetadataRoute.Sitemap = [
    {url: SITE_URL, changeFrequency: "weekly", priority: 1},
    {url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8},
    {url: `${SITE_URL}/services`, changeFrequency: "monthly", priority: 0.9},
    {url: `${SITE_URL}/pricing`, changeFrequency: "monthly", priority: 0.8},
    {url: `${SITE_URL}/projects`, changeFrequency: "monthly", priority: 0.8},
    {url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.7},
    {url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.6},
    {url: `${SITE_URL}/schedule-a-call`, changeFrequency: "yearly", priority: 0.6},
    {url: `${SITE_URL}/privacy-policy`, changeFrequency: "yearly", priority: 0.3},
    {url: `${SITE_URL}/terms-of-service`, changeFrequency: "yearly", priority: 0.3},
  ];

  const serviceRoutes: MetadataRoute.Sitemap = getAllServices().map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const caseStudyRoutes: MetadataRoute.Sitemap = getProjectsWithCaseStudies().map(
    (project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
        changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const cities = getAllCities();
  const localRoutes: MetadataRoute.Sitemap = cities.flatMap((city) => [
    {
      url: `${SITE_URL}/custom-website-development/${city.slug}`,
        changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/seo/${city.slug}`,
        changeFrequency: "monthly",
      priority: 0.7,
    },
  ]);

  const blogPostRoutes = getBlogPostRoutes();

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...caseStudyRoutes,
    ...localRoutes,
    ...blogPostRoutes,
  ];
}
