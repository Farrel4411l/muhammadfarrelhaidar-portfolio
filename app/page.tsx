import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutFAQ from "@/components/AboutFAQ";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import {
  CERTIFICATIONS,
  FAQ_ITEMS,
  FEATURED_PROJECTS,
  PERSON,
  SITE_URL,
} from "@/lib/portfolio-data";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PERSON.name,
        alternateName: [PERSON.handle, PERSON.shortName, "Muhammad Farrel"],
        url: SITE_URL,
        image: {
          "@type": "ImageObject",
          url: PERSON.heroImage,
          width: 1200,
          height: 675,
          caption: `${PERSON.name} — ${PERSON.role}`,
        },
        email: `mailto:${PERSON.email}`,
        jobTitle: PERSON.role,
        description: PERSON.tagline,
        address: {
          "@type": "PostalAddress",
          addressLocality: PERSON.location.city,
          addressCountry: PERSON.location.countryCode,
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: PERSON.education.institution,
          alternateName: PERSON.education.institutionAlt,
        },
        affiliation: [
          {
            "@type": "CollegeOrUniversity",
            name: PERSON.education.institution,
          },
          {
            "@type": "Organization",
            name: "Informatics Community (IC)",
          },
        ],
        worksFor: {
          "@type": "Organization",
          name: "PT Teknotama Prakarsa Mulia",
          url: "https://teknotama.com/",
        },
        hasCredential: CERTIFICATIONS.map((cert) => ({
          "@type": "EducationalOccupationalCredential",
          name: cert.title,
          recognizedBy: {
            "@type": "Organization",
            name: cert.issuer,
          },
        })),
        knowsAbout: [
          "Artificial Intelligence",
          "Machine Learning",
          "Large Language Models",
          "QLoRA Fine-Tuning",
          "Retrieval-Augmented Generation",
          "Natural Language Processing",
          "IndoBERT",
          "Computer Vision",
          "Data Analytics",
          "Python",
          "FastAPI",
          "Next.js",
          "TypeScript",
          "Technical SEO",
        ],
        sameAs: PERSON.sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: PERSON.name,
        alternateName: [
          `${PERSON.name} Portfolio`,
          `${PERSON.name} — ${PERSON.role}`,
          PERSON.handle,
        ],
        description: PERSON.tagline,
        inLanguage: ["en", "id"],
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: `${PERSON.name} — ${PERSON.role}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: PERSON.heroImage,
        },
        hasPart: FEATURED_PROJECTS.map((project) => ({
          "@type": "SoftwareSourceCode",
          name: project.title,
          description: project.summary,
          url: `${SITE_URL}/projects/${project.slug}`,
          codeRepository: project.githubUrl,
          programmingLanguage: project.programmingLanguage,
          author: { "@id": `${SITE_URL}/#person` },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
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
      <main className="min-h-screen bg-[#030303] text-white selection:bg-blue-500/30 font-sans">
        <Hero />
        <AboutFAQ />
        <Experience />
        <Skills />
        <Portfolio />
        <Contact />

        <footer className="text-center py-10 px-4 text-gray-500 text-sm border-t border-white/5">
          <p>
            © {new Date().getFullYear()} {PERSON.name}. All rights reserved.
          </p>
          <p className="mt-2 text-gray-600 flex flex-wrap items-center justify-center gap-2">
            <span>Jakarta, Indonesia</span>
            <span>•</span>
            <a
              href={PERSON.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300 transition-colors"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a
              href={PERSON.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300 transition-colors"
            >
              github.com/{PERSON.handle}
            </a>
          </p>
        </footer>
      </main>
    </>
  );
}
