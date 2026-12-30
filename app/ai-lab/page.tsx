"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import AiStudioLab from "@/components/AiStudioLab";
import { useLanguage } from "@/lib/i18n-context";

function AiLabBody() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || undefined;
  const { t } = useLanguage();

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#030303] text-white pt-28 pb-16 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 text-xs font-semibold uppercase tracking-widest text-cyan-300 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {t(
                "INTERACTIVE LLM & HYBRID ACV-RAG ARCHITECTURE LAB",
                "LABORATORIUM INTERAKTIF LLM & ARSITEKTUR HYBRID ACV-RAG"
              )}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            {t(
              "Chat with Farrel AI & Inspect the RAG Pipeline Live",
              "Interaksi dengan Farrel AI & Inspeksi Pipeline RAG Secara Live"
            )}
          </h1>

          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            {t(
              "Built directly on my empirical RAG & QLoRA research: test live bilingual retrieval (Okapi BM25 + Cosine Vector RRF), switch between Instant Server RAG and In-Browser 4-Bit WebGPU Qwen2.5, and audit claim-level grounding.",
              "Dibangun langsung dari riset empiris RAG & QLoRA saya: uji pencarian dwi-bahasa (Okapi BM25 + Cosine Vector RRF), pilih mode Server RAG Instan atau WebGPU Lokal 4-Bit Qwen2.5 di browser, dan amati audit kesetiaan klaim."
            )}
          </p>
        </div>

        <AiStudioLab initialQuery={initialQuery} />
      </div>

      <div className="mt-16">
        <Contact />
      </div>
    </main>
  );
}

export default function AiLabPage() {
  return (
    <>
      <Navbar />
      <Suspense
        fallback={
          <main className="min-h-screen bg-[#030303] text-white pt-32 px-4 text-center">
            Loading AI Studio...
          </main>
        }
      >
        <AiLabBody />
      </Suspense>
      <Footer />
    </>
  );
}
