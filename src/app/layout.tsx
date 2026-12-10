import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, person, personJsonLd, site, websiteId } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.title, template: "%s | Sunith Ramachandra" },
  description: site.description,
  authors: [{ name: person.name, url: SITE_URL }],
  creator: person.name,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/rss.xml", title: "Sunith Ramachandra — Blog" }] },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: person.image, alt: person.name }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [person.image] },
  robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={clsx(inter.variable, "font-sans min-h-screen bg-background text-foreground overflow-x-hidden relative")}>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              personJsonLd(),
              {
                "@type": "WebSite",
                "@id": websiteId,
                url: SITE_URL,
                name: site.name,
                description: site.description,
                inLanguage: "en",
                publisher: { "@id": `${SITE_URL}/#person` },
              },
            ],
          }}
        />
        {/* Decorative background gradients */}
        <div className="fixed inset-0 z-[-1] bg-[#050505] overflow-hidden">
          <div className="absolute top-0 -left-1/4 w-[50vw] h-[50vh] bg-violet-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-float-slow" />
          <div className="absolute bottom-0 -right-1/4 w-[50vw] h-[50vh] bg-cyan-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-float-slower" />
        </div>

        {children}
      </body>
    </html>
  );
}
