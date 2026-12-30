"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PERSON } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n-context";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { t } = useLanguage();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="py-20 px-4 relative max-w-5xl mx-auto border-t border-white/5"
    >
      <div className="text-center p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-b from-white/[0.05] to-white/[0.015] border border-white/15">
        <p className="text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-3">
          {t("Open for Collaboration", "Terbuka untuk Kolaborasi")}
        </p>
        <h2 className="text-3xl md:text-5xl font-bold mb-5 text-white tracking-tight">
          {t(
            "Let's build reliable AI systems together.",
            "Mari bangun sistem AI yang andal bersama."
          )}
        </h2>
        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-9">
          {t(
            "Available for AI Engineering internships, LLM/RAG research collaborations, Data Analytics roles, and production full-stack projects.",
            "Terbuka untuk peluang magang/karier AI Engineer, kolaborasi riset LLM/RAG, posisi Data Analyst, maupun pengembangan aplikasi Full-Stack."
          )}
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
          <a
            href={`mailto:${PERSON.email}`}
            className="flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm sm:text-base hover:scale-[1.03] transition-transform w-full sm:w-auto"
          >
            <Mail className="w-4 h-4" />
            <span>{PERSON.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={t("Copy email address", "Salin alamat email")}
            className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/10 text-gray-100 font-medium text-sm border border-white/15 hover:bg-white/20 transition-colors cursor-pointer w-full sm:w-auto"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-300">
                  {t("Copied!", "Tersalin!")}
                </span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>{t("Copy Email", "Salin Email")}</span>
              </>
            )}
          </button>

          <a
            href={PERSON.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-blue-500/15 text-blue-200 font-semibold text-sm border border-blue-400/30 hover:bg-blue-500/25 transition-colors w-full sm:w-auto"
          >
            <FaLinkedin className="w-4 h-4 text-blue-400" />
            <span>LinkedIn</span>
          </a>

          <a
            href={PERSON.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white/5 text-white font-semibold text-sm border border-white/15 hover:bg-white/15 transition-colors w-full sm:w-auto"
          >
            <FaGithub className="w-4 h-4" />
            <span>GitHub (@{PERSON.handle})</span>
          </a>
        </div>
      </div>
    </section>
  );
}
