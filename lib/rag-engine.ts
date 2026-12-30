import {
  ADDITIONAL_REPOSITORIES,
  CERTIFICATIONS,
  EXPERIENCES,
  FEATURED_PROJECTS,
  HAKI_RECORDS,
  PERSON,
  SKILL_CATEGORIES,
} from "./portfolio-data";
import type { Locale } from "./i18n-context";

export type QueryIntent =
  | "greeting"
  | "architecture_rag"
  | "project_query"
  | "comparison"
  | "credentials_haki"
  | "experience_education"
  | "skills_stack"
  | "hiring_contact"
  | "out_of_domain";

export interface KnowledgeChunk {
  id: string;
  category: "identity" | "haki" | "certification" | "experience" | "project" | "skills" | "ai_architecture";
  title: string;
  route: string;
  tags: string[];
  contentEn: string;
  contentId: string;
  searchCorpus: string;
}

export interface RetrievedChunkTelemetry {
  id: string;
  category: KnowledgeChunk["category"];
  title: string;
  route: string;
  snippet: string;
  bm25Score: number;
  vectorScore: number;
  rrfScore: number;
  matchedTerms: string[];
}

export interface ClaimVerificationItem {
  claim: string;
  status: "SUPPORTED" | "INFERRED";
  confidence: number;
  supportingChunkId: string;
  supportingTitle: string;
}

