import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PERSON, SITE_URL } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Live Hybrid ACV-RAG LLM Studio & Architecture Visualizer",
  description: `Interactive AI Engineering Studio by ${PERSON.name}: chat live with a Hybrid Okapi BM25 + Vector RRF + Atomic Claim Verifier RAG assistant or run 4-bit Qwen2.5-0.5B locally in WebGPU.`,
  alternates: {
    canonical: "/ai-lab",
  },
  openGraph: {
    title: `Live Hybrid ACV-RAG LLM Studio — ${PERSON.name}`,
    description:
      "Chat live with Farrel AI and inspect real-time BM25 + Vector RRF retrieval scores, grounded system prompts, WebGPU 4-bit Qwen2.5 inference, and ACV-RAG atomic claim verification.",
    url: `${SITE_URL}/ai-lab`,
  },
};

export default function AiLabLayout({ children }: { children: ReactNode }) {
  return children;
}
