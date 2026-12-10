import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { LatestPosts } from "@/components/sections/LatestPosts";
import { Faq } from "@/components/sections/Faq";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, personId, site, websiteId } from "@/lib/site";
import { homeFaqs } from "@/lib/profile-data";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfilePage",
              "@id": `${SITE_URL}/#profilepage`,
              url: SITE_URL,
              name: site.title,
              description: site.description,
              isPartOf: { "@id": websiteId },
              mainEntity: { "@id": personId },
              dateModified: new Date().toISOString(),
            },
            {
              "@type": "FAQPage",
              "@id": `${SITE_URL}/#faq`,
              url: `${SITE_URL}/#faq`,
              isPartOf: { "@id": `${SITE_URL}/#profilepage` },
              about: { "@id": personId },
              mainEntity: homeFaqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />
      <Header />
      <main className="flex flex-col flex-1">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <LatestPosts />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
