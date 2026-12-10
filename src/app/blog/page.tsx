import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/JsonLd";
import { getAllPosts } from "@/lib/posts";
import { SITE_URL, personId, websiteId } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog: AEO, GEO & AI Search Visibility",
  description:
    "Practical notes from Sunith Ramachandra on Answer Engine Optimization, Generative Engine Optimization, and getting brands cited in Google AI Overviews, ChatGPT and Perplexity.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${SITE_URL}/blog#blog`,
          url: `${SITE_URL}/blog`,
          name: "Sunith Ramachandra — Blog",
          isPartOf: { "@id": websiteId },
          author: { "@id": personId },
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${SITE_URL}/blog/${p.slug}`,
            datePublished: p.date,
          })),
        }}
      />
      <Header />
      <main className="max-w-4xl mx-auto px-6 pt-36 pb-24 w-full">
        <p className="text-xs text-purple-400 tracking-[0.4em] uppercase mb-4">Blog</p>
        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-none mb-6">
          AEO, GEO &amp; AI search, in practice
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mb-16">
          What I learn running AI visibility audits and answer-engine programs for B2B brands: methods, checklists and
          results.
        </p>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block py-8">
                <p className="text-xs text-gray-500 mb-2">
                  <time dateTime={p.date}>
                    {new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                  </time>{" "}
                  · {p.readingMinutes} min read
                </p>
                <h2 className="text-2xl font-bold text-white group-hover:text-purple-300 mb-2">{p.title}</h2>
                <p className="text-gray-400">{p.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
