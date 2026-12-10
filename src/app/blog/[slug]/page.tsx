import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/JsonLd";
import { getAllPosts, getPost } from "@/lib/posts";
import { SITE_URL, person, personId, websiteId } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    authors: [{ name: person.name, url: SITE_URL }],
    keywords: post.tags,
    openGraph: {
      type: "article",
      url: `${SITE_URL}/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [SITE_URL],
      tags: post.tags,
      images: [{ url: person.image, alt: person.name }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [person.image] },
  };
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      mainEntityOfPage: url,
      url,
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      author: { "@id": personId },
      publisher: { "@id": personId },
      isPartOf: { "@id": websiteId },
      image: `${SITE_URL}${person.image}`,
      keywords: post.tags.join(", "),
      inLanguage: "en",
      ...(post.tldr ? { abstract: post.tldr } : {}),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  if (post.faq.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: post.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />
      <Header />
      <main className="max-w-3xl mx-auto px-6 pt-36 pb-24 w-full">
        <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-8">
          <Link href="/" className="hover:text-white">Home</Link> / <Link href="/blog" className="hover:text-white">Blog</Link>
        </nav>

        <article>
          <header className="mb-10">
            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight mb-6">{post.title}</h1>
            <p className="text-sm text-gray-400">
              By{" "}
              <Link href="/" rel="author" className="text-white hover:text-purple-300">
                {person.name}
              </Link>
              , {person.jobTitle} at {person.employer.name} · Published <time dateTime={post.date}>{fmt(post.date)}</time>
              {post.updated && (
                <>
                  {" "}· Updated <time dateTime={post.updated}>{fmt(post.updated)}</time>
                </>
              )}{" "}
              · {post.readingMinutes} min read
            </p>
          </header>

          {post.tldr && (
            <aside className="mb-10 rounded-2xl border border-purple-500/30 bg-purple-500/10 p-6">
              <p className="text-xs font-bold tracking-[0.3em] uppercase text-purple-300 mb-2">Short answer</p>
              <p className="text-white leading-relaxed">{post.tldr}</p>
            </aside>
          )}

          {post.headings.length > 2 && (
            <nav aria-label="Table of contents" className="mb-10 rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-3">In this article</p>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                {post.headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-gray-300 hover:text-purple-300">{h.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div
            className="prose prose-invert prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-purple-400 prose-table:text-sm"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          {post.faq.length > 0 && (
            <section className="mt-16" aria-labelledby="faq">
              <h2 id="faq" className="text-2xl md:text-3xl font-black text-white tracking-tight mb-6">
                Frequently asked questions
              </h2>
              <div className="space-y-6">
                {post.faq.map((f) => (
                  <div key={f.q}>
                    <h3 className="text-lg font-bold text-white mb-2">{f.q}</h3>
                    <p className="text-gray-300 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <footer className="mt-16 flex gap-5 items-center rounded-2xl border border-white/10 bg-white/5 p-6">
            <Image src={person.image} alt={person.name} width={72} height={72} className="rounded-full object-cover w-[72px] h-[72px]" />
            <div>
              <p className="text-white font-bold">{person.name}</p>
              <p className="text-sm text-gray-400 mb-2">{person.shortBio}</p>
              <a href={person.sameAs[0]} className="text-sm text-purple-400 hover:text-purple-300" rel="me">
                Connect on LinkedIn →
              </a>
            </div>
          </footer>
        </article>
      </main>
      <Footer />
    </>
  );
}
