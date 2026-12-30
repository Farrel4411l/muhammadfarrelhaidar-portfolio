"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PERSON, type FeaturedProject } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n-context";

interface Props {
  project: FeaturedProject;
  prevProject: FeaturedProject | null;
  nextProject: FeaturedProject | null;
}

export default function ProjectDetailContent({
  project,
  prevProject,
  nextProject,
}: Props) {
  const { t } = useLanguage();
  const aiAskUrl = `/ai-lab?q=${encodeURIComponent(
    t(
      `Explain the architecture and benchmarks of ${project.title}`,
      `Jelaskan arsitektur dan hasil metrik dari proyek ${project.title}`
    )
  )}`;

  return (
    <div className="max-w-5xl mx-auto">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>
          {t(
            `Back to All ${PERSON.name} Projects`,
            `Kembali ke Katalog Proyek ${PERSON.name}`
          )}
        </span>
      </Link>

      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            {project.category}
          </span>
          {project.featuredBadge && (
            <span className="px-3.5 py-1 rounded-full text-xs font-medium bg-white/10 text-gray-100 border border-white/15">
              {t(project.featuredBadge.en, project.featuredBadge.id)}
            </span>
          )}
          <span className="text-xs font-mono text-gray-400">
            {project.programmingLanguage} • {project.year}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-gray-200 leading-relaxed mb-7">
          {t(project.summary.en, project.summary.id)}
        </p>

        <div className="flex flex-wrap items-center gap-3.5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-colors"
          >
            <FaGithub className="w-4 h-4" />
            <span>{t("View Source on GitHub", "Lihat Kode di GitHub")}</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white font-semibold text-sm border border-white/20 hover:bg-white/20 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{t("Open Live Portal", "Buka Aplikasi Live")}</span>
            </a>
          )}

          <Link
            href={aiAskUrl}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cyan-500/15 text-cyan-200 font-semibold text-sm border border-cyan-400/35 hover:bg-cyan-500/25 transition-colors"
          >
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>
              {t("Ask Farrel AI About This", "Tanya Farrel AI Soal Proyek Ini")}
            </span>
          </Link>
        </div>
      </div>

      {/* Real Screenshot & Optional Empirical Secondary Figure */}
      <div
        className={`grid gap-6 my-10 ${
          project.secondaryImage ? "md:grid-cols-2" : "grid-cols-1"
        }`}
      >
        <figure className="rounded-3xl overflow-hidden border border-white/15 bg-[#05070e]">
          <Image
            src={project.image}
            alt={`${project.title} Primary Screenshot`}
            width={1280}
            height={720}
            priority
            className="w-full h-auto object-cover"
          />
          <figcaption className="px-5 py-3 text-xs text-gray-300 border-t border-white/10 bg-white/[0.02]">
            {t(
              `Verified Visual / System Preview — ${project.shortTitle}`,
              `Tangkapan Layar / Preview Sistem — ${project.shortTitle}`
            )}
          </figcaption>
        </figure>

        {project.secondaryImage && (
          <figure className="rounded-3xl overflow-hidden border border-white/15 bg-[#05070e]">
            <Image
              src={project.secondaryImage}
              alt={`${project.title} Empirical Benchmark`}
              width={1280}
              height={720}
              className="w-full h-auto object-cover"
            />
            <figcaption className="px-5 py-3 text-xs text-gray-300 border-t border-white/10 bg-white/[0.02]">
              {t(
                `Empirical Evaluation & Architecture Artifact — ${project.shortTitle}`,
                `Artefak Evaluasi Empiris & Arsitektur — ${project.shortTitle}`
              )}
            </figcaption>
          </figure>
        )}
      </div>

      {/* Metrics & Stack Grid */}
      <div className="grid md:grid-cols-2 gap-6 my-10">
        <section className="p-7 rounded-3xl bg-white/[0.025] border border-white/10">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>
              {t(
                "Verified Benchmarks & Outcomes",
                "Metrik & Hasil Terverifikasi"
              )}
            </span>
          </h2>
          <ul className="space-y-3 text-sm text-gray-200 leading-relaxed">
            {t(project.metrics.en, project.metrics.id).map((metric) => (
              <li key={metric} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                <span>{metric}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="p-7 rounded-3xl bg-white/[0.025] border border-white/10">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-300" />
            <span>{t("Core Stack & Attribution", "Teknologi Inti & Penulis")}</span>
          </h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/5 text-gray-100 border border-white/15"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            {t("Engineered by", "Dikembangkan oleh")}{" "}
            <Link href="/" className="text-white hover:underline font-semibold">
              {PERSON.name}
            </Link>{" "}
            ({PERSON.education.institution}).
          </p>
        </section>
      </div>

      {/* Architecture Deep Dive */}
      <section className="p-7 sm:p-8 rounded-3xl bg-white/[0.025] border border-white/10 mb-12">
        <h2 className="text-xl font-bold text-white mb-5">
          {t(
            "Architecture & Engineering Breakdown",
            "Rincian Arsitektur & Implementasi Teknis"
          )}
        </h2>
        <ul className="space-y-4 text-sm sm:text-base text-gray-200 leading-relaxed">
          {t(
            project.architectureDetails.en,
            project.architectureDetails.id
          ).map((detail) => (
            <li key={detail} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Previous / Next Case Study Navigation */}
      <nav
        aria-label="Project Navigation"
        className="grid sm:grid-cols-2 gap-4 pt-8 border-t border-white/10"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="p-5 rounded-2xl bg-white/[0.025] border border-white/10 hover:bg-white/[0.05] transition-colors flex flex-col gap-1"
          >
            <span className="text-xs text-gray-400 flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              {t("Previous Case Study", "Studi Kasus Sebelumnya")}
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
            className="p-5 rounded-2xl bg-white/[0.025] border border-white/10 hover:bg-white/[0.05] transition-colors flex flex-col items-end text-right gap-1"
          >
            <span className="text-xs text-gray-400 flex items-center gap-1">
              {t("Next Case Study", "Studi Kasus Berikutnya")}
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            <span className="text-sm font-semibold text-white">
              {nextProject.shortTitle}
            </span>
          </Link>
        )}
      </nav>
    </div>
  );
}
