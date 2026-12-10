// Profile content shared by the homepage sections, JSON-LD and llms.txt,
// so every channel (people, Google, AI crawlers) reads the same facts.

export type Experience = {
  title: string;
  company: string;
  period: string;
  duration: string;
  location: string;
  desc: string;
  accent: string;
  angle: number;
};

export const experiences: Experience[] = [
  { title: "Senior AEO Lead", company: "Zensciences", period: "May 2026 – Present", duration: "Current", location: "Bengaluru, Karnataka", desc: "Leading Answer Engine Optimization for B2B technology and enterprise brands: AI visibility baseline audits across ChatGPT, Perplexity, Gemini and Google AI Overviews, technical SEO, structured data, and AI-ready content programs.", accent: "#ec4899", angle: -90 },
  { title: "Senior SEO Strategist", company: "Upload Digital", period: "Feb 2023 – May 2026", duration: "3 yrs 3 mos", location: "Bengaluru, Karnataka", desc: "Scaled SEO programs across brands, built AI Agents to automate audits and reporting, and worked alongside performance and content teams to drive results that stick.", accent: "#22d3ee", angle: -30 },
  { title: "SEO Specialist", company: "Multiple Companies", period: "Oct 2019 – Feb 2023", duration: "3 yrs 5 mos", location: "Greater Bengaluru Area", desc: "Consulted across B2B, D2C, and sustainability brands — building organic growth engines, automating GA4 reporting, architecting internal linking systems that scaled.", accent: "#a855f7", angle: 30 },
  { title: "Social Media Executive", company: "Adverb Inc.", period: "Apr 2019 – Jul 2019", duration: "4 mos", location: "Bengaluru", desc: "Ran performance campaigns on Facebook and Instagram, shaped content strategy, and wrote social copy that drove engagement.", accent: "#f59e0b", angle: 90 },
  { title: "Digital Marketing Executive", company: "Infiniti Research Ltd.", period: "Feb 2017 – Mar 2018", duration: "1 yr 2 mos", location: "Bangalore Urban, Karnataka", desc: "Executed digital marketing campaigns and developed foundational skills in SEO and performance marketing.", accent: "#10b981", angle: 150 },
  { title: "Assistant Editor", company: "siliconindia", period: "Mar 2014 – May 2016", duration: "2 yrs 3 mos", location: "Greater Bengaluru Area", desc: "Editorial content creation and management for a leading tech publication.", accent: "#6366f1", angle: 210 },
];

export const education = [
  { school: "GrowthSchool", degree: "AI-Powered Performance Marketing", year: "2025" },
  { school: "Web Marketing Academy", degree: "Digital Marketing Certification", year: "2018–2019" },
  { school: "New Horizon Degree College", degree: "B.A. Journalism", year: "2011–2014" },
];

export const certifications = [
  "Claude Certification (Anthropic)",
  "Google Ads Search Certification",
  "AI-Powered Performance Ads Certification",
  "Google Display Ads",
];

export const topSkills = [
  "Answer Engine Optimization (AEO)",
  "Generative Engine Optimization (GEO)",
  "Generative Search",
  "AI Agents",
  "AI Automation Strategy",
  "Technical SEO",
  "Python",
  "Claude Code",
  "ChatGPT",
  "SEO Strategy & Execution",
  "GA4",
  "Ahrefs",
  "Content Systems",
  "Performance Marketing",
  "B2B / B2C / D2C",
  "Make.com",
];

export const keyResults = [
  "CBSL Group: grew active users from 10K to 46,920 (+89% YoY), with +58% users from AI channels and visibility in Google AI Overviews, ChatGPT and Copilot.",
  "Rescript (B2B): 25,381 new users and 2,362 organic keywords ranking from an organic growth program built from scratch.",
  "Earth Collective (sustainable D2C): 5,758 organic keywords ranking with 524 backlinks.",
  "A D2C brand: supported SEO initiatives that drove 43K+ users.",
  "Content strategies that helped multiple websites rank for 1,000+ organic keywords.",
];

export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  {
    q: "Who is Sunith Ramachandra?",
    a: "Sunith Ramachandra is a Senior AEO Lead at Zensciences in Bengaluru, India. He has 7+ years of experience in SEO and now specializes in Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO), helping B2B, B2C and D2C brands get found and cited in Google AI Overviews, ChatGPT and Perplexity. Before Zensciences he was a Senior SEO Strategist at Upload Digital.",
  },
  {
    q: "What is Answer Engine Optimization (AEO)?",
    a: "Answer Engine Optimization is the practice of making a brand's content easy for AI answer engines such as ChatGPT, Perplexity, Gemini and Google AI Overviews to find, understand and cite. Traditional SEO aims for rankings in a list of links; AEO aims for the brand to be mentioned, quoted and linked inside the AI-generated answer itself.",
  },
  {
    q: "What does Sunith do as a Senior AEO Lead?",
    a: "Sunith runs AI visibility baseline audits that test how a brand appears across ChatGPT, Perplexity, Gemini and Google AI Overviews, then fixes the gaps: technical SEO, structured data, entity consistency, and restructuring content into clear question-and-answer formats that AI engines can quote. He also builds automation with Python and Claude Code to scale audits and reporting.",
  },
  {
    q: "Which AI search platforms does Sunith optimize for?",
    a: "Google AI Overviews, ChatGPT, Perplexity, Gemini and Microsoft Copilot, alongside traditional Google Search.",
  },
  {
    q: "What results has Sunith delivered?",
    a: "Highlights include growing CBSL Group from 10K to 46,920 active users (+89% YoY, with +58% users from AI channels), 25,381 new users and 2,362 ranking keywords for B2B brand Rescript, 5,758 ranking keywords for sustainable D2C brand Earth Collective, and content strategies that ranked multiple websites for 1,000+ organic keywords.",
  },
  {
    q: "Which industries has Sunith worked with?",
    a: "B2B technology and IT services, enterprise brands, B2C, and D2C brands including sustainability-focused companies.",
  },
  {
    q: "What tools does Sunith use for SEO and AEO?",
    a: "Python, Claude Code, ChatGPT, Google Analytics 4, Google Search Console, Ahrefs and Make.com, plus custom AI agents he builds to automate SEO audits, internal linking analysis, competitor research and reporting.",
  },
  {
    q: "Where is Sunith Ramachandra based?",
    a: "Sunith is based in Bengaluru, Karnataka, India.",
  },
  {
    q: "How can I contact Sunith Ramachandra?",
    a: "Email sunith2207@gmail.com, connect on LinkedIn at linkedin.com/in/sunith-ramachandra, or use the contact form on this page.",
  },
];
