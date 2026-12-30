"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Layers,
  Search,
  Sparkles,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  ADDITIONAL_REPOSITORIES,
  FEATURED_PROJECTS,
  PERSON,
  type FeaturedProject,
  type ProjectCategory,
} from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n-context";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI & LLM",
  "ML & Computer Vision",
  "Full-Stack & Enterprise",
  "Mobile & Interactive",
];

const accentBorder: Record<FeaturedProject["accent"], string> = {
  blue: "border-blue-500",
  purple: "border-purple-500",
  emerald: "border-emerald-500",
  cyan: "border-cyan-400",
  rose: "border-rose-500",
  amber: "border-amber-500",
};

const accentText: Record<FeaturedProject["accent"], string> = {
  blue: "text-blue-400",
  purple: "text-purple-400",
  emerald: "text-emerald-400",
  cyan: "text-cyan-300",
  rose: "text-rose-400",
  amber: "text-amber-400",
};

interface PortfolioProps {
  mode?: "spotlight" | "full";
}

export default function Portfolio({ mode = "spotlight" }: PortfolioProps) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryLabel = (cat: "All" | ProjectCategory) => {
    if (cat === "All") return t("All Domains", "Semua Kategori");
    if (cat === "AI & LLM") return "AI & LLM";
    if (cat === "ML & Computer Vision") return "ML & Computer Vision";
    if (cat === "Full-Stack & Enterprise")
      return t("Full-Stack & Enterprise", "Full-Stack & Enterprise");
    return t("Mobile & Interactive", "Mobile & Interaktif");
  };

  const baseList =
    mode === "spotlight" && activeCategory === "All"
      ? FEATURED_PROJECTS.slice(0, 6)
      : FEATURED_PROJECTS;

  const filteredProjects = baseList.filter((p) => {
    const matchesCategory =
      activeCategory === "All" || p.category === activeCategory;
    if (!matchesCategory) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.summary.en.toLowerCase().includes(q) ||
      p.summary.id.toLowerCase().includes(q) ||
      p.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  });

  return (
    <section
      id="portfolio"
      className="py-20 px-4 relative max-w-6xl mx-auto border-t border-white/5"
    >
      <div className="text-center mb-10">
        <p className="text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-3">
          {t(
            `Verified GitHub Portfolio (@${PERSON.handle} • 26 Repositories)`,
            `Portofolio GitHub Terverifikasi (@${PERSON.handle} • 26 Repositori)`
          )}
        </p>
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white tracking-tight">
          {mode === "spotlight"
            ? t(
                "Flagship AI, Research & Enterprise Systems",
                "Sistem Unggulan AI, Riset & Enterprise"
              )
            : t(
                "Complete Engineering & Research Catalog",
                "Katalog Lengkap Rekayasa AI, Riset & Perangkat Lunak"
              )}
        </h2>
        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
          {t(
            "Every card features authentic screenshots, empirical charts, verified benchmarks, and direct source links.",
            "Setiap proyek dilengkapi tangkapan layar asli, grafik eksperimen empiris, metrik terukur, dan kode sumber GitHub."
          )}
        </p>
      </div>

      {/* Filter Tabs + Optional Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
        <div
          role="tablist"
          aria-label={t("Filter projects by domain", "Filter proyek berdasarkan domain")}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const tabId = `proj-tab-${category.replace(/\W+/g, "-").toLowerCase()}`;
            return (
              <button
                key={category}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="projects-tabpanel"
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive ? "text-black" : "text-gray-300 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`activeFilter-${mode}`}
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-white -z-0"
                  />
                )}
                <span className="relative z-10">{categoryLabel(category)}</span>
              </button>
            );
          })}
        </div>

        {mode === "full" && (
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(
                "Search stack, RAG, QLoRA...",
                "Cari stack, RAG, QLoRA..."
              )}
              aria-label={t("Search projects", "Cari proyek")}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-cyan-400"
            />
          </div>
        )}
      </div>

      {/* 2-Column Visual Bento Grid */}
      <div
        id="projects-tabpanel"
        role="tabpanel"
        className="grid md:grid-cols-2 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              layout
              key={project.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="group flex flex-col rounded-3xl bg-white/[0.025] border border-white/10 hover:bg-white/[0.045] hover:border-white/25 transition-all overflow-hidden"
            >
              {/* Real Project Visual Header */}
              <Link
                href={`/projects/${project.slug}`}
                className="relative aspect-[16/9] w-full overflow-hidden bg-[#060913] border-b border-white/10 block"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} — ${PERSON.name}`}
                  width={1280}
                  height={720}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070e] via-transparent to-transparent opacity-65" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  {project.featuredBadge ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-black/75 backdrop-blur-md text-cyan-200 border border-cyan-400/35">
                      <Sparkles className="w-3 h-3 text-cyan-300" />
                      {t(project.featuredBadge.en, project.featuredBadge.id)}
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-black/75 backdrop-blur-md text-gray-200 border border-white/15">
                    {project.programmingLanguage}
                  </span>
                </div>
              </Link>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`text-xs font-semibold tracking-wider uppercase ${accentText[project.accent]}`}
                  >
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-gray-400">
                    {project.year}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5 tracking-tight leading-snug">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-cyan-300 transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="text-sm text-gray-300 leading-relaxed mb-4 line-clamp-3">
                  {t(project.summary.en, project.summary.id)}
                </p>

                <p
                  className={`text-gray-100 font-medium text-xs sm:text-sm border-l-2 pl-3.5 mb-5 ${accentBorder[project.accent]}`}
                >
                  {project.headlineMetric}
                </p>

                <div className="mt-auto pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white/5 text-gray-200 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-cyan-200 transition-colors"
                    >
                      <span>{t("Case Study", "Studi Kasus")}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub ${project.title}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
                    >
                      <FaGithub className="w-4 h-4" />
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live ${project.title}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-400/30 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Spotlight Mode CTA to Full Multi-Page Catalog */}
      {mode === "spotlight" && (
        <div className="mt-12 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm sm:text-base transition-all"
          >
            <span>
              {t(
                `View All ${FEATURED_PROJECTS.length} Case Studies & 8+ Additional Repositories`,
                `Lihat Seluruh ${FEATURED_PROJECTS.length} Studi Kasus & 8+ Repositori Lainnya`
              )}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Full Catalog Mode: Additional GitHub Repositories */}
      {mode === "full" && (
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-300 mb-2">
                <Layers className="w-4 h-4" />
                <span>
                  {t(
                    "Additional Repositories & Collaborations",
                    "Repositori Tambahan & Kolaborasi Tim"
                  )}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {t(
                  "Web Portals, Desktop CRM, Mobile & Web-Native Games",
                  "Portal Web, Desktop CRM, Mobile & Game Berbasis Web"
                )}
              </h3>
            </div>

            <a
              href={`${PERSON.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
            >
              <span>
                {t(
                  "Open all 26 repositories on GitHub",
                  "Buka seluruh 26 repositori di GitHub"
                )}
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ADDITIONAL_REPOSITORIES.map((repo) => (
              <article
                key={repo.title}
                className="flex flex-col justify-between rounded-2xl bg-white/[0.025] border border-white/10 hover:border-white/25 transition-all overflow-hidden"
              >
                <div>
                  {repo.image && (
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#060913]">
                      <Image
                        src={repo.image}
                        alt={repo.title}
                        width={640}
                        height={360}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300 mb-1.5">
                      {t(repo.subtitle.en, repo.subtitle.id)}
                    </p>
                    <h4 className="text-base font-bold text-white mb-2 leading-snug">
                      {repo.title}
                    </h4>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {t(repo.description.en, repo.description.id)}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {repo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-gray-200 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-xs font-semibold">
                    {repo.githubUrl && (
                      <a
                        href={repo.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-gray-200 hover:text-white transition-colors"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                        <span>Source</span>
                      </a>
                    )}
                    {repo.liveUrl && (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 transition-colors"
                      >
                        <span>Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
