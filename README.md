# Muhammad Farrel Haidar — AI & Machine Learning Engineering Portfolio (V2)

[![Live Website](https://img.shields.io/badge/Live-muhammadfarrelhaidar.vercel.app-06b6d4?style=for-the-badge)](https://muhammadfarrelhaidar.vercel.app)
[![Interactive AI Lab](https://img.shields.io/badge/AI%20Lab-Live%20Hybrid%20ACV--RAG-8b5cf6?style=for-the-badge)](https://muhammadfarrelhaidar.vercel.app/ai-lab)
[![Registered HAKI](https://img.shields.io/badge/HAKI%20RI-No.%20001610399-10b981?style=for-the-badge)](https://muhammadfarrelhaidar.vercel.app/credentials)

Official multi-page bilingual (`EN` / `ID`) engineering portfolio and **Live Hybrid ACV-RAG LLM Studio** of **Muhammad Farrel Haidar** (`@Farrel4411l`) — Informatics Engineering undergraduate at **Institut Bisnis dan Informatika Kwik Kian Gie**, Jakarta, Indonesia.

---

## Core Architecture Highlights

1. **Interactive Hybrid ACV-RAG LLM Studio (`/ai-lab`)**
   - **Stage 1 — Language & Intent Router:** Automatic `EN` / `ID` language detection and multi-turn conversational query expansion.
   - **Stage 2 — Hybrid Lexical + Dense Vector Search (`RRF`):** Combines **Okapi BM25** ($k_1=1.5, b=0.75$) over exact technical terms (`NusantaraClaim-16K`, `QLoRA`, `001610399`) with **Character Trigram Cosine Similarity** fused via **Reciprocal Rank Fusion** ($k=20$).
   - **Stage 3 & 4 — Dual Inference Runtime:**
     - **Server Hybrid RAG (`POST /api/chat`):** Sub-second grounded synthesis at `$0` baseline cost with automatic upgrade to Cloud `Gemini 2.5 Flash` or `Groq Llama-3.3-70B` when `GEMINI_API_KEY` or `GROQ_API_KEY` is configured.
     - **In-Browser WebGPU Neural SLM:** Opt-in client-side 4-bit quantized `Qwen2.5-0.5B-Instruct-q4f16_1-MLC` executing directly on visitor VRAM via WebGPU.
   - **Stage 5 — Atomic Claim Grounding Verifier:** Sentence-level claim overlap audit inspired by Farrel's empirical *Trainable ACV-RAG* research, streamed live into a 3-tab Architecture Inspector.

2. **Interactive Three.js WebGL 3D Neural Core**
   - Custom procedural 3D neural knowledge graph (`components/NeuralCore3D.tsx`) with 4 interactive domain clusters (`LLM & RAG`, `NLP & Vision`, `Enterprise Systems`, `HAKI & Credentials`), synaptic packet propagation, `IntersectionObserver` render pausing, and full `prefers-reduced-motion` compliance.

3. **Multi-Page Bilingual (`EN` / `ID`) App Router & Technical SEO**
   - Dedicated routes: `/`, `/ai-lab`, `/projects`, `/projects/[slug]` (12 SSG case studies), and `/credentials`.
   - Rich Schema.org JSON-LD `@graph` (`Person`, `CreativeWork` HAKI `#001610399`, `WebSite`, `ProfilePage`, `CollectionPage`, `SoftwareSourceCode`, `FAQPage`, `BreadcrumbList`), dynamic OpenGraph cards (`next/og`), `sitemap.xml`, and HTTP security headers.

---

## Local Development

```bash
npm install
npm run dev
```

Optional environment variables (`.env.local`) for cloud LLM generation upgrade on `/api/chat`:

```env
GEMINI_API_KEY=your_optional_gemini_api_key
GROQ_API_KEY=your_optional_groq_api_key
```

*(Without external keys, `/api/chat` runs deterministically at 100% availability using the built-in bilingual Hybrid ACV-RAG composer.)*
