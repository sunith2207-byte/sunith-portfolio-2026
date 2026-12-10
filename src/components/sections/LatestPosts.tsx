import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

// Server component: links from the homepage to the newest posts so
// crawlers discover them and the homepage passes authority to them.
export const LatestPosts = () => {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="relative py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10 gap-4 flex-wrap">
          <div>
            <h2 className="text-xs text-gray-500 tracking-[0.4em] uppercase mb-3">What does Sunith write about?</h2>
            <p className="text-4xl md:text-5xl font-black text-white leading-none tracking-tight">
              Notes on <span className="text-purple-500">AEO</span>{" "}&amp; AI search
            </p>
          </div>
          <Link href="/blog" className="text-sm text-purple-400 hover:text-purple-300 tracking-widest uppercase">
            All posts →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-purple-500/50 transition-colors"
            >
              <p className="text-xs text-gray-500 mb-3">
                {new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} ·{" "}
                {p.readingMinutes} min read
              </p>
              <h3 className="text-lg font-bold text-white leading-snug mb-2 group-hover:text-purple-300">{p.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{p.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
