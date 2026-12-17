import { personal } from "@/data/personal";
import { education } from "@/data/education";
import { skillGroups } from "@/data/skills";
import { siteConfig, absoluteUrl } from "@/lib/metadata";

const sameAs = Object.values(personal.social).filter(Boolean);
const personId = `${siteConfig.url}/#person`;

export function personSchema() {
  return {
    "@type": "Person",
    "@id": personId,
    name: personal.name,
    jobTitle: personal.jobTitle,
    description: personal.description,
    url: siteConfig.url,
    address: { "@type": "PostalAddress", addressLocality: "Tehran", addressCountry: "IR" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education[0].institution },
    knowsAbout: skillGroups.flatMap((g) => g.items),
    ...(personal.email && { email: personal.email }),
    ...(personal.profileImage && { image: absoluteUrl(personal.profileImage) }),
    ...(sameAs.length && { sameAs }),
  };
}

export function homeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema(),
      { "@type": "WebSite", "@id": `${siteConfig.url}/#website`, url: siteConfig.url, name: siteConfig.name, description: siteConfig.description, inLanguage: "en", publisher: { "@id": personId } },
      { "@type": "ProfilePage", "@id": `${siteConfig.url}/#profile`, url: siteConfig.url, name: siteConfig.title, mainEntity: { "@id": personId }, isPartOf: { "@id": `${siteConfig.url}/#website` } },
    ],
  };
}

export function projectSchema(project) {
  const url = absoluteUrl(`/projects/${project.id}`);
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": url,
    name: project.title,
    description: project.description,
    url,
    keywords: project.technologies.join(", "),
    creator: { "@id": personId },
    ...(project.image && { image: absoluteUrl(project.image) }),
    ...(project.liveUrl && { sameAs: [project.liveUrl] }),
  };
}
