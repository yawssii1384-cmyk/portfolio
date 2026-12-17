
import { personal } from "@/data/personal";

export const siteConfig = {
  name: personal.name,
  title: `${personal.name} | ${personal.jobTitle}`,
  description: personal.description,
  url: (personal.siteUrl || "http://localhost:3000").replace(/\/$/, ""),
  ogImage: personal.ogImage || "",
};

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}

// Builds per-page metadata with a clean canonical URL.
export function buildMetadata({
                                title,
                                description = siteConfig.description,
                                path = "/",
                                type = "website",
                              }) {
  const images = siteConfig.ogImage
      ? [{ url: absoluteUrl(siteConfig.ogImage) }]
      : undefined;

  const fullTitle = title
      ? `${title} | ${siteConfig.name}`
      : siteConfig.title;

  return {
    title: { absolute: fullTitle },
    description,

    alternates: {
      canonical: absoluteUrl(path),
    },

    openGraph: {
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      siteName: siteConfig.name,
      type,
      locale: "en_US",
      images,
    },

    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      images: images?.map((image) => image.url),
    },
  };
}