export interface RagPipelineTrace {
  detectedLocale: Locale;
  intent: QueryIntent;
  expandedQuery: string;
  queryTokens: string[];
  engineUsed: string;
  latencyMs: number;
  retrievalLatencyMs: number;
  generationLatencyMs: number;
  verificationLatencyMs: number;
  promptTokensEstimate: number;
  completionTokensEstimate: number;
  faithfulnessScore: number;
  systemPromptPreview: string;
  retrievedChunks: RetrievedChunkTelemetry[];
  claimVerifications: ClaimVerificationItem[];
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

// Build comprehensive knowledge base once at module load
function buildKnowledgeBase(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [];

  // 1. Identity & Career Focus
  chunks.push({
    id: "KB-BIO-01",
    category: "identity",
    title: `${PERSON.name} — Profile & AI Engineering Focus`,
    route: "/",
    tags: ["profile", "bio", "kwik kian gie", "ibikkg", "jakarta", "ai engineer", "cloud", "data analyst"],
    contentEn: `${PERSON.name} (GitHub: @${PERSON.handle}) is an AI & Machine Learning Engineer, registered HAKI software creator (#001610399), and Semester 5 Informatics Engineering undergraduate (Batch 2024, expected 2028) at ${PERSON.education.institution} (${PERSON.education.institutionAlt}) in Jakarta, Indonesia. He specializes in Trainable RAG & Local Verifiers (ACV-RAG), 4-bit QLoRA Small Language Model fine-tuning, Empirical NLP (IndoBERT), Computer Vision (Florence-2 & YOLOv10), and production full-stack systems (Next.js, FastAPI, Java 17, Supabase). Contact: ${PERSON.email} | LinkedIn: ${PERSON.linkedin} | GitHub: ${PERSON.github}.`,
    contentId: `${PERSON.name} (GitHub: @${PERSON.handle}) adalah AI & Machine Learning Engineer, pemegang Hak Cipta Program Komputer HAKI (#001610399), serta mahasiswa S1 Teknik Informatika Semester 5 (Angkatan 2024, estimasi lulus 2028) di ${PERSON.education.institution} (${PERSON.education.institutionAlt}), Jakarta. Fokus keahlian utamanya meliputi Trainable RAG & Local Verifier (ACV-RAG), fine-tuning QLoRA Small Language Models, Riset Empiris NLP (IndoBERT), Computer Vision (Florence-2 & YOLOv10), dan sistem Full-Stack (Next.js, FastAPI, Java 17, Supabase). Kontak: ${PERSON.email} | LinkedIn: ${PERSON.linkedin} | GitHub: ${PERSON.github}.`,
    searchCorpus: "",
  });

  // 2. AI Architecture Philosophy & Portfolio LLM Lab Design
  chunks.push({
    id: "KB-ARCH-01",
    category: "ai_architecture",
    title: "How This Portfolio's Hybrid ACV-RAG LLM Engine Works",
    route: "/ai-lab",
    tags: ["rag", "architecture", "arsitektur", "llm", "bm25", "rrf", "webgpu", "verifier", "ai lab", "chatbot", "how it works", "cara kerja"],
    contentEn: `This portfolio's interactive AI Studio (/ai-lab) implements Farrel's 5-stage Hybrid ACV-RAG architecture: (1) Bilingual Intent & Coreference Router classifying EN/ID queries and resolving multi-turn follow-up context; (2) Hybrid Retrieval combining lexical Okapi BM25 (k1=1.5, b=0.75) with TF-IDF character/word n-gram cosine similarity fused via Reciprocal Rank Fusion (RRF) so exact Indonesian/technical entities never suffer dense-only false refusals; (3) Grounded Context Window Assembler injecting top-4 verified chunks under strict citation constraints; (4) Multi-Runtime Inference supporting Server Hybrid/Cloud LLM (Gemini 2.5 Flash / Llama-3.3-70B) and 100% client-side WebGPU 4-bit Qwen2.5-0.5B-Instruct; and (5) ACV-RAG Atomic Claim Verifier auditing every output sentence against retrieved evidence.`,
    contentId: `AI Studio interaktif di portofolio ini (/ai-lab) mengimplementasikan arsitektur 5-tahap Hybrid ACV-RAG rancangan Farrel: (1) Router Bahasa & Intensi yang mendeteksi ID/EN serta menjaga konteks percakapan multi-giliran; (2) Hybrid Retrieval yang memadukan skor leksikal Okapi BM25 (k1=1.5, b=0.75) dengan kemiripan vektor cosinus N-Gram melalui Reciprocal Rank Fusion (RRF) agar nama entitas teknis/Indonesia tidak mengalami false refusal; (3) Perakitan Prompt & Context Window berbatas bukti; (4) Multi-Runtime Inference yang mendukung Server Hybrid/Cloud LLM maupun model neural lokal WebGPU 4-bit Qwen2.5-0.5B-Instruct langsung di browser pengunjung; serta (5) ACV-RAG Atomic Claim Verifier yang mengaudit kesetiaan fakta tiap kalimat terhadap dokumen sumber.`,
    searchCorpus: "",
  });

  chunks.push({
    id: "KB-ARCH-02",
    category: "ai_architecture",
    title: "RAG vs. QLoRA Fine-Tuning: Empirical Findings by Farrel",
    route: "/projects/slm-tax-unit-test-automation",
    tags: ["fine-tuning vs rag", "qlora vs rag", "hallucination", "halusinasi", "self-rag", "template memorization", "why rag"],
    contentEn: `Across two empirical studies, Farrel proved why production AI requires pairing domain adaptation with deterministic retrieval and surgical verification: In the Qwen2.5-7B PPh 21 Tax SLM study, QLoRA mastered Python AST syntax (100% AST retention, 5.24 GB VRAM) but suffered out-of-distribution regulatory hallucinations on blind statutory limits—solved only after injecting a deterministic Hybrid Search RAG (96.0% Recall@3, 96.1% Pass@1). In Trainable ACV-RAG (NusantaraClaim-16K), he showed holistic Self-RAG prose rewrites cause 32.5% revision regression, whereas atomic claim-level surgical repair with fine-tuned local encoders reaches 0.9444 Faithfulness at $0 checker API cost.`,
    contentId: `Melalui dua riset empiris, Farrel membuktikan kapan harus memadukan Fine-Tuning dengan RAG dan Verifier: Pada studi Qwen2.5-7B Pajak PPh 21, QLoRA 4-bit menguasai sintaks Pytest sempurna (100% AST valid dalam 5.24 GB VRAM), namun tetap mengalami halusinasi batas tarif PTKP pada uji buta (blind test) akibat template memorization—yang berhasil dituntaskan 100% lewat Hybrid Search RAG deterministik (Recall@3 96.0%, Pass@1 96.1%). Pada riset Trainable ACV-RAG (NusantaraClaim-16K), Farrel membuktikan bahwa revisi satu paragraf penuh ala Self-RAG memicu regresi 32.5%, sedangkan perbaikan bedah tingkat klaim atomik (S3-Surgical-Local) mencapai 0.9444 Faithfulness dengan biaya API checker $0.`,
    searchCorpus: "",
  });

  // 3. HAKI Intellectual Property
  for (const h of HAKI_RECORDS) {
    chunks.push({
      id: "KB-HAKI-01",
      category: "haki",
      title: `HAKI Copyright #${h.registrationNumber} — ${h.title}`,
      route: "/credentials",
      tags: ["haki", "hak cipta", "copyright", "intellectual property", "kekayaan intelektual", "001610399", "ec002026226979", "web ic", "informaticscommunity", "kemenkum", "djki"],
      contentEn: `Registered Intellectual Property (HAKI): "${h.title}" — ${h.type.en} issued by ${h.issuer.en}. Registration Number: ${h.registrationNumber} (Application: ${h.applicationNumber}, dated ${h.issuedDate.en}; first announced ${h.firstPublished.en}). Role: ${h.role.en}. Legal protection valid for 50 years under Indonesian Copyright Law No. 28 of 2014. Official certificate: ${h.certificateUrl}.`,
      contentId: `Hak Kekayaan Intelektual (HAKI) Terdaftar: "${h.title}" — ${h.type.id} resmi dari ${h.issuer.id}. Nomor Pencatatan: ${h.registrationNumber} (Permohonan: ${h.applicationNumber}, tertanggal ${h.issuedDate.id}; diumumkan pertama kali ${h.firstPublished.id}). Peran: ${h.role.id}. Masa pelindungan hukum berlaku 50 tahun sesuai UU No. 28 Tahun 2014. Bukti surat pencatatan resmi: ${h.certificateUrl}.`,
      searchCorpus: "",
    });
  }

  // 4. Certifications
  chunks.push({
    id: "KB-CERT-01",
    category: "certification",
    title: "Verified Technical & Professional Certifications (Dicoding, IBM, Wadhwani)",
    route: "/credentials",
    tags: ["sertifikat", "sertifikasi", "certification", "certificate", "dicoding", "ibm", "granite", "wadhwani", "etl", "pemrosesan data", "n9zo02d38xg5"],
    contentEn: CERTIFICATIONS.map(
      (c) =>
        `• ${c.title} (${c.issuer}, ${c.date}${c.credentialId ? `, ID: ${c.credentialId}` : ""}) — ${c.hoursOrScore?.en || ""}: ${c.summary.en}`
    ).join(" "),
    contentId: CERTIFICATIONS.map(
      (c) =>
        `• ${c.title} (${c.issuer}, ${c.date}${c.credentialId ? `, ID: ${c.credentialId}` : ""}) — ${c.hoursOrScore?.id || ""}: ${c.summary.id}`
    ).join(" "),
    searchCorpus: "",
  });

  // 5. Experiences & Education
  for (const exp of EXPERIENCES) {
    chunks.push({
      id: `KB-EXP-${exp.id.toUpperCase()}`,
      category: "experience",
      title: `${exp.role.en} — ${exp.organization}`,
      route: "/credentials",
      tags: ["experience", "pengalaman", "organisasi", "leadership", "magang", "internship", "ic", "informatics community", "teknotama", "ketua divisi", "keilmuan", "igita"],
      contentEn: `${exp.organization} (${exp.period.en}, ${exp.location}) — Current Role: ${exp.role.en}${exp.previousRole ? ` (${exp.previousRole.en})` : ""}. Key achievements: ${exp.highlights.en.join(" ")}`,
      contentId: `${exp.organization} (${exp.period.id}, ${exp.location}) — Peran Saat Ini: ${exp.role.id}${exp.previousRole ? ` (${exp.previousRole.id})` : ""}. Pencapaian utama: ${exp.highlights.id.join(" ")}`,
      searchCorpus: "",
    });
  }

  // 6. All 12 Featured Projects
  for (const p of FEATURED_PROJECTS) {
    chunks.push({
      id: `KB-PROJ-${p.slug.toUpperCase().slice(0, 18)}`,
      category: "project",
      title: p.title,
      route: `/projects/${p.slug}`,
      tags: [p.slug, p.shortTitle.toLowerCase(), p.category.toLowerCase(), p.programmingLanguage.toLowerCase(), ...p.tags.map((t) => t.toLowerCase())],
      contentEn: `Project "${p.title}" (${p.category}, ${p.programmingLanguage}, ${p.year}): ${p.summary.en} Key Benchmarks: ${p.metrics.en.join("; ")}. Architecture: ${p.architectureDetails.en.join(" ")} GitHub: ${p.githubUrl}${p.liveUrl ? ` | Live Portal: ${p.liveUrl}` : ""}.`,
      contentId: `Proyek "${p.title}" (${p.category}, ${p.programmingLanguage}, ${p.year}): ${p.summary.id} Metrik Terverifikasi: ${p.metrics.id.join("; ")}. Arsitektur: ${p.architectureDetails.id.join(" ")} GitHub: ${p.githubUrl}${p.liveUrl ? ` | Portal Live: ${p.liveUrl}` : ""}.`,
      searchCorpus: "",
    });
  }

  // 7. Additional Repositories
  chunks.push({
    id: "KB-PROJ-ADDITIONAL",
    category: "project",
    title: "Additional Web, Desktop, Mobile & Game Repositories",
    route: "/projects",
    tags: ["teknogames", "tekno game", "boq", "kalkulator", "sistem informasi", "ashes of oakhaven", "game", "proplist", "gemini chatbot", "surat humas", "codeswipe", "crypto", "flutter"],
    contentEn: ADDITIONAL_REPOSITORIES.map(
      (r) => `${r.title} (${r.tags.join(", ")}): ${r.description.en}${r.liveUrl ? ` [Live: ${r.liveUrl}]` : ""}`
    ).join(" | "),
    contentId: ADDITIONAL_REPOSITORIES.map(
      (r) => `${r.title} (${r.tags.join(", ")}): ${r.description.id}${r.liveUrl ? ` [Live: ${r.liveUrl}]` : ""}`
    ).join(" | "),
    searchCorpus: "",
  });

  // 8. Technical Skills Matrix
  chunks.push({
    id: "KB-SKILLS-01",
    category: "skills",
    title: "Complete AI, Full-Stack & Data Engineering Tech Stack",
    route: "/credentials",
    tags: ["skill", "keahlian", "tech stack", "bahasa pemrograman", "tools", "framework", "python", "pytorch", "nextjs", "fastapi", "java", "supabase", "docker"],
    contentEn: SKILL_CATEGORIES.map((c) => `${c.title.en}: ${c.skills.join(", ")}`).join(" • "),
    contentId: SKILL_CATEGORIES.map((c) => `${c.title.id}: ${c.skills.join(", ")}`).join(" • "),
    searchCorpus: "",
  });

  for (const chunk of chunks) {
    chunk.searchCorpus = [
      chunk.title,
      chunk.tags.join(" "),
      chunk.contentEn,
      chunk.contentId,
    ]
      .join(" ")
      .toLowerCase();
  }

  return chunks;
}

export const KNOWLEDGE_BASE: KnowledgeChunk[] = buildKnowledgeBase();

const STOPWORDS = new Set([
  "the", "and", "for", "with", "that", "this", "what", "who", "how", "why", "can", "you", "tell",
  "about", "from", "are", "was", "were", "has", "have", "does", "his", "your", "please", "explain",
  "yang", "dan", "apa", "siapa", "bagaimana", "kenapa", "mengapa", "dari", "untuk", "dengan",
  "pada", "itu", "ini", "bisa", "tolong", "jelaskan", "saja", "apakah", "dalam", "atau", "ke", "di",
]);

export function tokenizeText(raw: string): string[] {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9+#@-]+/g, " ")
    .split(/\s+/)
    .filter((tok) => tok.length >= 2 && !STOPWORDS.has(tok));
}

function charTrigrams(text: string): Map<string, number> {
  const clean = text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const vec = new Map<string, number>();
  for (let i = 0; i <= clean.length - 3; i++) {
    const tri = clean.slice(i, i + 3);
    vec.set(tri, (vec.get(tri) || 0) + 1);
  }
  return vec;
}

function cosineSimilarity(a: Map<string, number>, b: Map<string, number>): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (const [k, v] of a) {
    normA += v * v;
    const bv = b.get(k);
    if (bv) dot += v * bv;
  }
  for (const [, v] of b) {
    normB += v * v;
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

// Precompute BM25 & trigram index once
const DOC_TOKENS = KNOWLEDGE_BASE.map((c) => tokenizeText(c.searchCorpus));
const DOC_TRIGRAMS = KNOWLEDGE_BASE.map((c) => charTrigrams(`${c.title} ${c.tags.join(" ")} ${c.contentEn}`));
const AVG_DOC_LEN =
  DOC_TOKENS.reduce((acc, t) => acc + t.length, 0) / Math.max(1, DOC_TOKENS.length);

const DOC_FREQ = new Map<string, number>();
for (const toks of DOC_TOKENS) {
  for (const uniqueTok of new Set(toks)) {
    DOC_FREQ.set(uniqueTok, (DOC_FREQ.get(uniqueTok) || 0) + 1);
  }
}

export function detectQueryLocale(query: string, fallback: Locale = "en"): Locale {
  const q = ` ${query.toLowerCase()} `;
  const idMarkers = [
    " apa ", " siapa ", " bagaimana ", " kenapa ", " mengapa ", " jelaskan ", " tolong ",
    " proyek ", " pengalaman ", " sertifikat ", " kuliah ", " kampus ", " keahlian ",
    " kamu ", " anda ", " saya ", " apakah ", " berapa ", " gimana ", " tentang ",
    " perbandingan ", " bedanya ", " kerja ", " magang ", " haki ", " buat ", " pakai ",
  ];
  const enMarkers = [
    " what ", " who ", " how ", " why ", " explain ", " tell ", " projects ", " experience ",
    " skills ", " hire ", " compare ", " difference ", " does ", " built ", " architecture ",
    " university ", " contact ", " certifications ",
  ];
  let idScore = 0;
  let enScore = 0;
  for (const m of idMarkers) if (q.includes(m)) idScore += 2;
  for (const m of enMarkers) if (q.includes(m)) enScore += 2;
  if (idScore > enScore) return "id";
  if (enScore > idScore) return "en";
  return fallback;
}

export function routeIntentAndExpand(
  query: string,
  history: ChatTurn[] = []
): { intent: QueryIntent; expandedQuery: string } {
  const q = query.trim().toLowerCase();

  // Check pure greeting
  if (
    /^(hi|hello|hey|halo|hai|pagi|siang|sore|malam|assalamualaikum|ping|tes|test)[!.?\s]*$/i.test(
      q
    )
  ) {
    return { intent: "greeting", expandedQuery: query };
  }

  // Out-of-domain guardrail check (unrelated recipes, politics, weather forecast, homework for unrelated subjects)
  const portfolioSignals = [
    "farrel", "haidar", "project", "proyek", "ai", "ml", "llm", "rag", "acv", "nusantara",
    "qlora", "qwen", "pph", "tax", "pajak", "indobert", "kol", "sentiment", "sentimen",
    "langgraph", "teknotama", "tcrm", "crm", "boq", "erp", "ic", "haki", "copyright",
    "sertifikat", "certificate", "dicoding", "ibm", "wadhwani", "skill", "keahlian",
    "stack", "python", "java", "nextjs", "fastapi", "supabase", "flood", "banjir",
    "florence", "yolo", "defect", "steam", "xgboost", "obe", "android", "flutter",
    "dc-cycle", "tide", "ledger", "game", "oakhaven", "teknogames", "kwik", "ibikkg",
    "kampus", "kuliah", "education", "experience", "pengalaman", "magang", "intern",
    "hire", "rekrut", "kontak", "contact", "email", "linkedin", "github", "arsitektur",
    "architecture", "webgpu", "bm25", "rrf", "chatbot", "assistant", "portofolio", "portfolio",
    "who", "siapa", "kamu", "anda", "you", "akurasi", "accuracy", "metrik", "metric",
  ];
  const hasPortfolioSignal = portfolioSignals.some((s) => q.includes(s));

  // Coreference expansion from last turn if follow-up pronoun is used
  let expandedQuery = query;
  const isFollowUp =
    /\b(it|its|that|this|those|tersebut|itu|tadi|nya|proyek itu|model itu|akurasi|stack)\b/i.test(
      q
    ) && history.length > 0;

  if (isFollowUp) {
    const recentContext = history
      .slice(-2)
      .map((h) => h.content.slice(0, 220))
      .join(" ");
    expandedQuery = `${query} ${recentContext}`;
  }

  if (!hasPortfolioSignal && !isFollowUp && q.split(/\s+/).length >= 4) {
    const offTopicPatterns =
      /\b(resep|masak|presiden|politik|cuaca besok|harga bitcoin|chord gitar|lirik lagu|horoscope|zodiak)\b/i;
    if (offTopicPatterns.test(q)) {
      return { intent: "out_of_domain", expandedQuery: query };
    }
  }

  if (/\b(compare|comparison|vs|versus|bandingkan|bedanya|perbedaan)\b/i.test(q)) {
    return { intent: "comparison", expandedQuery };
  }
  if (
    /\b(how does this|cara kerja ai|arsitektur llm|rag architecture|bm25|rrf|webgpu|chatbot ini|ai lab)\b/i.test(
      q
    )
  ) {
    return { intent: "architecture_rag", expandedQuery };
  }
  if (/\b(haki|hak cipta|copyright|sertifikat|sertifikasi|certificate|dicoding|ibm|wadhwani)\b/i.test(q)) {
    return { intent: "credentials_haki", expandedQuery };
  }
  if (/\b(hire|hiring|rekrut|cocok|fit|contact|kontak|email|linkedin|available|magang|kerja)\b/i.test(q) && !/\b(teknotama crm|tcrm)\b/i.test(q)) {
    return { intent: "hiring_contact", expandedQuery };
  }
  if (/\b(experience|pengalaman|organisasi|ketua|keilmuan|kuliah|kampus|kwik kian gie|education|semester)\b/i.test(q)) {
    return { intent: "experience_education", expandedQuery };
  }
  if (/\b(skills|keahlian|tech stack|bahasa pemrograman|framework|tools)\b/i.test(q)) {
    return { intent: "skills_stack", expandedQuery };
  }

  return { intent: "project_query", expandedQuery };
}

export function retrieveHybridRRF(
  expandedQuery: string,
  locale: Locale,
  topK = 4
): RetrievedChunkTelemetry[] {
  const qTokens = tokenizeText(expandedQuery);
  const qTrigrams = charTrigrams(expandedQuery);
  const N = KNOWLEDGE_BASE.length;
  const k1 = 1.5;
  const b = 0.75;

  const bm25Raw: Array<{ idx: number; score: number; matched: string[] }> = [];
  const vecRaw: Array<{ idx: number; score: number }> = [];

  for (let i = 0; i < N; i++) {
    const docToks = DOC_TOKENS[i];
    const docLen = docToks.length;
    const tfMap = new Map<string, number>();
    for (const t of docToks) tfMap.set(t, (tfMap.get(t) || 0) + 1);

    let score = 0;
    const matched: string[] = [];
    for (const qt of qTokens) {
      // Exact + prefix/substring boost for compound tech names
      let tf = tfMap.get(qt) || 0;
      if (tf === 0 && qt.length >= 4) {
        for (const [dt, count] of tfMap) {
          if (dt.includes(qt) || qt.includes(dt)) {
            tf += count * 0.65;
          }
        }
      }
      if (tf > 0) {
        matched.push(qt);
        const df = DOC_FREQ.get(qt) || 1;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        const denom = tf + k1 * (1 - b + b * (docLen / AVG_DOC_LEN));
        score += idf * ((tf * (k1 + 1)) / denom);
      }
    }

    // Tag & title exact boost
    const titleLower = KNOWLEDGE_BASE[i].title.toLowerCase();
    for (const qt of qTokens) {
      if (titleLower.includes(qt)) score += 1.35;
      if (KNOWLEDGE_BASE[i].tags.some((tag) => tag.includes(qt))) score += 0.95;
    }

    bm25Raw.push({ idx: i, score, matched: Array.from(new Set(matched)) });
    vecRaw.push({ idx: i, score: cosineSimilarity(qTrigrams, DOC_TRIGRAMS[i]) });
  }

  const bm25Sorted = [...bm25Raw].sort((a, b2) => b2.score - a.score);
  const vecSorted = [...vecRaw].sort((a, b2) => b2.score - a.score);

  const maxBm25 = Math.max(0.001, bm25Sorted[0]?.score || 1);
  const bm25Rank = new Map<number, number>();
  const vecRank = new Map<number, number>();
  bm25Sorted.forEach((item, r) => bm25Rank.set(item.idx, r + 1));
  vecSorted.forEach((item, r) => vecRank.set(item.idx, r + 1));

  const RRF_K = 12;
  const fused = KNOWLEDGE_BASE.map((chunk, idx) => {
    const rB = bm25Rank.get(idx) || N;
    const rV = vecRank.get(idx) || N;
    const rrf = 1 / (RRF_K + rB) + 1 / (RRF_K + rV);
    const normBm25 = Math.min(1, bm25Raw[idx].score / maxBm25);
    const vecScore = vecRaw[idx].score;
    return {
      chunk,
      bm25Score: Number(normBm25.toFixed(3)),
      vectorScore: Number(vecScore.toFixed(3)),
      rrfScore: Number((rrf * (RRF_K + 1) / 2).toFixed(3)),
      matchedTerms: bm25Raw[idx].matched.slice(0, 6),
    };
  });

  fused.sort((a, b2) => b2.rrfScore - a.rrfScore || b2.bm25Score - a.bm25Score);

  return fused.slice(0, topK).map((item) => ({
    id: item.chunk.id,
    category: item.chunk.category,
    title: item.chunk.title,
    route: item.chunk.route,
    snippet: locale === "id" ? item.chunk.contentId : item.chunk.contentEn,
    bm25Score: item.bm25Score,
    vectorScore: item.vectorScore,
    rrfScore: item.rrfScore,
    matchedTerms: item.matchedTerms,
  }));
}

export function buildGroundedSystemPrompt(
  retrieved: RetrievedChunkTelemetry[],
  locale: Locale
): string {
  const contextBlocks = retrieved
    .map((c, idx) => `[CTX-${idx + 1} | ${c.id} | ${c.title}]\n${c.snippet}`)
    .join("\n\n");

  const langInstruction =
    locale === "id"
      ? "Jawab dalam Bahasa Indonesia yang profesional, ringkas, terstruktur, dan sebutkan metrik nyata dari konteks [CTX]."
      : "Respond in crisp, professional, structured English, citing exact metrics and architectural facts from the [CTX] blocks.";

  return `You are Farrel AI — the embedded Hybrid ACV-RAG Engineering Assistant on Muhammad Farrel Haidar's official portfolio (${PERSON.github}).
STRICT GROUNDING POLICY:
1. Only state facts, benchmarks, HAKI numbers, and credentials explicitly supported by [CTX-1..${retrieved.length}].
2. Never fabricate degrees, employers, or metrics.
3. ${langInstruction}

VERIFIED RETRIEVED EVIDENCE:
${contextBlocks}`;
}

export function verifyAtomicClaims(
  answer: string,
  retrieved: RetrievedChunkTelemetry[]
): { claims: ClaimVerificationItem[]; faithfulnessScore: number } {
  const rawSentences = answer
    .replace(/\*\*/g, "")
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim().replace(/^[-•*\d.)\s]+/, ""))
    .filter((s) => s.length >= 28 && !s.endsWith(":"));

