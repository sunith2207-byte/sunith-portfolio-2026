import { getAllPosts } from "@/lib/posts";
import { SITE_URL, person } from "@/lib/site";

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

## Profiles

${person.sameAs.map((u) => `- ${u}`).join("\n")}

## Pages

- [Portfolio home](${SITE_URL}/): background, experience, projects, skills and contact
- [Blog](${SITE_URL}/blog): articles on AEO, GEO and AI search visibility
- [RSS feed](${SITE_URL}/rss.xml)

## Articles

${posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`).join("\n") || "- (none yet)"}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
