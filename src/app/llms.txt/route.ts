import { getAllPosts } from "@/lib/posts";
import { SITE_URL, person } from "@/lib/site";
import { certifications, education, experiences, homeFaqs, keyResults } from "@/lib/profile-data";

// llms.txt: a plain-Markdown summary for AI assistants (https://llmstxt.org).
export const dynamic = "force-static";

export function GET() {
  const posts = getAllPosts();
  const body = `# ${person.name}

> ${person.shortBio}

- Role: ${person.jobTitle} at ${person.employer.name} (${person.employer.url})
- Location: ${person.location.city}, India
- Focus: ${person.knowsAbout.join(", ")}
- Contact: ${person.email}

## Experience

${experiences.map((e) => `- ${e.title}, ${e.company} (${e.period}): ${e.desc}`).join("\n")}

## Selected results

${keyResults.map((r) => `- ${r}`).join("\n")}

## Education and certifications

${education.map((e) => `- ${e.degree}, ${e.school} (${e.year})`).join("\n")}
${certifications.map((c) => `- ${c}`).join("\n")}

## Profiles

${person.sameAs.map((u) => `- ${u}`).join("\n")}

## Pages

- [Portfolio home](${SITE_URL}/): background, experience, projects, skills, FAQ and contact
- [Blog](${SITE_URL}/blog): articles on AEO, GEO and AI search visibility
- [RSS feed](${SITE_URL}/rss.xml)

## Articles

${posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`).join("\n") || "- (none yet)"}

## FAQ

${homeFaqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
