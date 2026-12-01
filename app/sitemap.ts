import { MetadataRoute } from "next";
import { projects, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/work`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...projects
      .filter((p) => p.caseStudy)
      .map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: `${site.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
