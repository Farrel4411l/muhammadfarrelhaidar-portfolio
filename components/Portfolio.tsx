"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  ADDITIONAL_REPOSITORIES,
  FEATURED_PROJECTS,
  PERSON,
  type FeaturedProject,
  type ProjectCategory,
} from "@/lib/portfolio-data";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI & LLM",
  "ML & Computer Vision",
  "Full-Stack & CleanTech",
  "Mobile & Interactive",
];

const accentGlow: Record<FeaturedProject["accent"], string> = {
  blue: "bg-blue-500/10",
  purple: "bg-purple-500/10",
  emerald: "bg-emerald-500/10",
  cyan: "bg-cyan-500/10",
  rose: "bg-rose-500/10",
  amber: "bg-amber-500/10",
};

const accentBorder: Record<FeaturedProject["accent"], string> = {
  blue: "border-blue-500",
  purple: "border-purple-500",
  emerald: "border-emerald-500",
  cyan: "border-cyan-500",
  rose: "border-rose-500",
  amber: "border-amber-500",
};

const accentText: Record<FeaturedProject["accent"], string> = {
  blue: "text-blue-400",
  purple: "text-purple-400",
  emerald: "text-emerald-400",
  cyan: "text-cyan-400",
  rose: "text-rose-400",
  amber: "text-amber-400",
};

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects =
    activeCategory === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="py-24 px-4 relative max-w-6xl mx-auto border-t border-white/5"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
        className="text-center mb-12"
      >
        <p className="text-blue-400 text-xs font-semibold uppercase tracking-widest mb-3">
          Verified GitHub Works (@{PERSON.handle})
        </p>
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white tracking-tight">
          Featured Engineering &amp; Research Projects
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Synced directly from my GitHub portfolio — spanning fine-tuned SLMs, Multi-Agent RAG, empirical NLP research, spatial ML, and full-stack control planes.
        </p>
      </motion.div>

      {/* Interactive Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by domain"
        className="flex flex-wrap items-center justify-center gap-2 mb-12"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                isActive ? "text-black" : "text-gray-400 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeProjectFilter"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-white -z-0"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Flagship & Core Projects */}
      <div className="grid grid-cols-1 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              layout
              key={project.slug}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, type: "spring", bounce: 0.15 }}
              className="group relative p-7 sm:p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.045] hover:border-white/20 transition-all overflow-hidden"
            >
              {/* Hover Ambient Glow */}
              <div
                className={`absolute -top-12 -right-12 w-72 h-72 rounded-full blur-[90px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none ${accentGlow[project.accent]}`}
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`text-xs font-semibold tracking-wider uppercase ${accentText[project.accent]}`}
                    >
                      {project.category}
                    </span>
                    {project.featuredBadge && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-gray-200 border border-white/10">
                        <Sparkles className="w-3 h-3 text-blue-400" />
                        {project.featuredBadge}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono text-gray-500">
                    {project.programmingLanguage} • {project.year}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-blue-300 transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="text-gray-300/90 leading-relaxed mb-4 max-w-4xl">
                  {project.summary}
                </p>

                <p
                  className={`text-gray-200 font-medium text-sm border-l-2 pl-4 mb-6 ${accentBorder[project.accent]}`}
                >
                  {project.headlineMetric}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/5 text-gray-300 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs sm:text-sm font-semibold hover:bg-gray-200 transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 text-white text-xs sm:text-sm font-medium hover:bg-white/20 border border-white/10 transition-colors"
                    >
                      <FaGithub className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo of ${project.title}`}
                        className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-white hover:bg-white/20 border border-white/10 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Additional GitHub Repositories & Collaborations */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55 }}
        className="mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
              <Layers className="w-4 h-4 text-blue-400" />
              <span>More GitHub Repositories &amp; Collaborations</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Additional Web, Mobile &amp; Interactive Systems
            </h3>
          </div>

          <a
            href={`${PERSON.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span>Browse all repositories on GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ADDITIONAL_REPOSITORIES.map((repo) => (
            <article
              key={repo.title}
              className="flex flex-col justify-between p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.045] hover:border-white/20 transition-all"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-400 mb-1.5">
                  {repo.subtitle}
                </p>
                <h4 className="text-base font-bold text-white mb-2 leading-snug">
                  {repo.title}
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">
                  {repo.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {repo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 text-xs font-medium">
                  {repo.githubUrl && (
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors"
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
                      className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {repo.note && (
                    <span className="text-gray-500 italic">{repo.note}</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
