export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://muhammadfarrelhaidar.vercel.app";

export const PERSON = {
  name: "Muhammad Farrel Haidar",
  shortName: "Farrel Haidar",
  handle: "Farrel4411l",
  role: "AI & Machine Learning Engineer",
  headline: "AI & Machine Learning Engineer • Data Analyst • Full-Stack Developer",
  tagline:
    "Informatics Engineering undergraduate specializing in LLM Fine-Tuning (QLoRA), Multi-Agent RAG, Empirical NLP & Computer Vision, and full-stack AI systems.",
  email: "muhammadfarrelhaidar@gmail.com",
  github: "https://github.com/Farrel4411l",
  linkedin: "https://www.linkedin.com/in/muhammad-farrel-haidar-69364238a",
  avatar: "https://muhammadfarrelhaidar.vercel.app/brand-icon-512.png",
  heroImage: "https://muhammadfarrelhaidar.vercel.app/brand-visual.jpg",
  location: {
    city: "Jakarta",
    country: "Indonesia",
    countryCode: "ID",
  },
  education: {
    degree: "Bachelor of Informatics Engineering",
    institution: "Institut Bisnis dan Informatika Kwik Kian Gie",
    institutionAlt: "Kwik Kian Gie School of Business",
    period: "2024 – Expected 2028",
    semester: "Semester 5 (Batch 2024)",
    coursework: [
      "Artificial Intelligence",
      "Relational Database Design",
      "Data Manipulation",
    ],
  },
  sameAs: [
    "https://github.com/Farrel4411l",
    "https://www.linkedin.com/in/muhammad-farrel-haidar-69364238a",
  ],
  keywords: [
    "Muhammad Farrel Haidar",
    "Farrel Haidar",
    "Farrel4411l",
    "AI Engineer Indonesia",
    "Machine Learning Engineer Jakarta",
    "Informatics Engineering Kwik Kian Gie",
    "Institut Bisnis dan Informatika Kwik Kian Gie",
    "LLM Fine-Tuning QLoRA",
    "Multi-Agent RAG LangGraph",
    "IndoBERT Sentiment Analysis",
    "Data Analyst Portfolio",
    "Full-Stack AI Developer",
    "Next.js FastAPI Portfolio",
  ],
} as const;

export type ProjectCategory =
  | "AI & LLM"
  | "ML & Computer Vision"
  | "Full-Stack & CleanTech"
  | "Mobile & Interactive";

