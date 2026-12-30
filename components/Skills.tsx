"use client";

import { motion } from "framer-motion";
import { BrainCircuit, AppWindow, Database } from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/lib/portfolio-data";

const styleMap: Record<
  SkillCategory["accent"],
  { icon: React.ReactNode; color: string; bg: string; border: string }
> = {
  rose: {
    icon: <BrainCircuit className="w-6 h-6" />,
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
  },
  blue: {
    icon: <AppWindow className="w-6 h-6" />,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  emerald: {
    icon: <Database className="w-6 h-6" />,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-4 relative max-w-5xl mx-auto border-t border-white/5"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
        className="text-center mb-16"
      >
        <p className="text-blue-400 text-xs font-semibold uppercase tracking-widest mb-3">
          Engineering Stack
        </p>
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white tracking-tight">
          Technical Skills
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Core frameworks, LLM fine-tuning pipelines, vector infrastructure, and full-stack tools used across my GitHub repositories.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((category, idx) => {
          const theme = styleMap[category.accent];
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative p-6 rounded-3xl bg-white/[0.02] border ${theme.border} hover:bg-white/[0.04] transition-all group overflow-hidden`}
            >
              <div
                className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-40 transition-opacity ${theme.bg}`}
              />

              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${theme.bg} ${theme.color}`}
                >
                  {theme.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-100 leading-tight">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 relative z-10">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm font-medium rounded-lg bg-white/[0.03] text-gray-300 border border-white/10 group-hover:border-white/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
