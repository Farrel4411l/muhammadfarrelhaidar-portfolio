"use client";

import { BrainCircuit, AppWindow, Database } from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n-context";

const styleMap: Record<
  SkillCategory["accent"],
  { icon: React.ReactNode; color: string; bg: string; border: string }
> = {
  rose: {
    icon: <BrainCircuit className="w-6 h-6" />,
    color: "text-rose-300",
    bg: "bg-rose-500/15",
    border: "border-rose-400/25",
  },
  blue: {
    icon: <AppWindow className="w-6 h-6" />,
    color: "text-blue-300",
    bg: "bg-blue-500/15",
    border: "border-blue-400/25",
  },
  emerald: {
    icon: <Database className="w-6 h-6" />,
    color: "text-emerald-300",
    bg: "bg-emerald-500/15",
    border: "border-emerald-400/25",
  },
};

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section
      id="skills"
      className="py-20 px-4 relative max-w-6xl mx-auto border-t border-white/5"
    >
      <div className="text-center mb-14">
        <p className="text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-3">
          {t("Production Engineering Stack", "Stack Rekayasa Produksi")}
        </p>
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white tracking-tight">
          {t("Technical Skills & Tooling", "Keahlian Teknis & Infrastruktur")}
        </h2>
        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
          {t(
            "Frameworks, trainable RAG & QLoRA toolchains, vector stores, and cloud infrastructure deployed across 26 repositories.",
            "Framework, toolchain Trainable RAG & QLoRA, vector database, serta infrastruktur cloud yang digunakan di 26 repositori GitHub."
          )}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((category) => {
          const theme = styleMap[category.accent];
          return (
            <div
              key={category.title.en}
              className={`relative p-6 sm:p-7 rounded-3xl bg-white/[0.025] border ${theme.border} hover:bg-white/[0.045] transition-all group overflow-hidden`}
            >
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${theme.bg} ${theme.color}`}
                >
                  {theme.icon}
                </div>
                <h3 className="text-xl font-bold text-white leading-tight">
                  {t(category.title.en, category.title.id)}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 relative z-10">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-white/[0.04] text-gray-200 border border-white/10 group-hover:border-white/25 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
