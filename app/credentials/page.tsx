import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { PERSON, SITE_URL } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "HAKI Copyright #001610399, Experience & Certifications",
  description: `Official Republic of Indonesia Computer Program Copyright (HAKI No. 001610399 for WEB IC), organizational & industry engineering experience, and verified Dicoding, IBM Granite, & Wadhwani credentials of ${PERSON.name}.`,
  alternates: {
    canonical: "/credentials",
  },
  openGraph: {
    title: `Registered HAKI, Experience & Certifications — ${PERSON.name}`,
    description: `Republic of Indonesia HAKI Copyright #001610399 (WEB IC), Informatics Community & PT Teknotama Prakarsa Mulia track record, and verified AI/Data engineering certifications.`,
    url: `${SITE_URL}/credentials`,
  },
};

export default function CredentialsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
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
        name: "HAKI & Credentials",
        item: `${SITE_URL}/credentials`,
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
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
