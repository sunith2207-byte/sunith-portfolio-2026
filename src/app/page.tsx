import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { LatestPosts } from "@/components/sections/LatestPosts";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, personId, site, websiteId } from "@/lib/site";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/#profilepage`,
          url: SITE_URL,
          name: site.title,
          description: site.description,
          isPartOf: { "@id": websiteId },
          mainEntity: { "@id": personId },
          dateModified: new Date().toISOString(),
        }}
      />
      <Header />
      <main className="flex flex-col flex-1">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <LatestPosts />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
