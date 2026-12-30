import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProjectDetailContent from "@/components/ProjectDetailContent";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import {
  FEATURED_PROJECTS,
  getProjectBySlug,
  PERSON,
  SITE_URL,
} from "@/lib/portfolio-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: `${project.summary.en} Engineered by ${PERSON.name}.`,
    keywords: [
      PERSON.name,
      project.title,
      project.shortTitle,
      project.category,
      ...project.tags,
    ],
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${project.title} — ${PERSON.name}`,
      description: project.summary.en,
      url: `${SITE_URL}/projects/${project.slug}`,
      authors: [PERSON.name],
      modifiedTime: project.lastModified,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${PERSON.name}`,
      description: project.summary.en,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const projectIndex = FEATURED_PROJECTS.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = FEATURED_PROJECTS[projectIndex];
  const prevProject =
    projectIndex > 0 ? FEATURED_PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < FEATURED_PROJECTS.length - 1
      ? FEATURED_PROJECTS[projectIndex + 1]
      : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: project.title,
        description: project.summary.en,
        url: `${SITE_URL}/projects/${project.slug}`,
        image: `${SITE_URL}${project.image}`,
        dateModified: project.lastModified,
        codeRepository: project.githubUrl,
        programmingLanguage: project.programmingLanguage,
        keywords: project.tags.join(", "),
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: PERSON.name,
          url: SITE_URL,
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
          {
            "@type": "ListItem",
            position: 3,
            name: project.shortTitle,
            item: `${SITE_URL}/projects/${project.slug}`,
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
        className="min-h-screen bg-[#030303] text-white pt-32 pb-16 px-4 selection:bg-cyan-500/30 font-sans"
      >
        <ProjectDetailContent
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />
        <div className="mt-16">
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
