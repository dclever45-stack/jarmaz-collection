import type { MetadataRoute } from "next";
import { getSlugs } from "@/db/queries";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://jarmazcollection.com";
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "daily", priority: 1 },
    { url: `${base}/shop`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/shop?category=abaya`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/shop?category=jalamia`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/shop?category=prayer-mat`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/checkout`, changeFrequency: "monthly", priority: 0.4 },
  ];

  const slugs = await getSlugs();
  return [
    ...staticRoutes,
    ...slugs.map((slug) => ({
      url: `${base}/shop/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
