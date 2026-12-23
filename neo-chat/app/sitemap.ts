import type { MetadataRoute } from "next";
import { SEO_PAGES } from "@/lib/seo-pages";
import { ARTICLES } from "@/lib/articles";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dark-synapse.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  // Fixed dates: change them only when a page really changes (a new date on every request makes lastmod meaningless).
  const site = new Date("2026-12-23");
  return [
    { url: `${SITE_URL}/`, lastModified: site, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: site, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/guides`, lastModified: site, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/privacy`, lastModified: site, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: site, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/disclaimer`, lastModified: site, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/contact`, lastModified: site, changeFrequency: "yearly", priority: 0.4 },
    ...ARTICLES.map((a) => ({ url: `${SITE_URL}/guides/${a.slug}`, lastModified: new Date(a.updated), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...SEO_PAGES.map((p) => ({ url: `${SITE_URL}/ai/${p.slug}`, lastModified: site, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
