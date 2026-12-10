import { homeFaqs } from "@/lib/profile-data";

// Server-rendered FAQ: every question and answer is in the HTML, so search
// engines and AI crawlers can read and quote it. Matching FAQPage JSON-LD
// is rendered on the homepage from the same data.
export const Faq = () => {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative py-24 bg-[#06080f]">
      <div className="max-w-4xl mx-auto px-6">
        <p className="text-xs text-gray-500 tracking-[0.4em] uppercase mb-3 text-center">FAQ</p>
        <h2 id="faq-heading" className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tight text-center mb-12">
          Frequently asked questions about <span className="text-purple-500">Sunith Ramachandra</span>
        </h2>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {homeFaqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base md:text-lg font-bold text-white group-open:text-purple-300">{f.q}</h3>
                <span aria-hidden className="mt-1 text-purple-400 transition-transform duration-300 group-open:rotate-45 text-xl leading-none">
                  +
                </span>
              </summary>
              <p className="mt-3 text-gray-300 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
