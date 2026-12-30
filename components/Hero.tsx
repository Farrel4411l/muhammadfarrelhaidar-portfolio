"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FEATURED_PROJECTS, PERSON } from "@/lib/portfolio-data";

const heroHighlights = [
  { label: "Flagship Systems", value: `${FEATURED_PROJECTS.length}+`, sub: "Production & Research Builds" },
  { label: "Primary Focus", value: "LLM & RAG", sub: "QLoRA • Multi-Agent • NLP" },
  { label: "Academic Track", value: "Sem 5", sub: "Kwik Kian Gie Informatics" },
  { label: "Base Location", value: "Jakarta", sub: "Indonesia • Remote Ready" },
];

export default function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-28 pb-20 overflow-hidden"
    >
      {/* Ambient Animated Background Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.14, 0.22, 0.14],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[760px] bg-blue-600/20 rounded-full blur-[160px] -z-10 pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.1, 0.18, 0.1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 right-1/5 w-[480px] h-[480px] bg-purple-600/20 rounded-full blur-[130px] -z-10 pointer-events-none"
      />

      {/* Subtle Radial Grid Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(#ffffff14_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_65%,transparent_100%)]"
      />

      <div className="max-w-5xl z-10">
        <motion.div
          initial={false}
          animate={{ y: 0 }}
          className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-xl text-xs sm:text-sm font-semibold tracking-wide text-blue-300"
        >
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span>{PERSON.headline}</span>
        </motion.div>

        {/* Keep H1 opacity:1 on initial SSR render for instant LCP & Google indexing */}
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter mb-6 text-white leading-[1.05]">
          Muhammad <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
            Farrel Haidar
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-300/90 mb-8 leading-relaxed max-w-3xl mx-auto font-light">
          Informatics Engineering undergraduate at{" "}
          <strong className="text-white font-medium">
            {PERSON.education.institution}
          </strong>{" "}
          specializing in{" "}
          <strong className="text-white font-medium">
            LLM Fine-Tuning (QLoRA)
          </strong>
          ,{" "}
          <strong className="text-white font-medium">
            Multi-Agent RAG
          </strong>
          ,{" "}
          <strong className="text-white font-medium">
            Empirical NLP &amp; Computer Vision
          </strong>
          , and full-stack{" "}
          <strong className="text-white font-medium">
            FastAPI / Next.js
          </strong>{" "}
          control planes.
        </p>

        <div className="flex items-center justify-center gap-2 text-sm text-gray-400 mb-10">
          <MapPin className="w-4 h-4 text-blue-400" />
          <span>
            {PERSON.location.city}, {PERSON.location.country} • Batch 2024 ({PERSON.education.semester})
          </span>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="#portfolio"
            className="group relative flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold overflow-hidden transition-transform hover:scale-105 active:scale-95 w-full sm:w-auto"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore GitHub Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          <a
            href={PERSON.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 px-7 py-4 rounded-full font-semibold border border-blue-400/25 bg-blue-500/10 hover:bg-blue-500/20 hover:border-blue-400/45 transition-all text-blue-200 backdrop-blur-sm w-full sm:w-auto"
          >
            <FaLinkedin className="w-5 h-5 text-blue-400" />
            <span>LinkedIn</span>
          </a>
          <a
            href={PERSON.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 px-7 py-4 rounded-full font-semibold border border-white/20 bg-white/[0.03] hover:bg-white/10 hover:border-white/40 transition-all text-white backdrop-blur-sm w-full sm:w-auto"
          >
            <FaGithub className="w-5 h-5" />
            <span>GitHub</span>
          </a>
          <a
            href="#contact"
            className="px-7 py-4 rounded-full font-semibold border border-white/10 hover:bg-white/10 transition-all text-gray-200 w-full sm:w-auto"
          >
            Contact Me
          </a>
        </div>

        {/* Verified Summary Metrics Strip */}
        <motion.div
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto text-left"
        >
          {heroHighlights.map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:border-white/20 transition-colors"
            >
              <p className="text-xs uppercase tracking-wider text-gray-400 font-medium">
                {item.label}
              </p>
              <p className="text-2xl font-bold text-white mt-1 tracking-tight">
                {item.value}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{item.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="mt-12"
      >
        <a
          href="#experience"
          aria-label="Scroll to Experience and Education"
          className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center"
        >
          <ChevronDown className="w-5 h-5" />
        </a>
      </motion.div>
    </section>
  );
}
