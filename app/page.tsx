import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HomeAiStudioSection from "@/components/HomeAiStudioSection";
import Portfolio from "@/components/Portfolio";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import AboutFAQ from "@/components/AboutFAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import {
  CERTIFICATIONS,
  FAQ_ITEMS,
  FEATURED_PROJECTS,
  HAKI_RECORDS,
  PERSON,
  SITE_URL,
} from "@/lib/portfolio-data";

export default function Home() {
  const haki = HAKI_RECORDS[0];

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
        description: PERSON.tagline.en,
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
            url: "https://informaticscommunity.com/",
          },
          {
            "@type": "Organization",
            name: "PT Teknotama Prakarsa Mulia",
            url: "https://teknotama.com/",
          },
        ],
        hasCredential: [
          ...(haki
            ? [
                {
                  "@type": "EducationalOccupationalCredential",
                  name: `${haki.type.en} No. ${haki.registrationNumber} — ${haki.title}`,
                  credentialCategory: "Intellectual Property Copyright (HAKI)",
                  recognizedBy: {
                    "@type": "GovernmentOrganization",
                    name: haki.issuer.en,
                  },
                },
              ]
            : []),
          ...CERTIFICATIONS.map((cert) => ({
            "@type": "EducationalOccupationalCredential",
            name: cert.title,
            ...(cert.credentialId ? { identifier: cert.credentialId } : {}),
            ...(cert.verifyUrl ? { url: cert.verifyUrl } : {}),
            recognizedBy: {
              "@type": "Organization",
              name: cert.issuer,
            },
          })),
        ],
        knowsAbout: [
          "Artificial Intelligence",
          "Machine Learning",
          "Large Language Models",
          "Retrieval-Augmented Generation (ACV-RAG)",
          "QLoRA 4-Bit Fine-Tuning",
          "Natural Language Processing (IndoBERT)",
          "Computer Vision (YOLOv8 & Florence-2)",
          "WebGPU In-Browser LLM Inference",
          "Python & FastAPI",
          "Next.js & TypeScript",
          "Java Enterprise CRM & Google Gemini API",
          "Supabase PostgreSQL & ETL Pipelines",
          "Technical SEO & Schema.org Architecture",
        ],
        sameAs: [...PERSON.sameAs],
      },
      ...(haki
        ? [
            {
              "@type": "CreativeWork",
              "@id": `${SITE_URL}/#haki-${haki.registrationNumber}`,
              name: haki.title,
              identifier: haki.registrationNumber,
              description: haki.summary.en,
              url: haki.liveUrl,
              creator: { "@id": `${SITE_URL}/#person` },
              publisher: {
                "@type": "GovernmentOrganization",
                name: haki.issuer.en,
              },
            },
          ]
        : []),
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
        description: PERSON.tagline.en,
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
          description: project.summary.en,
          url: `${SITE_URL}/projects/${project.slug}`,
          image: `${SITE_URL}${project.image}`,
          dateModified: project.lastModified,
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
          name: item.question.en,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer.en,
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
      <main
        id="main-content"
        className="min-h-screen bg-[#030303] text-white selection:bg-cyan-500/30 font-sans"
      >
        <Hero />
        <HomeAiStudioSection />
        <Portfolio mode="spotlight" />
        <Experience compact />
        <Skills />
        <AboutFAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