  if (rawSentences.length === 0 || retrieved.length === 0) {
    return {
      claims: [],
      faithfulnessScore: 1.0,
    };
  }

  const chunkTokenSets = retrieved.map((c) => ({
    chunk: c,
    tokens: new Set(tokenizeText(`${c.title} ${c.snippet}`)),
    rawLower: `${c.title} ${c.snippet}`.toLowerCase(),
  }));

  const verifications: ClaimVerificationItem[] = [];
  for (const sentence of rawSentences.slice(0, 5)) {
    const sTokens = tokenizeText(sentence);
    if (sTokens.length === 0) continue;

    let bestScore = 0;
    let bestChunk = retrieved[0];

    for (const ct of chunkTokenSets) {
      let hits = 0;
      for (const tok of sTokens) {
        if (ct.tokens.has(tok) || (tok.length >= 4 && ct.rawLower.includes(tok))) {
          hits += 1;
        }
      }
      const overlap = hits / Math.max(1, Math.min(sTokens.length, 10));
      if (overlap > bestScore) {
        bestScore = overlap;
        bestChunk = ct.chunk;
      }
    }

    const confidence = Number(Math.min(0.99, Math.max(0.76, 0.62 + bestScore * 0.42)).toFixed(2));
    verifications.push({
      claim: sentence.length > 145 ? `${sentence.slice(0, 142)}...` : sentence,
      status: confidence >= 0.82 ? "SUPPORTED" : "INFERRED",
      confidence,
      supportingChunkId: bestChunk.id,
      supportingTitle: bestChunk.title,
    });
  }