export interface FeaturedProject {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  featuredBadge?: string;
  year: string;
  summary: string;
  architectureDetails: string[];
  metrics: string[];
  headlineMetric: string;
  tags: string[];
  programmingLanguage: string;
  githubUrl: string;
  liveUrl?: string;
  accent: "blue" | "purple" | "emerald" | "cyan" | "rose" | "amber";
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "slm-tax-unit-test-automation",
    title: "Fine-Tuned SLM & Deterministic RAG for Tax Compliance Automation",
    shortTitle: "QLoRA SLM & Tax RAG Engine",
    category: "AI & LLM",
    featuredBadge: "Flagship Research",
    year: "2026",
    summary:
      "Case study & production system fine-tuning Qwen2.5-7B-Instruct with 4-bit QLoRA (5.24 GB VRAM budget) and pairing it with a deterministic Hybrid Search RAG Orchestrator to generate Indonesian PPh 21 statutory tax compliance code and automated Pytest suites with zero cloud data leakage.",
    architectureDetails: [
      "Localized Qwen2.5-7B-Instruct via 4-bit NF4 QLoRA (PEFT) within 5.24 GB VRAM for private, on-premise edge execution, plus Llama-3 8B experiments.",
      "Engineered a GPT-4o-mini synthetic corpus injected with deterministic statutory ground-truth tables (PPh 21 TER) and Data Blending regularization to prevent catastrophic forgetting.",
      "Built an offline Hybrid Search RAG pipeline combining BM25 lexical search, BGE-M3 dense embeddings, Reciprocal Rank Fusion (RRF), and BGE-Reranker-v2-m3 with an algorithmic tax calculator.",
    ],
    metrics: [
      "96.1% Pass@1 functional correctness (up from 91.8% baseline)",
      "96.0% Recall@3 & Recall@5 on the 50-question gold tax dataset",
      "100% AST syntax retention via Python ast.parse & 0.00% N-gram leakage",
      "5.24 GB VRAM footprint for offline local inference",
    ],
    headlineMetric: "96.1% Pass@1 • 96.0% Recall@3 • 100% AST Valid",
    tags: ["Qwen2.5-7B", "QLoRA", "Hybrid RAG", "BM25 + BGE-M3", "Pytest", "Streamlit"],
    programmingLanguage: "Python",
    githubUrl:
      "https://github.com/Farrel4411l/Small-Language-Models-for-Python-Unit-Test-Automation",
    accent: "purple",
  },
  {
    slug: "multi-agent-rag-article-writer",
    title: "Multi-Agent RAG Framework for Hallucination Mitigation",
    shortTitle: "Multi-Agent RAG Editorial AI",
    category: "AI & LLM",
    featuredBadge: "Scopus-Target Research",
    year: "2026",
    summary:
      "Multi-agent orchestration framework built with LangGraph and PostgreSQL + pgvector that coordinates Researcher, Writer, and Fact-Checker Reviewer agents to eliminate LLM hallucinations in verified Indonesian article generation.",
    architectureDetails: [
      "Designed a 3-agent cyclic workflow (Researcher -> Writer -> Reviewer) with deterministic temperature=0.0 verification and automated draft rejection loops.",
      "Integrated PostgreSQL + pgvector semantic retrieval, live news/scholar context grounding, automated daily editorial pipelines, and DOCX export (Travelista AI Editorial).",
      "Implemented an ablation study harness comparing Zero-Shot Baseline, Baseline RAG, and Proposed Multi-Agent RAG using RAGAS Faithfulness and LLM-as-a-Judge confusion matrices.",
    ],
    metrics: [
      "Multi-model agent routing across Gemini, Groq Qwen/GPT-OSS, and Cohere",
      "Separated GPT-4o LLM-as-a-Judge evaluation & RAGAS Faithfulness scoring",
      "Docker & DevContainer reproducible research pipeline with CSV metric logging",
    ],
    headlineMetric: "LangGraph 3-Agent Cyclic Fact-Checker • pgvector + RAGAS",
    tags: ["LangGraph", "Multi-Agent AI", "pgvector", "PostgreSQL", "RAGAS", "Docker"],
    programmingLanguage: "Python",
    githubUrl: "https://github.com/Farrel4411l/GenAI-trusted-article-writer",
    accent: "blue",
  },
  {
    slug: "kol-sentiment-indobert-dss",
    title: "AI PR & KOL Specialist DSS & IndoBERT NLP Benchmark",
    shortTitle: "IndoBERT NLP & KOL DSS",
    category: "AI & LLM",
    featuredBadge: "Empirical NLP Study",
    year: "2026",
    summary:
      "Unified FastAPI + Streamlit Decision Support System for Public Relations & KOL management paired with a Scopus-targeted empirical study solving 'Neutral Collapse' in colloquial Indonesian e-commerce customer reviews.",
    architectureDetails: [
      "Curated 12,777 cleaned reviews (from 16,000 raw Google Play Store samples across Tokopedia, Shopee, Lazada, and Bukalapak) using a 150+ slang lexicon and dual-annotator validation.",
      "Benchmarked TF-IDF + SMOTE Random Forest and XGBoost against fine-tuned IndoBERT and IndoBERTweet trained with Class-Weighted Cross-Entropy Loss.",
      "Built a full-stack DSS backend in FastAPI combining live review scraping, Random Forest KOL budget estimation, ChromaDB marketing psychology RAG, and automated campaign brief generation.",
    ],
    metrics: [
      "65.26% accuracy, 61.76% Macro-F1 & 0.8055 ROC-AUC (IndoBERT-base)",
      "40.73% Neutral F1 (+22.34 pp over XGBoost; McNemar χ² = 78.64, p < 0.0001)",
      "Cohen's κ = 0.8662 inter-annotator agreement across 300 stratified samples",
    ],
    headlineMetric: "12,777 Reviews • +22.34 pp Neutral F1 • κ = 0.8662",
    tags: ["IndoBERT", "FastAPI", "ChromaDB RAG", "XGBoost", "Streamlit", "PyTorch"],
    programmingLanguage: "Python",
    githubUrl:
      "https://github.com/Farrel4411l/Social-media-sentiment-analysist-and-KOL-specialist",
    accent: "rose",
  },
  {
    slug: "dc-cycle-circularity",
    title: "DC-Cycle — Data Center Circularity & Rare-Earth Traceability",
    shortTitle: "DC-Cycle Control Plane",
    category: "Full-Stack & CleanTech",
    featuredBadge: "Enterprise Control Plane",
    year: "2026",
    summary:
      "B2B circularity control plane connecting hyperscale data center operators with vetted refurbishers and NdFeB rare-earth recovery partners, enforcing NIST SP 800-88 wipe gates and cryptographic custody verification.",
    architectureDetails: [
      "Engineered FastAPI + SQLite REST backend and React 18 + TypeScript + Recharts dashboard with 4 executive control-plane modules and live ESG certificate export.",
      "Implemented non-destructive value-stream triage splitting decommissioned servers/GPUs/HDDs into 45% reuse, 50% material & NdFeB recovery, and 5% certified residue (0% landfill).",
      "Built an automated mass-balance anti-dumping engine (<= 0.5 kg discrepancy tolerance triggering HTTP 422 & payout freeze) backed by a SHA-256 hash-chained custody ledger.",
    ],
    metrics: [
      "95% circularity / 0% landfill workflow avoiding 2.775 tCO2e/ton",
      "4.0 kg NdFeB magnet recovery per ton (~30% energy savings vs. primary mining)",
      "End-to-end SHA-256 custody hash verification & anti-dumping payout lock",
    ],
    headlineMetric: "NIST 800-88 Gate • SHA-256 Ledger • 95% Circularity",
    tags: ["FastAPI", "React 18", "TypeScript", "SHA-256", "Recharts", "SQLite"],
    programmingLanguage: "TypeScript & Python",
    githubUrl: "https://github.com/Farrel4411l/DC-Cycle",
    accent: "emerald",
  },
  {
    slug: "tide-ledger-coastal-mrv",
    title: "TideLedger — Coastal Plastic Digital MRV & Credit Platform",
    shortTitle: "TideLedger Digital MRV",
    category: "Full-Stack & CleanTech",
    year: "2026",
    summary:
      "End-to-end CleanTech platform for Indonesian Ocean-Bound Plastic (OBP) recovery, featuring anti-fraud Digital MRV geofencing, SHA-256 hash-chained credit retirement, and consumer QR packaging passports.",
    architectureDetails: [
      "Built Digital MRV validation engine in FastAPI verifying Indonesian coastal GPS geofences (<= 50 km from hubs/coastline), 18+ collector NIK KYC, and photo SHA-256 fingerprints.",
      "Designed atomic SQLite credit retirement locks preventing double-counting via HTTP 409 Conflict guards alongside an interactive WGS84 SVG Indonesia Archipelago hub map.",
      "Added standalone /passport/{batch_id} scannable QR routes, printable ESG certificates, and a 3-year SBMC financial & community wage impact simulator.",
    ],
    metrics: [
      "Automated Pytest fraud & double-counting test suite across all MRV routes",
      "85% OBP flake recovery yield & $0.30/kg direct coastal collector payouts",
      "<= 50 km GPS geofencing & immutable SHA-256 custody verification",
    ],
    headlineMetric: "<=50 km Anti-Fraud MRV • Zero Double-Count Ledger",
    tags: ["FastAPI", "React", "TypeScript", "Digital MRV", "SHA-256", "Pytest"],
    programmingLanguage: "TypeScript & Python",
    githubUrl: "https://github.com/Farrel4411l/Tide-Ledger",
    accent: "cyan",
  },
  {
    slug: "flood-fusion-ai",
    title: "Flood Fusion AI — Dynamic Spatial Flood Prediction System",
    shortTitle: "Flood Fusion AI (AwasBanjir)",
    category: "ML & Computer Vision",
    year: "2026",
    summary:
      "Multi-sensor spatial analytics dashboard predicting next-day flood probability across 3 risk levels (Aman, Siaga 1, Siaga 2) at any user-selected coordinate using 10 years of satellite weather, river, and marine telemetry.",
    architectureDetails: [
      "Fused 9 asynchronous environmental features from Open-Meteo Archive (ERA5 precipitation & soil moisture), Flood (river discharge), and Marine (wave height/swell) APIs.",
      "Trained a class-balanced RandomForestClassifier on a 2,555-row 10-year historical telemetry window with automated emergency SOS email dispatch.",
      "Delivered an interactive Folium coordinate selector and real-time Plotly hydrological sensor telemetry charts in Streamlit.",
    ],
    metrics: [
      "89.1% overall accuracy & 87.1% F1-Score on 15% validation split",
      "0.2–0.5s inference latency across 9 live + historical environmental signals",
      "10-year multi-API spatial telemetry pipeline (2,555 daily observations)",
    ],
    headlineMetric: "89.1% Accuracy • 87.1% F1 • 0.2–0.5s Latency",
    tags: ["Random Forest", "Streamlit", "Open-Meteo API", "Folium", "Plotly", "Python"],
    programmingLanguage: "Python",
    githubUrl: "https://github.com/Farrel4411l/awasbanjir.com",
    accent: "blue",
  },
  {
    slug: "few-shot-defect-detector",
    title: "Few-Shot Industrial Defect Detection (Florence-2 vs. YOLOv10)",
    shortTitle: "Florence-2 vs. YOLOv10 Defect AI",
    category: "ML & Computer Vision",
    year: "2026",
    summary:
      "Computer vision pipeline benchmarking 4-bit QLoRA fine-tuned Microsoft Florence-2-base Vision-Language Models against YOLOv10 on small-sample industrial anomaly datasets across 15 MVTec AD classes.",
    architectureDetails: [
      "Built automated data processing, QLoRA 4-bit BitsAndBytes PEFT training (768x768 resolution, 20 epochs), and resumable inference scripts across 15 MVTec AD categories.",
      "Projected Florence-2 `<loc_x>` bounding-box coordinate tokens into region-level pixel masks for direct F1, ROC-AUC, precision, and recall comparison against YOLOv10.",
    ],
    metrics: [
      "Multi-category benchmark across 15 MVTec AD classes (bottle, cable, transistor, etc.)",
      "4-bit QLoRA VLM adaptation for low-sample industrial visual inspection",
    ],
    headlineMetric: "Florence-2 QLoRA vs. YOLOv10 • 15 MVTec AD Classes",
    tags: ["Florence-2", "YOLOv10", "QLoRA PEFT", "OpenCV", "PyTorch", "MVTec AD"],
    programmingLanguage: "Python",
    githubUrl:
      "https://github.com/Farrel4411l/Defect-detector-for-small-sample-dataset",
    accent: "amber",
  },
  {
    slug: "steam-hardware-predictor",
    title: "Steam Hardware Requirement Predictor (XGBoost)",
    shortTitle: "Steam Hardware Predictor",
    category: "ML & Computer Vision",
    year: "2026",
    summary:
      "Collaborative large-scale data engineering and XGBoost classification pipeline analyzing 239,664 records from a 28-year Steam dataset to predict minimum system RAM tiers across games.",
    architectureDetails: [
      "Designed a 5-stage data cleaning and anomaly-filtering workflow compressing >48.5 MB of raw noisy multi-column catalog data into 204,071 structured training records.",
      "Engineered domain features and trained a 4-tier XGBoost multi-class classifier paired with exploratory notebooks on genre, publisher, and pricing evolution.",
    ],
    metrics: [
      "80.51% weighted accuracy across 4 RAM classification tiers (~5s inference)",
      "239,664 raw rows -> 204,071 clean samples across 30 feature columns",
    ],
    headlineMetric: "239k+ Records • 80.51% Weighted Accuracy",
    tags: ["XGBoost", "Data Cleaning", "Jupyter Notebook", "Scikit-learn", "Python"],
    programmingLanguage: "Python / Jupyter",
    githubUrl: "https://github.com/Lil-Neid/steam",
    accent: "purple",
  },
  {
    slug: "obe-curriculum-android",
    title: "Outcome-Based Education (OBE) Curriculum Mobile App",
    shortTitle: "OBE Curriculum Android App",
    category: "Mobile & Interactive",
    year: "2026",
    summary:
      "Native Android (Java 11) mobile application built with MVVM architecture to manage university Outcome-Based Education (OBE) frameworks, mapping Study Programs, CPL, CPMK, RPS, and student assessments.",
    architectureDetails: [
      "Implemented Model-View-ViewModel (MVVM) with LiveData, decoupled Repository pattern, Retrofit + OkHttp REST clients, and Gson serialization.",
      "Supports Android 7.0–14 (API 24–34) with Material Design components, local notes, and Google Play Services location tracking.",
    ],
    metrics: [
      "Full CPL / CPMK / Bahan Kajian / RPS / RTM academic mapping modules",
      "Clean MVVM architecture supporting Android API 24 to API 34",
    ],
    headlineMetric: "Java 11 MVVM • Retrofit + LiveData • API 24–34",
    tags: ["Java 11", "Android MVVM", "Retrofit", "OkHttp", "Material Design"],
    programmingLanguage: "Java",
    githubUrl:
      "https://github.com/Farrel4411l/mobile-application-to-support-the-OBE-curriculum",
    accent: "emerald",
  },
];

