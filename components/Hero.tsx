"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FEATURED_PROJECTS, PERSON } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n-context";

const NeuralCore3D = dynamic(() => import("@/components/NeuralCore3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[440px] rounded-[2rem] border border-white/10 bg-white/[0.02] flex items-center justify-center text-xs font-mono text-cyan-300">
      Initializing 3D Neural Lattice...
    </div>
  ),
});

export default function Hero() {
  const { t } = useLanguage();

  const heroStats = [
    {
      label: t("AI & Software Builds", "Sistem AI & Software"),
      value: `${FEATURED_PROJECTS.length}+`,
      sub: t("26 GitHub Repositories", "26 Repositori GitHub"),
    },
    {
      label: t("Registered IP (HAKI)", "Hak Cipta Resmi (HAKI)"),
      value: "#001610399",
      sub: t("Ministry of Law RI", "Kemenkum RI • WEB IC"),
    },
    {
      label: t("Flagship RAG Score", "Skor Riset ACV-RAG"),
      value: "0.9444",
      sub: t("Faithfulness ($0 API)", "Faithfulness ($0 API)"),
    },
    {
      label: t("QLoRA Edge SLM", "QLoRA Edge SLM"),
      value: "96.1%",
      sub: t("Pass@1 in 5.24 GB VRAM", "Pass@1 di 5.24 GB VRAM"),
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center px-4 pt-28 pb-16 overflow-hidden"
    >
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] bg-cyan-600/15 rounded-full blur-[160px] -z-10 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 right-1/5 w-[520px] h-[520px] bg-purple-600/15 rounded-full blur-[140px] -z-10 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(#ffffff14_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_45%,#000_65%,transparent_100%)]"
      />

      <div className="max-w-6xl mx-auto w-full z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Identity, Bio & Multi-Page CTAs */}
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 backdrop-blur-xl text-xs sm:text-sm font-semibold tracking-wide text-cyan-200">
              <Sparkles className="w-4 h-4 text-cyan-300 shrink-0" />
              <span>{t(PERSON.headline.en, PERSON.headline.id)}</span>
            </div>

            {/* SSR-visible H1 for instant LCP & Google indexing */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tighter mb-5 text-white leading-[1.05]">
              Muhammad <br className="sm:hidden" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400">
                Farrel Haidar
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-300 mb-6 leading-relaxed max-w-2xl">
              {t(
                <>
                  Informatics Engineering undergraduate at{" "}
                  <strong className="text-white font-semibold">
                    {PERSON.education.institution}
                  </strong>{" "}
                  building{" "}
                  <strong className="text-white font-semibold">
                    Trainable ACV-RAG &amp; Local Verifiers (16K Dataset)
                  </strong>
                  ,{" "}
                  <strong className="text-white font-semibold">
                    4-Bit QLoRA Small Language Models
                  </strong>
                  ,{" "}
                  <strong className="text-white font-semibold">
                    Empirical IndoBERT &amp; Vision Benchmarks
                  </strong>
                  , and{" "}
                  <strong className="text-white font-semibold">
                    HAKI-Certified Full-Stack Systems
                  </strong>
                  .
                </>,
                <>
                  Mahasiswa S1 Teknik Informatika di{" "}
                  <strong className="text-white font-semibold">
                    {PERSON.education.institution}
                  </strong>{" "}
                  yang membangun{" "}
                  <strong className="text-white font-semibold">
                    Trainable ACV-RAG &amp; Verifier Lokal (Dataset 16K)
                  </strong>
                  ,{" "}
                  <strong className="text-white font-semibold">
                    4-Bit QLoRA Small Language Models
                  </strong>
                  ,{" "}
                  <strong className="text-white font-semibold">
                    Riset Empiris IndoBERT &amp; Computer Vision
                  </strong>
                  , serta{" "}
                  <strong className="text-white font-semibold">
                    Sistem Full-Stack Bersertifikat HAKI
                  </strong>
                  .
                </>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-300 mb-8">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-cyan-400" />
                {PERSON.location.city}, {PERSON.location.country} •{" "}
                {t(PERSON.education.semester.en, PERSON.education.semester.id)}
              </span>
              <Link
                href="/credentials"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 font-medium hover:bg-emerald-500/20 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>
                  {t(
                    "Registered HAKI #001610399",
                    "Pemegang HAKI #001610399"
                  )}
                </span>
              </Link>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 mb-8">
              <Link
                href="/ai-lab"
                className="group inline-flex items-center justify-center gap-2 bg-white text-black px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-transform hover:scale-[1.03] active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>
                  {t("Try Live AI & RAG Lab", "Coba Live AI & RAG Lab")}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm sm:text-base border border-white/20 bg-white/[0.04] hover:bg-white/10 text-white transition-all"
              >
                <span>
                  {t("Explore Projects", "Jelajahi Proyek")}
                </span>
              </Link>

              <div className="flex items-center gap-2.5">
                <a
                  href={PERSON.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-semibold text-sm border border-blue-400/30 bg-blue-500/10 hover:bg-blue-500/20 text-blue-200 transition-all"
                >
                  <FaLinkedin className="w-4 h-4 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSON.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-semibold text-sm border border-white/15 bg-white/[0.03] hover:bg-white/10 text-white transition-all"
                >
                  <FaGithub className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Three.js 3D WebGL Neural Core */}
          <div className="lg:col-span-5">
            <NeuralCore3D />
          </div>
        </div>

        {/* Bottom 4-Card Verified Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="p-4 sm:p-5 rounded-2xl bg-white/[0.025] border border-white/10 backdrop-blur-md hover:border-white/20 transition-colors"
            >
              <p className="text-xs uppercase tracking-wider text-gray-400 font-medium flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-cyan-400" />
                <span>{stat.label}</span>
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5 tracking-tight">
                {stat.value}
              </p>
              <p className="text-xs text-gray-300 mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