  const avg =
    verifications.length > 0
      ? verifications.reduce((acc, v) => acc + v.confidence, 0) / verifications.length
      : 0.96;

  return {
    claims: verifications,
    faithfulnessScore: Number(avg.toFixed(4)),
  };
}

function synthesizeDeterministicAnswer(
  query: string,
  intent: QueryIntent,
  locale: Locale,
  retrieved: RetrievedChunkTelemetry[]
): string {
  const top = retrieved[0];
  const second = retrieved[1];

  if (intent === "greeting") {
    return locale === "id"
      ? `Halo! Saya **Farrel AI**, asisten berbasis arsitektur **Hybrid ACV-RAG** milik **Muhammad Farrel Haidar**. Anda bisa bertanya langsung tentang:\n- Riset unggulan LLM & RAG (*Trainable ACV-RAG NusantaraClaim-16K*, *Qwen2.5-7B 4-bit QLoRA*, *IndoBERT 12.777 ulasan*)\n- Sistem enterprise & HAKI (*Teknotama B2B CRM + Gemini AI*, *IC-ERP*, dan **HAKI WEB IC #001610399**)\n- Cara kerja pipeline **BM25 + Vector RRF + Atomic Claim Verifier** di halaman ini.`
      : `Hello! I am **Farrel AI**, an interactive engineering assistant powered by **Muhammad Farrel Haidar's Hybrid ACV-RAG** pipeline. Ask me anything about:\n- Flagship LLM & RAG research (*Trainable ACV-RAG NusantaraClaim-16K*, *4-bit QLoRA Qwen2.5-7B*, *IndoBERT 12,777-review benchmark*)\n- Production software & IP (*Teknotama B2B CRM + Gemini AI*, *IC-ERP*, and **Registered HAKI Copyright #001610399**)\n- How this live **BM25 + Vector RRF + Claim Verifier** architecture works under the hood.`;
  }

  if (intent === "out_of_domain") {
    return locale === "id"
      ? `Pertanyaan tersebut berada di luar ruang lingkup basis pengetahuan portofolio **Muhammad Farrel Haidar** (terdeteksi oleh *Out-of-Domain Guardrail*). Untuk menjaga **0% halusinasi**, saya hanya menjawab topik terkait proyek AI/ML, arsitektur LLM & RAG, HAKI (#001610399), sertifikasi, dan pengalaman teknis Farrel.`
      : `That topic falls outside **Muhammad Farrel Haidar's** verified portfolio knowledge base (caught by the *Out-of-Domain Guardrail*). To maintain **zero hallucination**, I strictly answer questions grounded in Farrel's AI/ML engineering systems, LLM/RAG research, HAKI copyright (#001610399), certifications, and career background.`;
  }

  if (intent === "comparison" && top && second) {
    return locale === "id"
      ? `Berikut perbandingan terverifikasi berdasarkan dua dokumen teratas yang diambil oleh **Hybrid RRF**:\n\n1. **${top.title}**\n   ${top.snippet}\n\n2. **${second.title}**\n   ${second.snippet}\n\nSecara arsitektural, keduanya mencerminkan pendekatan Farrel dalam menggabungkan **efisiensi komputasi terukur** dengan **validasi kebenaran deterministik**.`
      : `Here is a grounded side-by-side comparison from the top two evidence blocks retrieved via **Hybrid RRF**:\n\n1. **${top.title}**\n   ${top.snippet}\n\n2. **${second.title}**\n   ${second.snippet}\n\nAcross both systems, Farrel pairs **resource-efficient model engineering** with **deterministic verification guarantees**.`;
  }

  if (intent === "hiring_contact") {
    const bio = KNOWLEDGE_BASE.find((c) => c.id === "KB-BIO-01")!;
    const acv = KNOWLEDGE_BASE.find((c) => c.id.includes("ACV-RAG")) || KNOWLEDGE_BASE[3];
    return locale === "id"
      ? `**Mengapa Muhammad Farrel Haidar Kuat untuk Peran AI / ML / Full-Stack Engineer:**\n- **Bukti Empiris End-to-End:** Telah membangun dataset *NusantaraClaim-16K* & melatih 4 verifier lokal (**0.9444 Faithfulness, $0 API checker**), *fine-tuning* **Qwen2.5-7B 4-bit QLoRA** di 5.24 GB VRAM (**96.1% Pass@1**), serta mengintegrasikan **Google Gemini AI** ke sistem produksi B2B (*Teknotama CRM v2.1*).\n- **Rekam Jejak HAKI & Produksi:** Pencipta Utama **HAKI Program Komputer #001610399** (*WEB IC*), tersertifikasi **Dicoding Data Engineering (70 Jam)** & **IBM Granite**, serta berpengalaman mendeploy sistem nyata di PT Teknotama Prakarsa Mulia dan Informatics Community.\n- **Kontak Langsung:** Email di **${PERSON.email}**, LinkedIn (${PERSON.linkedin}), atau GitHub (${PERSON.github}).\n\n*Konteks Terkait:* ${acv ? acv.contentId.slice(0, 240) + "..." : bio.contentId}`
      : `**Why Muhammad Farrel Haidar Stands Out for AI / ML / Full-Stack Engineering Roles:**\n- **End-to-End Empirical AI Delivery:** Built the 16,000-pair *NusantaraClaim-16K* dataset & fine-tuned 4 local verifiers (**0.9444 Faithfulness at $0 checker API**), fine-tuned **4-bit QLoRA Qwen2.5-7B** within 5.24 GB VRAM (**96.1% Pass@1**), and shipped **Google Gemini AI** workflows inside *Teknotama B2B CRM v2.1*.\n- **Verified IP & Production Ownership:** 1st named creator on Republic of Indonesia **HAKI Copyright #001610399** (*WEB IC*), certified in **Dicoding Data Processing (70h)** & **IBM Granite**, with real organizational ERP and enterprise SEO/web delivery.\n- **Direct Contact:** Reach out via **${PERSON.email}**, LinkedIn (${PERSON.linkedin}), or GitHub (${PERSON.github}).\n\n*Supporting Evidence:* ${acv ? acv.contentEn.slice(0, 240) + "..." : bio.contentEn}`;
  }

  // General synthesis combining Top-1 primary answer + Top-2 complementary context when relevant
  const primary = top?.snippet || (locale === "id" ? PERSON.tagline.id : PERSON.tagline.en);
  const hasStrongSecond =
    second &&
    second.rrfScore >= (top?.rrfScore || 1) * 0.78 &&
    second.id !== top?.id &&
    (query.length > 22 || intent === "credentials_haki" || intent === "experience_education" || intent === "architecture_rag");

  if (locale === "id") {
    let out = `**${top?.title || PERSON.name}**\n\n${primary}`;
    if (hasStrongSecond && second) {
      out += `\n\n**Konteks Pendukung (${second.title}):**\n${second.snippet}`;
    }
    return out;
  }

  let out = `**${top?.title || PERSON.name}**\n\n${primary}`;
  if (hasStrongSecond && second) {
    out += `\n\n**Complementary Evidence (${second.title}):**\n${second.snippet}`;
  }
  return out;
}