export interface AdditionalRepository {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  note?: string;
}

export const ADDITIONAL_REPOSITORIES: AdditionalRepository[] = [
  {
    title: "Information Systems Portal (v2)",
    subtitle: "Next.js & TypeScript Web Platform",
    description:
      "Interactive academic portal featuring scroll choreography, typewriter hero animations, curriculum breakdown, and Vercel Analytics.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/Farrel4411l/sistem-informasi-v2",
    liveUrl: "https://sistem-informasi-v2.vercel.app",
  },
  {
    title: "Teknotama IT BOQ Calculator & SEO",
    subtitle: "Enterprise Infrastructure Web Tool",
    description:
      "Interactive Bill of Quantities (BOQ) estimator for Cat6/Cat6A cabling, Fiber Optic, Wi-Fi 6, NVR CCTV, and Server UPS with Schema.org JSON-LD SEO.",
    tags: ["HTML/CSS", "JavaScript", "Technical SEO"],
    liveUrl: "https://teknotama.com/kalkulator-boq-it.html",
  },
  {
    title: "Ashes of Oakhaven: The Hollow Crown",
    subtitle: "Collaborative 2D Action RPG",
    description:
      "Pygame-CE top-down RPG featuring Tiled (.tmx) worlds, i-frame dodging, combat floating text, NPC quest trees, 4x4 backpack UI, and JSON save persistence.",
    tags: ["Python", "Pygame-CE", "Tiled TMX"],
    githubUrl: "https://github.com/ImmanuelValentino/game",
  },
  {
    title: "Gemini 2.5 Flash Chatbot App",
    subtitle: "Full-Stack Generative AI",
    description:
      "Express 5 backend integrating @google/genai (gemini-2.5-flash) multi-turn conversation history with a lightweight web frontend.",
    tags: ["Node.js", "Express 5", "Gemini API"],
    githubUrl: "https://github.com/Farrel4411l/gemini-ai-api-project",
  },
  {
    title: "Automation Surat Humas",
    subtitle: "Campus PR Document Automation",
    description:
      "Collaborative Express service automating official university PR letters as PDFs via PDFKit with bulk ZIP archiving.",
    tags: ["Node.js", "Express", "PDFKit"],
    githubUrl: "https://github.com/ElloMelvin/Automation-Surat-Humas",
  },
  {
    title: "Crypto Market Android App",
    subtitle: "Flutter & Firebase Client",
    description:
      "Cross-platform Flutter mobile application integrated with Firebase for real-time market data and financial news tracking.",
    tags: ["Flutter", "Dart", "Firebase"],
    githubUrl: "https://github.com/Farrel4411l/Crypto-Market-Android-Studio",
  },
  {
    title: "CodeSwipe Educational App",
    subtitle: "Interactive Coding Mobile App",
    description:
      "Cross-platform Flutter Android app offering a swipe-based programming curriculum backed by Python Flask and Supabase.",
    tags: ["Flutter", "Flask", "Supabase"],
    note: "Private Repository",
  },
  {
    title: "IC Portal & FALCYNDRA 2D Game",
    subtitle: "Web & Canvas Engineering",
    description:
      "Informatics Community selection portal featuring a custom terminal bootloader alongside a JavaScript HTML5 2D platformer.",
    tags: ["HTML5 Canvas", "JavaScript", "CSS3"],
    githubUrl: "https://github.com/Farrel4411l/Test-IC-Maba",
  },
];

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  badgeColor: "blue" | "emerald";
  highlights: string[];
  link?: { label: string; url: string };
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "2025 – Present",
    role: "Head of Scientific Division",
    organization: "Informatics Community (IC)",
    location: "Jakarta, Indonesia",
    badgeColor: "blue",
    highlights: [
      "Spearheaded the transition from traditional study groups to project-based learning, driving the delivery of 2 core web platforms (IC Landing Page & IGITA Event Portal) and mentoring Intellectual Property (HAKI) registrations.",
      "Managed end-to-end development and SEO optimization of the IGITA competition portal (igita.id), indexing the domain and generating organic search traffic prior to event launch.",
      "Architected Google Spreadsheets and Firebase into a lightweight, zero-cost backend solution tailored for student organization constraints.",
    ],
  },
  {
    period: "2026",
    role: "Web & Technical SEO Engineering Intern",
    organization: "PT Teknotama Prakarsa Mulia",
    location: "Jakarta, Indonesia",
    badgeColor: "emerald",
    link: { label: "teknotama.com", url: "https://teknotama.com/" },
    highlights: [
      "Built the interactive IT Infrastructure BOQ Calculator (kalkulator-boq-it.html) estimating LAN Cat6/Cat6A drops, Fiber Optic lengths, PoE+ switches, Wi-Fi 6 APs, NVR CCTV storage, and Server UPS load.",
      "Executed full-stack technical SEO across service landing pages: Schema.org JSON-LD @graph, canonical/hreflang architecture, sitemap.xml, multi-size >=48px search icons, and Google Tag Manager instrumentation.",
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: "Code Generation and Optimization Using IBM Granite",
    issuer: "IBM SkillsBuild",
  },
  {
    title: "Generative AI for Software Development",
    issuer: "IBM",
  },
  {
    title: "Basic AI Engineer Course",
    issuer: "Dicoding (In Progress)",
  },
];

