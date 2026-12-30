import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { FEATURED_PROJECTS, PERSON, SITE_URL } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "AI, Machine Learning & Software Engineering Projects",
  description: `Explore all 20 documented AI, LLM, RAG, NLP, Computer Vision, and Enterprise Full-Stack projects engineered by ${PERSON.name} (${PERSON.handle}), including Trainable ACV-RAG (NusantaraClaim-16K), Qwen2.5 QLoRA, Teknotama B2B CRM v2.1, and IC-ERP.`,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `Projects & Research Archive — ${PERSON.name}`,
    description: `12 deep-dive case studies + 8 additional open-source repositories across Trainable RAG, 4-bit QLoRA LLMs, IndoBERT NLP, Computer Vision, and Full-Stack Enterprise systems.`,
    url: `${SITE_URL}/projects`,
  },
};

export default function ProjectsArchivePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects#collection`,
        url: `${SITE_URL}/projects`,
        name: `Engineering & Research Projects — ${PERSON.name}`,
        description: `Complete catalog of AI, Machine Learning, and Full-Stack Software systems built by ${PERSON.name}.`,
        author: { "@id": `${SITE_URL}/#person` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: FEATURED_PROJECTS.length,
          itemListElement: FEATURED_PROJECTS.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${SITE_URL}/projects/${project.slug}`,
            name: project.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: PERSON.name,
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/projects`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main
        id="main-content"
        className="min-h-screen bg-[#030303] text-white pt-20 selection:bg-cyan-500/30 font-sans"
      >
        <Portfolio mode="full" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