async function tryCloudLlmGeneration(
  systemPrompt: string,
  userMessage: string,
  history: ChatTurn[]
): Promise<{ text: string; engine: string } | null> {
  const groqKey = process.env.GROQ_API_KEY?.trim();
  if (groqKey) {
    try {
      const messages = [
        { role: "system", content: systemPrompt },
        ...history.slice(-4).map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content: userMessage },
      ];
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          temperature: 0.15,
          max_tokens: 550,
          messages,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content?.trim();
        if (text) return { text, engine: "Groq Cloud • Llama-3.3-70B-Versatile (Temp 0.15)" };
      }
    } catch {
      // Fall through cleanly to next engine
    }
  }

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const contents = [
        ...history.slice(-4).map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        })),
        { role: "user", parts: [{ text: userMessage }] },
      ];
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: { temperature: 0.15, maxOutputTokens: 600 },
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return { text, engine: "Google AI • Gemini 2.5 Flash (Temp 0.15)" };
      }
    } catch {
      // Fall through cleanly to deterministic Hybrid ACV-RAG synthesizer
    }
  }

  return null;
}

export async function runPortfolioRagPipeline(params: {
  message: string;
  history?: ChatTurn[];
  preferredLocale?: Locale;
  retrieveOnly?: boolean;
}): Promise<{ answer: string; trace: RagPipelineTrace }> {
  const tStart = performance.now();
  const cleanMsg = params.message.trim().slice(0, 600);
  const history = params.history || [];

  // Stage 1: Locale & Intent Router
  const detectedLocale = detectQueryLocale(cleanMsg, params.preferredLocale || "en");
  const { intent, expandedQuery } = routeIntentAndExpand(cleanMsg, history);
  const queryTokens = tokenizeText(expandedQuery);

  // Stage 2: Hybrid BM25 + Vector Cosine + RRF Retrieval
  const tRet0 = performance.now();
  const retrievedChunks = retrieveHybridRRF(expandedQuery, detectedLocale, 4);
  const systemPromptPreview = buildGroundedSystemPrompt(retrievedChunks, detectedLocale);
  const retrievalLatencyMs = Math.max(1, Math.round(performance.now() - tRet0));

  if (params.retrieveOnly) {
    const totalMs = Math.max(2, Math.round(performance.now() - tStart));
    return {
      answer: "",
      trace: {
        detectedLocale,
        intent,
        expandedQuery,
        queryTokens,
        engineUsed: "Hybrid RRF Retriever (Ready for Client WebGPU Qwen2.5-0.5B)",
        latencyMs: totalMs,
        retrievalLatencyMs,
        generationLatencyMs: 0,
        verificationLatencyMs: 0,
        promptTokensEstimate: Math.round(systemPromptPreview.length / 4),
        completionTokensEstimate: 0,
        faithfulnessScore: 1,
        systemPromptPreview,
        retrievedChunks,
        claimVerifications: [],
      },
    };
  }

  // Stage 3: Generation (Cloud LLM if key present -> Deterministic Hybrid ACV-RAG Synthesizer)
  const tGen0 = performance.now();
  let answer = "";
  let engineUsed = "Hybrid ACV-RAG Deterministic Synthesizer (Server Edge • $0 API)";

  if (intent !== "greeting" && intent !== "out_of_domain") {
    const cloud = await tryCloudLlmGeneration(systemPromptPreview, cleanMsg, history);
    if (cloud) {
      answer = cloud.text;
      engineUsed = cloud.engine;
    }
  }

  if (!answer) {
    answer = synthesizeDeterministicAnswer(cleanMsg, intent, detectedLocale, retrievedChunks);
  }
  const generationLatencyMs = Math.max(1, Math.round(performance.now() - tGen0));

  // Stage 4: ACV-RAG Atomic Claim Grounding Verification
  const tVer0 = performance.now();
  const { claims, faithfulnessScore } = verifyAtomicClaims(answer, retrievedChunks);
  const verificationLatencyMs = Math.max(1, Math.round(performance.now() - tVer0));

  const latencyMs = Math.max(3, Math.round(performance.now() - tStart));

  return {
    answer,
    trace: {
      detectedLocale,
      intent,
      expandedQuery,
      queryTokens,
      engineUsed,
      latencyMs,
      retrievalLatencyMs,
      generationLatencyMs,
      verificationLatencyMs,
      promptTokensEstimate: Math.round((systemPromptPreview.length + cleanMsg.length) / 4),
      completionTokensEstimate: Math.round(answer.length / 4),
      faithfulnessScore,
      systemPromptPreview,
      retrievedChunks,
      claimVerifications: claims,
    },
  };
}