export interface SkillCategory {
  title: string;
  accent: "rose" | "blue" | "emerald";
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "AI, LLMs & Machine Learning",
    accent: "rose",
    skills: [
      "Python",
      "QLoRA & PEFT (Qwen2.5 / Florence-2)",
      "LangGraph & Multi-Agent RAG",
      "Hybrid Search (BM25 + BGE-M3)",
      "IndoBERT & Transformers",
      "YOLOv10 & OpenCV",
      "XGBoost & Random Forest",
      "RAGAS Evaluation",
    ],
  },
  {
    title: "Full-Stack & Mobile Development",
    accent: "blue",
    skills: [
      "Next.js & React 18",
      "TypeScript & Tailwind CSS",
      "FastAPI & Flask",
      "Node.js & Express",
      "Streamlit & Folium",
      "Flutter (Dart)",
      "Android (Java MVVM / Retrofit)",
    ],
  },
  {
    title: "Data, Cloud & Infrastructure",
    accent: "emerald",
    skills: [
      "PostgreSQL + pgvector",
      "ChromaDB Vector Store",
      "Supabase & Firebase",
      "SQLite & MySQL",
      "Vercel & Docker",
      "Git / GitHub & WSL (Ubuntu)",
      "Technical SEO & Schema.org",
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Who is Muhammad Farrel Haidar?",
    answer:
      "Muhammad Farrel Haidar (GitHub: Farrel4411l) is an Indonesian AI & Machine Learning Engineer, Data Analyst, and Informatics Engineering undergraduate (Batch 2024, Semester 5) at Institut Bisnis dan Informatika Kwik Kian Gie (Kwik Kian Gie School of Business) in Jakarta, Indonesia.",
  },
  {
    question: "What AI and Machine Learning systems has Muhammad Farrel Haidar built?",
    answer:
      "His flagship engineering and research systems include QLoRA fine-tuning of Qwen2.5-7B-Instruct with Hybrid Search RAG (BM25 + BGE-M3) reaching 96.1% Pass@1 and 96.0% Recall@3 for automated PPh 21 tax unit testing; a 3-agent LangGraph + pgvector RAG editorial framework for hallucination mitigation; an IndoBERT sentiment benchmark across 12,777 Indonesian e-commerce reviews (+22.34 pp Neutral F1 over XGBoost); Flood Fusion AI (89.1% accuracy); and Florence-2 vs. YOLOv10 industrial defect detection.",
  },
  {
    question: "What leadership, internship, and full-stack experience does he have?",
    answer:
      "He serves as Head of Scientific Division at Informatics Community (IC) (2025–Present) and completed a Web & Technical SEO Engineering internship at PT Teknotama Prakarsa Mulia (teknotama.com). On the full-stack side, he built FastAPI + React + TypeScript CleanTech control planes with SHA-256 custody ledgers (DC-Cycle and TideLedger), Next.js portals, and Java MVVM Android apps.",
  },
  {
    question: "How can recruiters or collaborators contact Muhammad Farrel Haidar?",
    answer:
      "You can reach Muhammad Farrel Haidar via email at muhammadfarrelhaidar@gmail.com, connect on LinkedIn (linkedin.com/in/muhammad-farrel-haidar-69364238a), or review his public source repositories on GitHub (github.com/Farrel4411l).",
  },
];

export function getProjectBySlug(slug: string): FeaturedProject | undefined {
  return FEATURED_PROJECTS.find((p) => p.slug === slug);
}
