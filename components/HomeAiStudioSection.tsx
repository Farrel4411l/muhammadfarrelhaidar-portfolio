"use client";

import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import AiStudioLab from "@/components/AiStudioLab";
import { useLanguage } from "@/lib/i18n-context";

export default function HomeAiStudioSection() {
  const { t } = useLanguage();

  return (
    <section
      id="ai-lab"
      className="py-20 px-4 relative max-w-6xl mx-auto border-t border-white/5"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 text-xs font-semibold uppercase tracking-widest text-cyan-300 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {t(
                "LIVE INTERACTIVE LLM & HYBRID ACV-RAG ARCHITECTURE",
                "LLM INTERAKTIF LIVE & ARSITEKTUR HYBRID ACV-RAG"
              )}
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            {t(
              "Chat with Farrel AI & Inspect the RAG Pipeline in Real Time",
              "Chat dengan Farrel AI & Amati Pipeline RAG Secara Real-Time"
            )}
          </h2>

          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            {t(
              "Test my AI Engineering architecture firsthand: ask anything in English or Bahasa Indonesia, switch between Instant Server Hybrid RAG and local 4-bit WebGPU Qwen2.5 inference, and inspect live Okapi BM25 + Vector RRF retrieval and Atomic Claim Verification.",
              "Uji langsung rancangan AI Engineering saya: ajukan pertanyaan dalam Bahasa Indonesia atau Inggris, pilih mode Server Hybrid RAG Instan atau inferensi lokal 4-bit WebGPU Qwen2.5 di browser, dan inspeksi telemetri Okapi BM25 + Vector RRF serta Atomic Claim Verifier."
            )}
          </p>
        </div>

        <Link
          href="/ai-lab"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-sm font-semibold text-cyan-200 transition-colors shrink-0"
        >
          <span>
            {t("Open Fullscreen AI Lab", "Buka Halaman Penuh AI Lab")}
          </span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <AiStudioLab />
    </section>
  );
}
