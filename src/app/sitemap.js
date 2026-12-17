import { projects } from "@/data/projects";
import { siteConfig } from "@/lib/metadata";

export default function sitemap() {
  const now = new Date();
  return [
    { url: siteConfig.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    ...projects.map((p) => ({ url: `${siteConfig.url}/projects/${p.id}`, lastModified: now, changeFrequency: "monthly", priority: p.featured ? 0.8 : 0.6 })),
  ];
}
