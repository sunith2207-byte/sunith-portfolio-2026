import { certifications } from "@/lib/profile-data";

// Single source of truth for who Sunith is. Used by metadata, JSON-LD,
// llms.txt, the blog author box and the RSS feed — update here and it
// changes everywhere, so AI engines see one consistent entity.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://sunith-portfolio-2026.vercel.app"
).replace(/\/$/, "");

export const person = {
  name: "Sunith Ramachandra",
  jobTitle: "Senior AEO Lead",
  employer: { name: "Zensciences", url: "https://www.zensciences.com" },
  location: { city: "Bengaluru", region: "Karnataka", country: "IN" },
  email: "sunith2207@gmail.com",
  image: "/sunith.jpg",
  shortBio:
    "Senior AEO Lead at Zensciences in Bengaluru. 7+ years in SEO, now focused on Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO): getting B2B, B2C and D2C brands cited in Google AI Overviews, ChatGPT and Perplexity.",
  sameAs: [
    "https://www.linkedin.com/in/sunith-ramachandra/",
    "https://www.instagram.com/sunith_2207/",
    "https://github.com/sunith2207-byte",
  ],
  knowsAbout: [
    "Answer Engine Optimization",
    "Generative Engine Optimization",
    "Search Engine Optimization",
    "Technical SEO",
    "Google AI Overviews",
    "AI search visibility",
    "Structured data",
    "SEO automation",
    "Python",
    "Claude Code",
    "Google Analytics 4",
  ],
  alumniOf: ["New Horizon Degree College", "Web Marketing Academy", "GrowthSchool"],
};

export const site = {
  name: "Sunith Ramachandra",
  title: "Sunith Ramachandra | Senior AEO Lead & SEO Strategist, Bengaluru",
  description:
    "Sunith Ramachandra is a Senior AEO Lead at Zensciences, Bengaluru, helping brands get found and cited in Google AI Overviews, ChatGPT and Perplexity through technical SEO, AI-ready content and automation.",
};

export const personId = `${SITE_URL}/#person`;
export const websiteId = `${SITE_URL}/#website`;

export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": personId,
    name: person.name,
    url: SITE_URL,
    image: `${SITE_URL}${person.image}`,
    jobTitle: person.jobTitle,
    description: person.shortBio,
    email: `mailto:${person.email}`,
    worksFor: { "@type": "Organization", name: person.employer.name, url: person.employer.url },
    hasOccupation: {
      "@type": "Occupation",
      name: person.jobTitle,
      occupationLocation: { "@type": "City", name: person.location.city },
      skills: person.knowsAbout.join(", "),
    },
    hasCredential: certifications.map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
    address: {
      "@type": "PostalAddress",
      addressLocality: person.location.city,
      addressRegion: person.location.region,
      addressCountry: person.location.country,
    },
    knowsAbout: person.knowsAbout,
    alumniOf: person.alumniOf.map((name) => ({ "@type": "EducationalOrganization", name })),
    sameAs: person.sameAs,
  };
}
