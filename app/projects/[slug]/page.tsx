import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Navbar from "@/components/Navbar";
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
    description: `${project.summary} Built by ${PERSON.name}.`,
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
      description: project.summary,
      url: `${SITE_URL}/projects/${project.slug}`,
      authors: [PERSON.name],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${PERSON.name}`,
      description: project.summary,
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
        description: project.summary,
        url: `${SITE_URL}/projects/${project.slug}`,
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
            item: `${SITE_URL}/#portfolio`,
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
      <main className="min-h-screen bg-[#030303] text-white pt-32 pb-24 px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {PERSON.name} Portfolio</span>
          </Link>

          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {project.category}
              </span>
              {project.featuredBadge && (
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-gray-200 border border-white/10">
                  {project.featuredBadge}
                </span>
              )}
              <span className="text-xs font-mono text-gray-500">
                {project.programmingLanguage} • {project.year}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5">
              {project.title}
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              {project.summary}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-colors"
              >
                <FaGithub className="w-4 h-4" />
                <span>View Source on GitHub</span>
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white font-semibold text-sm border border-white/15 hover:bg-white/20 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Live Deployment</span>
                </a>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 my-12">
            {/* Key Metrics */}
            <section className="p-7 rounded-3xl bg-white/[0.02] border border-white/10">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>Verified Benchmarks &amp; Impact</span>
              </h2>
              <ul className="space-y-3 text-sm text-gray-300 leading-relaxed">
                {project.metrics.map((metric) => (
                  <li key={metric} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Tech Stack */}
            <section className="p-7 rounded-3xl bg-white/[0.02] border border-white/10">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-blue-400" />
                <span>Core Stack &amp; Author</span>
              </h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/5 text-gray-200 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Engineered by{" "}
                <Link href="/" className="text-white hover:underline font-medium">
                  {PERSON.name}
                </Link>{" "}
                ({PERSON.education.institution}).
              </p>
            </section>
          </div>

          {/* Architecture Highlights */}
          <section className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 mb-12">
            <h2 className="text-xl font-bold text-white mb-5">
              Architecture &amp; Engineering Highlights
            </h2>
            <ul className="space-y-4 text-gray-300 leading-relaxed">
              {project.architectureDetails.map((detail) => (
                <li key={detail} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Next / Previous Navigation */}
          <nav
            aria-label="Project Navigation"
            className="grid sm:grid-cols-2 gap-4 pt-8 border-t border-white/10"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.05] transition-colors flex flex-col gap-1"
              >
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Previous Project
                </span>
                <span className="text-sm font-semibold text-white">
                  {prevProject.shortTitle}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.05] transition-colors flex flex-col items-end text-right gap-1"
              >
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  Next Project
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="text-sm font-semibold text-white">
                  {nextProject.shortTitle}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </main>
    </>
  );
}
