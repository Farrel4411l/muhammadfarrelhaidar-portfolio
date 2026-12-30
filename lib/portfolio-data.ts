export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://muhammadfarrelhaidar.vercel.app";

export type BiText = {
  en: string;
  id: string;
};

export const PERSON = {
  name: "Muhammad Farrel Haidar",
  shortName: "Farrel Haidar",
  handle: "Farrel4411l",
  role: "AI & Machine Learning Engineer",
  roleId: "AI & Machine Learning Engineer",
  headline: {
    en: "AI & Machine Learning Engineer • LLM & RAG Architect • Full-Stack Developer",
    id: "AI & Machine Learning Engineer • Arsitek LLM & RAG • Full-Stack Developer",
  },
  tagline: {
    en: "Informatics Engineering undergraduate specializing in Trainable RAG & Local Verifiers, QLoRA Small Language Models, Empirical NLP & Computer Vision, and full-stack AI systems.",
    id: "Mahasiswa Teknik Informatika yang berfokus pada Trainable RAG & Verifier Lokal, QLoRA Small Language Models, Riset Empiris NLP & Computer Vision, serta sistem AI Full-Stack.",
  },
  email: "muhammadfarrelhaidar@gmail.com",
  github: "https://github.com/Farrel4411l",
  portfolioRepo: "https://github.com/Farrel4411l/muhammadfarrelhaidar-portfolio",
  linkedin: "https://www.linkedin.com/in/muhammad-farrel-haidar-69364238a",
  avatar: "https://muhammadfarrelhaidar.vercel.app/brand-icon-512.png",
  heroImage: "https://muhammadfarrelhaidar.vercel.app/brand-visual.jpg",
  location: {
    city: "Jakarta",
    country: "Indonesia",
    countryCode: "ID",
  },
  education: {
    degree: {
      en: "Bachelor of Informatics Engineering (S1 Teknik Informatika)",
      id: "Sarjana Teknik Informatika (S1)",
    },
    institution: "Institut Bisnis dan Informatika Kwik Kian Gie",
    institutionAlt: "Kwik Kian Gie School of Business",
    period: "2024 – Expected 2028",
    semester: {
      en: "Semester 5 (Batch 2024)",
      id: "Semester 5 (Angkatan 2024)",
    },
    coursework: {
      en: [
        "Artificial Intelligence",
        "Machine Learning & NLP",
        "Relational Database Design",
        "Data Manipulation & ETL",
        "Object-Oriented Java Engineering",
      ],
      id: [
        "Kecerdasan Buatan (Artificial Intelligence)",
        "Machine Learning & NLP",
        "Perancangan Basis Data Relasional",
        "Manipulasi Data & Pipeline ETL",
        "Pemrograman Berorientasi Objek (Java)",
      ],
    },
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
    "ACV-RAG NusantaraClaim-16K",
    "LLM Fine-Tuning QLoRA",
    "Multi-Agent RAG LangGraph",
    "IndoBERT Sentiment Analysis",
    "HAKI WEB IC 001610399",
    "Data Analyst Portfolio",
    "Full-Stack AI Developer",
  ],
} as const;

export interface HakiRecord {
  id: string;
  title: string;
  type: BiText;
  registrationNumber: string;
  applicationNumber: string;
  issuedDate: BiText;
  firstPublished: BiText;
  protectionPeriod: BiText;
  issuer: BiText;
  role: BiText;
  summary: BiText;
  certificateUrl: string;
  liveUrl: string;
  image: string;
}

export const HAKI_RECORDS: HakiRecord[] = [
  {
    id: "haki-web-ic-001610399",
    title: "WEB IC (https://informaticscommunity.com/)",
    type: {
      en: "Computer Program Copyright (HAKI)",
      id: "Hak Cipta Program Komputer (HAKI)",
    },
    registrationNumber: "001610399",
    applicationNumber: "EC002026226979",
    issuedDate: {
      en: "11 November 2026",
      id: "11 November 2026",
    },
    firstPublished: {
      en: "28 June 2026 — North Jakarta, DKI Jakarta",
      id: "28 Juni 2026 — Kota Adm. Jakarta Utara, DKI Jakarta",
    },
    protectionPeriod: {
      en: "50 Years Legal Protection (Law No. 28 of 2014 on Copyright)",
      id: "Pelindungan Hukum 50 Tahun (UU No. 28 Tahun 2014 tentang Hak Cipta)",
    },
    issuer: {
      en: "Ministry of Law of the Republic of Indonesia — Directorate General of Intellectual Property (DJKI)",
      id: "Kementerian Hukum Republik Indonesia — Direktorat Jenderal Kekayaan Intelektual (DJKI)",
    },
    role: {
      en: "1st Named Creator & Copyright Holder (with Handra Titus Antares Rumapea, et al., IBI Kwik Kian Gie)",
      id: "Pencipta Utama (#1) & Pemegang Hak Cipta (bersama Handra Titus Antares Rumapea dkk., IBI Kwik Kian Gie)",
    },
    summary: {
      en: "Official Indonesian government intellectual property registration certifying the architecture and software implementation of the Informatics Community official web platform.",
      id: "Surat Pencatatan Ciptaan resmi Pemerintah RI atas perancangan dan implementasi perangkat lunak platform web resmi organisasi Informatics Community.",
    },
    certificateUrl:
      "https://drive.google.com/file/d/1GAygioBK2I_sn6Zg3iyaMio3TVliDmGM/view",
    liveUrl: "https://informaticscommunity.com/",
    image: "/projects/web-ic-haki.jpg",
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  hoursOrScore?: BiText;
  summary: BiText;
  verifyUrl?: string;
  pdfUrl?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "dicoding-data-processing",
    title: "Belajar Fundamental Pemrosesan Data",
    issuer: "Dicoding Indonesia",
    date: "Apr 2026 – Apr 2029",
    credentialId: "N9ZO02D38XG5",
    hoursOrScore: {
      en: "70 Training Hours • Final ETL Pipeline Project",
      id: "70 Jam Pelatihan • Proyek Akhir ETL Pipeline",
    },
    summary: {
      en: "Python software engineering, data repositories, automated Extract-Transform-Load (ETL) pipelines, and production data quality engineering.",
      id: "Rekayasa perangkat lunak Python, repositori data, pembangunan pipeline Extract-Transform-Load (ETL), serta automasi kualitas dataset.",
    },
    verifyUrl: "https://www.dicoding.com/certificates/N9ZO02D38XG5",
    pdfUrl:
      "https://drive.google.com/file/d/1KFmDwyxdwkQUTGA1igoOqZzLBSw2-Ecu/view",
  },
  {
    id: "ibm-granite-code",
    title: "Code Generation and Optimization Using IBM Granite",
    issuer: "IBM SkillsBuild",
    date: "2026",
    hoursOrScore: {
      en: "Enterprise LLM Engineering",
      id: "Rekayasa LLM Enterprise",
    },
    summary: {
      en: "Prompt engineering, code generation, refactoring, and performance optimization using IBM Granite foundation models.",
      id: "Rekayasa prompt, generasi kode, refactoring, dan optimasi performa menggunakan model fondasi IBM Granite.",
    },
  },
  {
    id: "ibm-genai-dev",
    title: "Generative AI for Software Development",
    issuer: "IBM",
    date: "2026",
    hoursOrScore: {
      en: "AI-Augmented SDLC",
      id: "SDLC Berbasis Generative AI",
    },
    summary: {
      en: "Applying Generative AI architectures across software architecture, automated testing, and developer workflows.",
      id: "Penerapan arsitektur Generative AI pada perancangan perangkat lunak, pengujian otomatis, dan alur kerja rekayasa.",
    },
  },
  {
    id: "wadhwani-employability",
    title: "Job Ready: Employability Skills (12 Competency Certificates)",
    issuer: "Wadhwani Foundation",
    date: "Aug 2025",
    hoursOrScore: {
      en: "79 Hours • 99% Overall Score (100% Summative)",
      id: "79 Jam • Skor Akhir 99% (100% Penilaian Sumatif)",
    },
    summary: {
      en: "Completed 15 workplace competencies including Critical Problem Solving, Impactful Technical Writing (100%), Data Security (100%), and Professionalism (100%).",
      id: "Menyelesaikan 15 kompetensi profesional mencakup Pemecahan Masalah & Inovasi, Penulisan Berdampak (100%), Keamanan Data (100%), dan Profesionalisme (100%).",
    },
    verifyUrl:
      "https://drive.google.com/drive/folders/1FYX0PEMngICzI9hZ_IeIdP4i6DthGdJb",
  },
];

export interface ExperienceItem {
  id: string;
  period: BiText;
  role: BiText;
  previousRole?: BiText;
  organization: string;
  location: string;
  badgeColor: "blue" | "emerald";
  highlights: {
    en: string[];
    id: string[];
  };
  links?: Array<{ label: string; url: string }>;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "informatics-community",
    period: {
      en: "2025 – Present",
      id: "2025 – Sekarang",
    },
    role: {
      en: "Scientific Division Member",
      id: "Anggota Divisi Keilmuan",
    },
    previousRole: {
      en: "Former Head of Scientific Division (2025–2026 • Completed Maximum Tenure)",
      id: "Eks Ketua Divisi Keilmuan (2025–2026 • Tuntas Masa Jabatan Maksimal)",
    },
    organization: "Informatics Community (IC) — IBI Kwik Kian Gie",
    location: "Jakarta, Indonesia",
    badgeColor: "blue",
    links: [
      { label: "informaticscommunity.com", url: "https://informaticscommunity.com/" },
      { label: "igita.id", url: "https://igita.id" },
      {
        label: "HAKI #001610399",
        url: "https://drive.google.com/file/d/1GAygioBK2I_sn6Zg3iyaMio3TVliDmGM/view",
      },
    ],
    highlights: {
      en: [
        "Served full maximum term as Head of Scientific Division (2025–2026) before continuing as an active Scientific Division Member mentoring student engineering cohorts.",
        "Secured official Republic of Indonesia Computer Program Copyright (HAKI No. 001610399) as 1st named creator for WEB IC (informaticscommunity.com).",
        "Engineered IC-ERP (Node.js, Express, EJS & Supabase PostgreSQL) featuring 7-role RBAC, automated PR letter PDF/ZIP generation, event logistics, and treasury ledgers.",
        "Led end-to-end development and technical SEO of the IGITA competition portal (igita.id), securing Google indexing and organic search clicks ahead of launch.",
      ],
      id: [
        "Menuntaskan masa jabatan maksimal sebagai Ketua Divisi Keilmuan (2025–2026) dan kini aktif berkontribusi sebagai Anggota Divisi Keilmuan dalam pembinaan riset & proyek teknis.",
        "Meraih Surat Pencatatan Hak Cipta Program Komputer Kementerian Hukum RI (HAKI No. 001610399) sebagai Pencipta Utama (#1) untuk platform resmi WEB IC (informaticscommunity.com).",
        "Membangun sistem IC-ERP (Node.js, Express, EJS & Supabase PostgreSQL) dengan 7 Role RBAC, generator surat PDF/ZIP otomatis, manajemen acara, dan buku kas organisasi.",
        "Memimpin pengembangan end-to-end dan optimasi SEO portal kompetisi IGITA (igita.id) hingga terindeks organik di Google sebelum peluncuran acara.",
      ],
    },
  },
  {
    id: "teknotama-internship",
    period: {
      en: "2026",
      id: "2026",
    },
    role: {
      en: "Web, AI & Technical SEO Engineering Intern",
      id: "Web, AI & Technical SEO Engineering Intern",
    },
    organization: "PT Teknotama Prakarsa Mulia",
    location: "Jakarta, Indonesia",
    badgeColor: "emerald",
    links: [
      { label: "teknotama.com", url: "https://teknotama.com/" },
      { label: "BOQ Calculator", url: "https://teknotama.com/kalkulator-boq-it.html" },
      { label: "TCRM v2.1 Portal", url: "https://farrel4411l.github.io/Project-Java/" },
    ],
    highlights: {
      en: [
        "Architected Teknotama B2B CRM (TCRM v2.1) — a cross-OS desktop CRM integrating Two-Tier Supabase PostgreSQL/Object Storage with 2 human-in-the-loop Google Gemini AI sales assistants.",
        "Built the interactive IT Infrastructure BOQ Calculator (Cat6/Cat6A, Fiber Optic, PoE+, Wi-Fi 6, NVR CCTV, UPS) and collaborated on the Tekno Game Next.js HTML5 portal.",
        "Executed full-stack technical SEO across B2B service pages: Schema.org JSON-LD @graph, canonical/hreflang tags, >=48px search icons, sitemap.xml, and Google Tag Manager.",
      ],
      id: [
        "Merancang Teknotama B2B CRM (TCRM v2.1) — aplikasi desktop lintas OS dengan Two-Tier Supabase PostgreSQL/Object Storage serta 2 fitur asisten AI berbasis Google Gemini API.",
        "Membangun Kalkulator BOQ Infrastruktur IT interaktif (Cat6/Cat6A, Fiber Optic, PoE+, Wi-Fi 6, NVR CCTV, UPS) serta berkolaborasi pada portal HTML5 Next.js Tekno Game.",
        "Mengeksekusi Technical SEO menyeluruh pada halaman layanan B2B: Schema.org JSON-LD @graph, canonical/hreflang, ikon pencarian >=48px, sitemap.xml, dan Google Tag Manager.",
      ],
    },
  },
];

export type ProjectCategory =
  | "AI & LLM"
  | "ML & Computer Vision"
  | "Full-Stack & Enterprise"
  | "Mobile & Interactive";

export interface FeaturedProject {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  featuredBadge?: BiText;
  isTopSpotlight?: boolean;
  year: string;
  lastModified: string;
  image: string;
  secondaryImage?: string;
  summary: BiText;
  architectureDetails: {
    en: string[];
    id: string[];
  };
  metrics: {
    en: string[];
    id: string[];
  };
  headlineMetric: string;
  tags: string[];
  programmingLanguage: string;
  githubUrl: string;
  liveUrl?: string;
  accent: "blue" | "purple" | "emerald" | "cyan" | "rose" | "amber";
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "acv-rag-nusantara",
    title: "Trainable ACV-RAG, NusantaraClaim-16K & Surgical Claim Verification",
    shortTitle: "Trainable ACV-RAG (16K)",
    category: "AI & LLM",
    featuredBadge: {
      en: "Flagship LLM Research v3.0",
      id: "Riset Unggulan LLM v3.0",
    },
    isTopSpotlight: true,
    year: "2026",
    lastModified: "2026-12-20",
    image: "/projects/acv-rag-ui.jpg",
    secondaryImage: "/projects/acv-rag-nusantara.jpg",
    summary: {
      en: "Atomic Claim-Level Asymmetric Cross-Model Verification (ACV-RAG) framework featuring the 16,000-pair topic-disjoint NusantaraClaim-16K dataset, 4 fine-tuned local verifier backbones (RTX 4070 bf16), and $0-API surgical paragraph repair for factual Indonesian generation.",
      id: "Kerangka kerja Atomic Claim-Level Asymmetric Cross-Model Verification (ACV-RAG) dengan dataset 4-kelas NusantaraClaim-16K (16.000 pasangan bebas bocor topik), fine-tuning 4 model verifier lokal pada RTX 4070 (bf16), dan perbaikan paragraf presisi tanpa biaya API checker ($0).",
    },
    architectureDetails: {
      en: [
        "Built Hybrid RRF + CrossEncoder retrieval combining lexical BM25 and dense embeddings, boosting Precision@10 from 0.5025 to 0.9100 (+40.75 pp) and reducing Indonesian named-entity false refusals from 24.78% to 0.43%.",
        "Constructed NusantaraClaim-16K (12K train / 2K val / 2K test, 0 topic leakage) from the stratified NusantaraFact-250 frozen corpus and fine-tuned 4 local NLI encoder backbones (including mDeBERTa-v3) with external IndoNLI validation.",
        "Replaced holistic prose rewrites (which caused 31.1%–32.5% revision regression in Self-RAG) with S3-Surgical-Local claim-level repair, achieving 0.9444 Faithfulness at $0 checker API cost.",
      ],
      id: [
        "Membangun Hybrid RRF + CrossEncoder retrieval (BM25 + Dense + Reciprocal Rank Fusion) yang mendongkrak Precision@10 dari 0.5025 ke 0.9100 (+40.75 pp) dan menekan false refusal entitas Nusantara dari 24.78% menjadi 0.43%.",
        "Menyusun dataset latih 4-kelas NusantaraClaim-16K (12K train / 2K val / 2K test, 100% topic-disjoint) dari korpus NusantaraFact-250 serta melatih 4 backbone encoder lokal di GPU RTX 4070 dengan validasi eksternal IndoNLI.",
        "Menggantikan revisi prosa utuh (yang memicu regresi revisi 31.1%–32.5% pada Self-RAG) dengan S3-Surgical-Local berbasis klaim atomik hingga mencapai 0.9444 Faithfulness dengan biaya API checker $0.",
      ],
    },
    metrics: {
      en: [
        "0.9444 Faithfulness with S3-Surgical-Local ($0 Checker API, p = 0.000284)",
        "Precision@10 jumped 0.5025 → 0.9100 (+40.75 pp); false refusals cut 24.78% → 0.43%",
        "0.93% surgical revision regression vs. 32.5% holistic Self-RAG regression",
        "16,000 4-class claim-evidence pairs across 4 fine-tuned local verifier models",
      ],
      id: [
        "0.9444 Faithfulness pada S3-Surgical-Local ($0 Checker API, p = 0.000284)",
        "Precision@10 naik 0.5025 → 0.9100 (+40.75 pp); false refusal turun 24.78% → 0.43%",
        "Regresi revisi hanya 0.93% dibandingkan 32.5% pada Self-RAG holistik",
        "16.000 pasangan klaim-bukti 4-kelas pada 4 model verifier lokal terlatih",
      ],
    },
    headlineMetric: "0.9444 Faithfulness ($0 API) • +40.75 pp Precision@10 • 16K Dataset",
    tags: ["ACV-RAG", "mDeBERTa-v3", "Hybrid RRF", "CrossEncoder", "IndoNLI", "PyTorch bf16"],
    programmingLanguage: "Python",
    githubUrl:
      "https://github.com/Farrel4411l/Penelitian-RAG-GenAI-Artikel-Nusantara",
    accent: "cyan",
  },
  {
    slug: "slm-tax-unit-test-automation",
    title: "Fine-Tuned SLM & Deterministic RAG for Tax Compliance Automation",
    shortTitle: "QLoRA Qwen2.5-7B & Tax RAG",
    category: "AI & LLM",
    featuredBadge: {
      en: "Flagship SLM Research",
      id: "Riset Unggulan SLM",
    },
    isTopSpotlight: true,
    year: "2026",
    lastModified: "2026-11-07",
    image: "/projects/slm-qlora-tax.jpg",
    summary: {
      en: "Fine-tuned Qwen2.5-7B-Instruct via 4-bit QLoRA (5.24 GB VRAM) paired with an offline Hybrid Search RAG Orchestrator (BM25 + BGE-M3 + BGE-Reranker) to synthesize Indonesian PPh 21 tax compliance Pytest suites with zero cloud data leakage.",
      id: "Fine-tuning Qwen2.5-7B-Instruct menggunakan 4-bit QLoRA (5.24 GB VRAM) yang dipadukan dengan Hybrid Search RAG lokal (BM25 + BGE-M3 + BGE-Reranker) untuk menghasilkan unit test Pytest pajak PPh 21 secara akurat tanpa kebocoran data ke cloud.",
    },
    architectureDetails: {
      en: [
        "Localized Qwen2.5-7B-Instruct with 4-bit NF4 QLoRA (PEFT) inside a 5.24 GB VRAM envelope for private on-premise edge execution.",
        "Curated a deterministic statutory PPh 21 TER training corpus with Data Blending regularization to prevent catastrophic forgetting and sycophancy.",
        "Combined BM25 + BGE-M3 dense embeddings + Reciprocal Rank Fusion + BGE-Reranker-v2-m3 with an exact statutory math engine injected into the SLM prompt.",
      ],
      id: [
        "Melokalisasi Qwen2.5-7B-Instruct dengan kuantisasi 4-bit NF4 QLoRA (PEFT) dalam batas 5.24 GB VRAM agar dapat dijalankan secara privat di perangkat lokal.",
        "Membangun korpus sintetis berlandaskan aturan tarif PPh 21 TER deterministik dengan Data Blending untuk mencegah catastrophic forgetting.",
        "Mengintegrasikan Hybrid Search (BM25 + BGE-M3 + RRF + BGE-Reranker-v2-m3) dengan kalkulator pajak deterministik langsung ke konteks prompt SLM.",
      ],
    },
    metrics: {
      en: [
        "96.1% Pass@1 functional correctness (up from 91.8% baseline)",
        "96.0% Recall@3 & Recall@5 on the 50-question gold statutory dataset",
        "100% AST syntax retention via Python ast.parse & 0.00% N-gram leakage",
        "5.24 GB VRAM footprint for 100% offline inference",
      ],
      id: [
        "96.1% Pass@1 functional correctness (meningkat dari baseline 91.8%)",
        "96.0% Recall@3 & Recall@5 pada 50 soal uji standar regulasi pajak",
        "100% validitas sintaks AST melalui Python ast.parse & 0.00% bocoran N-gram",
        "Hanya memakai 5.24 GB VRAM untuk inferensi 100% offline",
      ],
    },
    headlineMetric: "96.1% Pass@1 • 96.0% Recall@3 • 100% AST Valid • 5.24 GB VRAM",
    tags: ["Qwen2.5-7B", "QLoRA 4-Bit", "Hybrid RAG", "BGE-M3", "Pytest", "Streamlit"],
    programmingLanguage: "Python",
    githubUrl:
      "https://github.com/Farrel4411l/Small-Language-Models-for-Python-Unit-Test-Automation",
    accent: "purple",
  },
  {
    slug: "teknotama-b2b-crm",
    title: "Teknotama B2B CRM (TCRM v2.1) — Two-Tier Supabase & Gemini AI",
    shortTitle: "Teknotama B2B CRM + Gemini AI",
    category: "Full-Stack & Enterprise",
    featuredBadge: {
      en: "Production B2B AI System",
      id: "Sistem B2B AI Produksi",
    },
    isTopSpotlight: true,
    year: "2026",
    lastModified: "2026-12-29",
    image: "/projects/tcrm-portal.jpg",
    secondaryImage: "/projects/tcrm-slide.jpg",
    summary: {
      en: "Cross-platform desktop B2B CRM (Windows, macOS, Linux) engineered for PT Teknotama Prakarsa Mulia's marketing team, combining Java 17 FlatLaf UI, 4-table 3NF Supabase PostgreSQL with RLS, Signed-URL private object storage, and 2 Google Gemini AI assistants.",
      id: "Aplikasi desktop B2B CRM lintas OS (Windows, macOS, Linux) untuk tim marketing PT Teknotama Prakarsa Mulia, memadukan Java 17 FlatLaf, 4 tabel 3NF Supabase PostgreSQL ber-RLS, Object Storage Signed-URL, serta 2 fitur asisten Google Gemini AI.",
    },
    architectureDetails: {
      en: [
        "Architected a 4-tier clean layered desktop application with non-blocking SwingWorker concurrency, PBKDF2WithHmacSHA256 authentication, and least-privilege PostgreSQL RLS role (tcrm_app_client).",
        "Implemented Two-Tier Cloud Storage separating relational metadata in Supabase PostgreSQL from installation proof photos in private Supabase Object Storage with 300s Signed URLs and anti-orphan cleanup.",
        "Integrated 2 human-in-the-loop Google Gemini REST AI workflows: AI #1 Follow-Up Handover & WhatsApp/Email Drafter, and AI #2 Semantic Blocker Clustering & Closing Insights, packaged into zero-setup native installers via jpackage CI/CD.",
      ],
      id: [
        "Merancang arsitektur 4-tier clean layered dengan konkurensi non-blocking SwingWorker, autentikasi PBKDF2WithHmacSHA256, serta role PostgreSQL least-privilege ber-RLS (tcrm_app_client).",
        "Mengimplementasikan Two-Tier Cloud Storage yang memisahkan data relasional 3NF di PostgreSQL dari berkas foto bukti instalasi di private bucket Supabase Storage (Signed URL 300 detik & penghapusan anti-orphan).",
        "Menanamkan 2 fitur Google Gemini AI human-in-the-loop (AI Follow-Up Drafter & AI Blocker/Closing Insight) beserta bundel installer native lintas OS (.exe, .dmg, .deb) otomatis melalui GitHub Actions.",
      ],
    },
    metrics: {
      en: [
        "43/43 JUnit 5 automated unit tests & 11/11 Blackbox UAT scenarios passed",
        "2 integrated Gemini AI assistants with graceful offline degradation",
        "Zero-setup 27.75 MB Windows .exe, macOS .dmg, and Linux .deb native installers",
      ],
      id: [
        "Lulus 43/43 pengujian otomatis JUnit 5 & 11/11 skenario UAT Blackbox",
        "2 asisten Google Gemini AI terintegrasi dengan mekanisme graceful degradation",
        "Installer native siap pakai (.exe 27.75 MB, .dmg, .deb) tanpa instalasi JDK manual",
      ],
    },
    headlineMetric: "43/43 JUnit Passed • Two-Tier Supabase RLS • 2 Gemini AI Engines",
    tags: ["Java 17", "Gemini AI API", "Supabase PostgreSQL", "Object Storage", "JUnit 5", "CI/CD"],
    programmingLanguage: "Java 17 & SQL",
    githubUrl: "https://github.com/Farrel4411l/Project-Java",
    liveUrl: "https://farrel4411l.github.io/Project-Java/",
    accent: "blue",
  },
  {
    slug: "kol-sentiment-indobert-dss",
    title: "AI PR & KOL Specialist DSS & IndoBERT NLP Benchmark",
    shortTitle: "IndoBERT NLP & KOL DSS",
    category: "AI & LLM",
    featuredBadge: {
      en: "Empirical NLP Study",
      id: "Studi Empiris NLP",
    },
    isTopSpotlight: true,
    year: "2026",
    lastModified: "2026-11-26",
    image: "/projects/indobert-kol-dss.jpg",
    summary: {
      en: "Unified FastAPI + Streamlit Decision Support System for Public Relations & KOL campaign management paired with a 12,777-review empirical NLP study solving 'Neutral Collapse' across Indonesian e-commerce marketplaces.",
      id: "Decision Support System (DSS) FastAPI + Streamlit untuk manajemen Public Relations & kampanye KOL yang dipadukan dengan riset empiris 12.777 ulasan e-commerce Indonesia untuk memecahkan fenomena 'Neutral Collapse'.",
    },
    architectureDetails: {
      en: [
        "Curated 12,777 cleaned reviews (from 16,000 raw Tokopedia, Shopee, Lazada, and Bukalapak samples) with a 150+ slang lexicon and dual-annotator validation (Cohen's κ = 0.8662).",
        "Benchmarked TF-IDF + SMOTE Random Forest and XGBoost against fine-tuned IndoBERT and IndoBERTweet trained with Class-Weighted Cross-Entropy Loss.",
        "Built a FastAPI + ChromaDB RAG marketing psychology backend for live opinion scraping, Random Forest KOL budget estimation, and automated campaign brief generation.",
      ],
      id: [
        "Mengkurasi 12.777 ulasan bersih (dari 16.000 sampel mentah Tokopedia, Shopee, Lazada, Bukalapak) menggunakan kamus 150+ kata slang serta uji kesepakatan 2 anotator (Cohen's κ = 0.8662).",
        "Membandingkan Random Forest dan XGBoost (TF-IDF + SMOTE) terhadap IndoBERT dan IndoBERTweet dengan Class-Weighted Cross-Entropy Loss.",
        "Membangun backend FastAPI + ChromaDB RAG psikologi pemasaran untuk scraping sentimen publik, estimasi budget KOL berbasis ML, dan pembuatan brief otomatis.",
      ],
    },
    metrics: {
      en: [
        "65.26% accuracy, 61.76% Macro-F1 & 0.8055 ROC-AUC (IndoBERT-base)",
        "40.73% Neutral F1 (+22.34 pp over XGBoost; McNemar χ² = 78.64, p < 0.0001)",
        "Cohen's κ = 0.8662 inter-annotator agreement across 300 stratified samples",
      ],
      id: [
        "Akurasi 65.26%, Macro-F1 61.76% & ROC-AUC 0.8055 (IndoBERT-base)",
        "F1 Netral 40.73% (+22.34 pp di atas XGBoost; McNemar χ² = 78.64, p < 0.0001)",
        "Kesepakatan antar-anotator Cohen's κ = 0.8662 pada 300 sampel terstratifikasi",
      ],
    },
    headlineMetric: "12,777 Reviews • +22.34 pp Neutral F1 • κ = 0.8662 • p < 0.0001",
    tags: ["IndoBERT", "FastAPI", "ChromaDB RAG", "XGBoost", "Streamlit", "PyTorch"],
    programmingLanguage: "Python",
    githubUrl:
      "https://github.com/Farrel4411l/Social-media-sentiment-analysist-and-KOL-specialist",
    accent: "rose",
  },
  {
    slug: "ic-erp-portal",
    title: "IC-ERP Operational Platform & WEB IC (HAKI #001610399)",
    shortTitle: "IC-ERP & WEB IC (HAKI)",
    category: "Full-Stack & Enterprise",
    featuredBadge: {
      en: "Registered HAKI #001610399",
      id: "Terdaftar HAKI #001610399",
    },
    year: "2026",
    lastModified: "2026-12-11",
    image: "/projects/web-ic-haki.jpg",
    secondaryImage: "/projects/ic-erp.jpg",
    summary: {
      en: "Integrated organizational ERP portal (Node.js, Express, EJS, Supabase PostgreSQL & Storage) with 7-role RBAC for Informatics Community at IBI Kwik Kian Gie, accompanying the HAKI-certified WEB IC platform (informaticscommunity.com).",
      id: "Portal ERP operasional terpadu (Node.js, Express, EJS, Supabase PostgreSQL & Storage) dengan 7 Role RBAC untuk organisasi Informatics Community IBI Kwik Kian Gie, mendampingi platform resmi WEB IC yang tercatat di HAKI Kemenkum RI (#001610399).",
    },
    architectureDetails: {
      en: [
        "Engineered 7 granular RBAC roles (superadmin, admin, acara, publidok, perkap, humas, bendahara) secured with bcryptjs, HttpOnly session cookies, and form-wide CSRF protection.",
        "Built automated PR correspondence PDF/ZIP generators, dynamic SMTP email blasts, Canva design voting, asset inventory tracking, 1-stage RAB budgeting, and 12-month treasury ledgers.",
        "Configured dual local/Supabase private bucket storage drivers for seamless deployment on Vercel Serverless.",
      ],
      id: [
        "Merancang kontrol akses 7 role pengurus (superadmin, admin, acara, publidok, perkap, humas, bendahara) dengan autentikasi bcryptjs, sesi HttpOnly cookie, dan proteksi CSRF menyeluruh.",
        "Membangun modul generator surat PDF/ZIP otomatis, email blast SMTP dinamis, voting desain Canva, inventaris logistik, persetujuan RAB, dan buku kas umum organisasi.",
        "Mendukung arsitektur dual storage driver (lokal & private bucket Supabase Storage) yang siap dideploy ke Vercel Serverless.",
      ],
    },
    metrics: {
      en: [
        "Official Ministry of Law Copyright HAKI No. 001610399 for WEB IC",
        "7-Role RBAC managing 30+ executive board accounts & automated workflows",
        "End-to-end automated PDF/ZIP PR letters & real-time CSV/PDF financial exports",
      ],
      id: [
        "Tercatat resmi sebagai Hak Cipta Program Komputer HAKI No. 001610399 (WEB IC)",
        "7 Role RBAC untuk 30+ akun pengurus aktif & alur kerja lintas divisi",
        "Otomasi surat humas PDF/ZIP & ekspor laporan keuangan PDF/CSV real-time",
      ],
    },
    headlineMetric: "HAKI Copyright #001610399 • 7-Role RBAC • Node.js + Supabase",
    tags: ["Node.js", "Express", "Supabase", "PostgreSQL", "EJS SSR", "RBAC Security"],
    programmingLanguage: "JavaScript (Node.js)",
    githubUrl: "https://github.com/Farrel4411l/ERP-IC-FEATURE-UPDATE",
    liveUrl: "https://informaticscommunity.com/",
    accent: "emerald",
  },
  {
    slug: "multi-agent-rag-article-writer",
    title: "Multi-Agent LangGraph RAG Editorial Framework",
    shortTitle: "Multi-Agent LangGraph RAG",
    category: "AI & LLM",
    year: "2026",
    lastModified: "2026-12-20",
    image: "/projects/multi-agent-rag.jpg",
    summary: {
      en: "Cyclic 3-agent orchestration system built with LangGraph and PostgreSQL + pgvector coordinating Researcher, Writer, and Fact-Checker Reviewer agents to mitigate hallucinations in long-form Indonesian journalism.",
      id: "Sistem orkestrasi 3 agen siklik berbasis LangGraph dan PostgreSQL + pgvector yang mengoordinasikan agen Researcher, Writer, dan Reviewer Fact-Checker untuk menekan halusinasi pada penulisan artikel panjang berbahasa Indonesia.",
    },
    architectureDetails: {
      en: [
        "Designed a cyclic LangGraph workflow (Researcher → Writer → Reviewer) with deterministic temperature=0.0 verification and automated draft rejection loops.",
        "Integrated PostgreSQL + pgvector semantic search, daily autonomous trend-hunting pipelines, multi-model routing (Gemini, Groq, Cohere), and DOCX editorial export.",
        "Evaluated Zero-Shot Baseline vs. Single-Agent RAG vs. Multi-Agent RAG using separated GPT-4o LLM-as-a-Judge and RAGAS Faithfulness metrics.",
      ],
      id: [
        "Merancang workflow siklik LangGraph (Researcher → Writer → Reviewer) dengan parameter deterministik temperature=0.0 dan loop revisi otomatis saat klaim tidak valid.",
        "Mengintegrasikan pencarian vektor PostgreSQL + pgvector, pipeline tren harian otomatis, multi-model router (Gemini, Groq, Cohere), dan ekspor dokumen DOCX.",
        "Mengevaluasi perbandingan Zero-Shot, Single-Agent RAG, dan Multi-Agent RAG menggunakan juri independen GPT-4o dan metrik RAGAS Faithfulness.",
      ],
    },
    metrics: {
      en: [
        "3-Agent cyclic fact-checking with automated revision gates",
        "Multi-LLM routing across Gemini, Groq Qwen/GPT-OSS, and Cohere",
        "Dockerized reproducible evaluation harness with CSV telemetry",
      ],
      id: [
        "Verifikasi fakta siklik 3 agen dengan gerbang revisi otomatis",
        "Routing multi-LLM lintas Gemini, Groq Qwen/GPT-OSS, dan Cohere",
        "Lingkungan evaluasi berbasis Docker yang dapat direproduksi penuh",
      ],
    },
    headlineMetric: "LangGraph 3-Agent Fact-Checker • PostgreSQL pgvector • RAGAS",
    tags: ["LangGraph", "Multi-Agent AI", "pgvector", "PostgreSQL", "RAGAS", "Docker"],
    programmingLanguage: "Python",
    githubUrl: "https://github.com/Farrel4411l/GenAI-trusted-article-writer",
    accent: "blue",
  },
  {
    slug: "dc-cycle-circularity",
    title: "DC-Cycle — Data Center Circularity & Rare-Earth Traceability",
    shortTitle: "DC-Cycle Control Plane",
    category: "Full-Stack & Enterprise",
    year: "2026",
    lastModified: "2026-11-20",
    image: "/projects/dc-cycle.jpg",
    summary: {
      en: "B2B circularity control plane connecting hyperscale AI data centers with refurbishers and NdFeB rare-earth magnet recovery partners, enforcing NIST SP 800-88 wipe gates and SHA-256 custody verification.",
      id: "Control plane sirkularitas B2B yang menghubungkan operator data center AI dengan mitra refurbish dan pemulihan magnet tanah jarang NdFeB menggunakan gerbang NIST SP 800-88 serta ledger kriptografi SHA-256.",
    },
    architectureDetails: {
      en: [
        "Engineered FastAPI + SQLite REST backend and React 18 + TypeScript + Recharts control plane with live SHA-256 chain integrity verification and printable ESG certificates.",
        "Implemented non-destructive value-stream triage splitting hardware into 45% reuse, 50% material & NdFeB recovery (4.0 kg/ton), and 5% certified residue (0% landfill).",
        "Built an automated mass-balance anti-dumping ledger (<= 0.5 kg discrepancy tolerance triggering HTTP 422 alert blocks and automatic partner payout freezes).",
      ],
      id: [
        "Membangun backend REST FastAPI + SQLite serta dashboard React 18 + TypeScript + Recharts dengan verifikasi integritas rantai hash SHA-256 dan ekspor sertifikat ESG.",
        "Mengimplementasikan triase non-destruktif yang membagi perangkat keras ke 45% reuse, 50% pemulihan material & magnet NdFeB (4.0 kg/ton), dan 5% residu tersertifikasi (0% landfill).",
        "Menanamkan sistem anti-dumping neraca massa (toleransi <= 0.5 kg yang otomatis memicu HTTP 422 dan pembekuan pembayaran mitra bila terjadi selisih).",
      ],
    },
    metrics: {
      en: [
        "95% circularity / 0% landfill workflow avoiding 2.775 tCO2e/ton",
        "4.0 kg NdFeB magnet recovery per ton (~30% energy saved vs. mining)",
        "Genesis-to-tip SHA-256 custody chain verifier & payout freeze guard",
      ],
      id: [
        "Alur 95% sirkularitas / 0% landfill yang mencegah emisi 2.775 tCO2e/ton",
        "Pemulihan 4.0 kg magnet NdFeB per ton (~30% hemat energi dibanding tambang primer)",
        "Verifikator rantai hash SHA-256 dari blok genesis & pengunci anti-dumping",
      ],
    },
    headlineMetric: "NIST 800-88 Gate • SHA-256 Custody Chain • 95% Circularity",
    tags: ["FastAPI", "React 18", "TypeScript", "SHA-256", "Recharts", "SQLite"],
    programmingLanguage: "TypeScript & Python",
    githubUrl: "https://github.com/Farrel4411l/DC-Cycle",
    accent: "emerald",
  },
  {
    slug: "tide-ledger-coastal-mrv",
    title: "TideLedger — Coastal Plastic Digital MRV & Credit Platform",
    shortTitle: "TideLedger Digital MRV",
    category: "Full-Stack & Enterprise",
    year: "2026",
    lastModified: "2026-11-20",
    image: "/projects/tide-ledger.jpg",
    summary: {
      en: "End-to-end CleanTech platform for Indonesian Ocean-Bound Plastic (OBP) recovery with anti-fraud Digital MRV geofencing, SHA-256 credit retirement locks, and consumer QR packaging passports.",
      id: "Platform CleanTech end-to-end untuk pemulihan sampah plastik pesisir Indonesia (OBP) dengan geofencing anti-fraud Digital MRV, kunci pensiun kredit SHA-256, dan paspor kemasan QR konsumen.",
    },
    architectureDetails: {
      en: [
        "Built a FastAPI Digital MRV validator checking Indonesian coastal GPS geofences (<= 50 km), 18+ collector NIK KYC compliance, and uploaded photo SHA-256 fingerprints.",
        "Designed atomic SQLite credit retirement locks preventing double-counting via HTTP 409 Conflict guards alongside an interactive WGS84 SVG Indonesia Archipelago map.",
        "Created standalone /passport/{batch_id} scannable QR routes, ESG retirement certificates, and a 3-year SBMC unit-economics simulator.",
      ],
      id: [
        "Membangun mesin validasi Digital MRV di FastAPI yang memeriksa geofence GPS pesisir Indonesia (<= 50 km), verifikasi usia kolektor >= 18 tahun, dan sidik jari foto SHA-256.",
        "Merancang penguncian atomik kredit plastik di SQLite yang menolak penghitungan ganda (HTTP 409 Conflict) dilengkapi peta SVG interaktif kepulauan Indonesia.",
        "Menyediakan rute paspor QR kemasan (/passport/{batch_id}), sertifikat ESG, serta simulator finansial SBMC 3 tahun.",
      ],
    },
    metrics: {
      en: [
        "Automated Pytest fraud & double-counting verification suite",
        "85% OBP flake yield & $0.30/kg transparent collector payouts",
        "<= 50 km coastal GPS geofencing & tamper-evident SHA-256 ledger",
      ],
      id: [
        "Suite pengujian otomatis Pytest untuk deteksi kecurangan GPS & klaim ganda",
        "85% rendemen serpih OBP & pembayaran transparan $0.30/kg ke kolektor pesisir",
        "Geofencing GPS pesisir <= 50 km & ledger rantai SHA-256 anti-manipulasi",
      ],
    },
    headlineMetric: "<=50 km Anti-Fraud MRV • Zero Double-Count SHA-256 Ledger",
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
    lastModified: "2026-09-06",
    image: "/projects/flood-fusion-ai.jpg",
    summary: {
      en: "Multi-sensor spatial analytics dashboard predicting next-day flood risk (Aman, Siaga 1, Siaga 2) at any selected coordinate using 10 years of satellite weather, river discharge, and marine wave data.",
      id: "Dashboard analitik spasial multi-sensor untuk memprediksi risiko banjir hari berikutnya (Aman, Siaga 1, Siaga 2) di titik koordinat mana pun berbasis 10 tahun data satelit cuaca, debit sungai, dan gelombang laut.",
    },
    architectureDetails: {
      en: [
        "Fused 9 asynchronous environmental signals from Open-Meteo Archive (ERA5 precipitation & soil moisture), Flood (river discharge), and Marine (wave height/swell) APIs.",
        "Trained a class-balanced RandomForestClassifier on 2,555 daily observations spanning 10 years with automated emergency SOS email alerts.",
        "Delivered an interactive Folium coordinate map and Plotly hydrological telemetry charts inside Streamlit.",
      ],
      id: [
        "Menggabungkan 9 sinyal lingkungan asinkron dari API Open-Meteo Archive (curah hujan & kelembapan tanah ERA5), Flood (debit sungai), dan Marine (tinggi gelombang).",
        "Melatih RandomForestClassifier berbobot seimbang pada 2.555 observasi harian (10 tahun) dilengkapi pengiriman email darurat SOS otomatis.",
        "Menyajikan peta koordinat interaktif Folium dan grafik telemetri hidrologi Plotly di Streamlit.",
      ],
    },
    metrics: {
      en: [
        "89.1% overall accuracy & 87.1% F1-Score on 15% validation split",
        "0.2–0.5s inference latency across 9 live + historical signals",
        "10-year multi-API spatial dataset (2,555 daily records)",
      ],
      id: [
        "Akurasi total 89.1% & F1-Score 87.1% pada split validasi 15%",
        "Latensi inferensi 0.2–0.5 detik lintas 9 fitur sensor lingkungan",
        "Integrasi data spasial 10 tahun (2.555 baris observasi harian)",
      ],
    },
    headlineMetric: "89.1% Accuracy • 87.1% F1 • 0.2–0.5s Inference Latency",
    tags: ["Random Forest", "Streamlit", "Open-Meteo API", "Folium", "Plotly", "Sensor Fusion"],
    programmingLanguage: "Python",
    githubUrl: "https://github.com/Farrel4411l/awasbanjir.com",
    accent: "blue",
  },
  {
    slug: "few-shot-defect-detector",
    title: "Few-Shot Industrial Defect Detection (Florence-2 vs. YOLOv10)",
    shortTitle: "Florence-2 QLoRA vs. YOLOv10",
    category: "ML & Computer Vision",
    year: "2026",
    lastModified: "2026-09-20",
    image: "/projects/florence-yolo-mvtec.jpg",
    summary: {
      en: "Computer vision benchmark comparing 4-bit QLoRA fine-tuned Microsoft Florence-2-base Vision-Language Models against YOLOv10 on small-sample industrial defect detection across 15 MVTec AD categories.",
      id: "Studi komparatif Computer Vision yang membandingkan Vision-Language Model Microsoft Florence-2-base (fine-tuning 4-bit QLoRA) terhadap YOLOv10 pada deteksi cacat industri sampel terbatas di 15 kelas MVTec AD.",
    },
    architectureDetails: {
      en: [
        "Built automated preprocessing, 4-bit BitsAndBytes PEFT QLoRA fine-tuning (768x768 resolution, 20 epochs), and resumable evaluation across all 15 MVTec AD object/texture categories.",
        "Parsed Florence-2 <loc_x> coordinate tokens into region-level pixel masks for unified F1, ROC-AUC, precision, and recall evaluation against YOLOv10.",
      ],
      id: [
        "Membangun pipeline prapemrosesan, pelatihan QLoRA 4-bit BitsAndBytes PEFT (resolusi 768x768, 20 epoch), dan evaluasi otomatis pada 15 kategori produk MVTec AD.",
        "Memproyeksikan token koordinat <loc_x> Florence-2 menjadi mask piksel tingkat area untuk evaluasi F1, ROC-AUC, presisi, dan recall yang setara terhadap YOLOv10.",
      ],
    },
    metrics: {
      en: [
        "Evaluated across 15 MVTec AD industrial anomaly categories",
        "4-bit QLoRA VLM adaptation for low-sample visual QA inspection",
      ],
      id: [
        "Dievaluasi menyeluruh pada 15 kategori anomali manufaktur MVTec AD",
        "Adaptasi VLM QLoRA 4-bit hemat memori untuk inspeksi visual sampel kecil",
      ],
    },
    headlineMetric: "Florence-2 4-Bit QLoRA vs. YOLOv10 • 15 MVTec AD Categories",
    tags: ["Florence-2 VLM", "YOLOv10", "QLoRA PEFT", "OpenCV", "PyTorch", "MVTec AD"],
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
    lastModified: "2026-06-26",
    image: "/projects/steam-xgboost.jpg",
    summary: {
      en: "Large-scale data engineering and XGBoost classification pipeline processing 239,664 records from a 28-year Steam catalog to predict minimum system RAM tiers.",
      id: "Pipeline data engineering skala besar dan klasifikasi XGBoost yang memproses 239.664 baris katalog Steam selama 28 tahun untuk memprediksi kelas kebutuhan minimum RAM.",
    },
    architectureDetails: {
      en: [
        "Executed a 5-stage anomaly-cleaning pipeline refining >48.5 MB of raw unstructured catalog specs into 204,071 clean training rows across 30 engineered features.",
        "Trained a 4-tier multi-class XGBoost classifier alongside visual notebooks tracking 28 years of PC hardware, genre, and publisher evolution.",
      ],
      id: [
        "Menjalankan pembersihan data 5 tahap yang menyaring >48.5 MB spesifikasi mentah menjadi 204.071 sampel bersih dengan 30 kolom fitur.",
        "Melatih model klasifikasi multi-kelas XGBoost 4 tingkat disertai analisis evolusi spesifikasi PC, genre, dan harga game selama 28 tahun.",
      ],
    },
    metrics: {
      en: [
        "80.51% weighted accuracy across 4 RAM tiers (~5s execution)",
        "239,664 raw records cleaned to 204,071 structured training rows",
      ],
      id: [
        "Akurasi tertimbang 80.51% lintas 4 kelas RAM (latensi ~5 detik)",
        "239.664 data mentah dibersihkan menjadi 204.071 data latih terstruktur",
      ],
    },
    headlineMetric: "239,664 Steam Records • 80.51% Weighted Accuracy",
    tags: ["XGBoost", "Data Engineering", "Jupyter", "Scikit-learn", "Python"],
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
    lastModified: "2026-09-19",
    image: "/projects/obe-android.jpg",
    summary: {
      en: "Native Android (Java 11) mobile application built on MVVM architecture to map university Outcome-Based Education (OBE) structures including Study Programs, CPL, CPMK, RPS, and assessments.",
      id: "Aplikasi mobile native Android (Java 11) berarsitektur MVVM untuk memetakan kurikulum Outcome-Based Education (OBE) kampus mencakup Program Studi, CPL, CPMK, RPS, dan asesmen.",
    },
    architectureDetails: {
      en: [
        "Implemented clean Model-View-ViewModel (MVVM) separation with LiveData, Repository pattern, Retrofit + OkHttp REST networking, and Gson parsing.",
        "Targeted Android 7.0 to Android 14 (API 24–34) with Material Design UI, local study notes, and Google Play Services location utilities.",
      ],
      id: [
        "Menerapkan pemisahan arsitektur MVVM dengan LiveData, Repository pattern, komunikasi REST API Retrofit + OkHttp, serta serialisasi Gson.",
        "Mendukung Android 7.0 hingga Android 14 (API 24–34) dengan komponen Material Design, catatan lokal, dan layanan lokasi Google Play Services.",
      ],
    },
    metrics: {
      en: [
        "Complete CPL / CPMK / Bahan Kajian / RPS / RTM mapping modules",
        "MVVM + Retrofit REST architecture across Android API 24–34",
      ],
      id: [
        "Modul pemetaan lengkap CPL / CPMK / Bahan Kajian / RPS / RTM",
        "Arsitektur MVVM + Retrofit REST untuk Android API 24–34",
      ],
    },
    headlineMetric: "Java 11 MVVM • Retrofit + LiveData • Android API 24–34",
    tags: ["Java 11", "Android MVVM", "Retrofit", "OkHttp", "Material Design"],
    programmingLanguage: "Java",
    githubUrl:
      "https://github.com/Farrel4411l/mobile-application-to-support-the-OBE-curriculum",
    accent: "emerald",
  },
];

export interface AdditionalRepository {
  title: string;
  subtitle: BiText;
  description: BiText;
  tags: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  note?: BiText;
}

export const ADDITIONAL_REPOSITORIES: AdditionalRepository[] = [
  {
    title: "Tekno Game — HTML5 Web Game Portal",
    subtitle: {
      en: "Next.js App Router Portal",
      id: "Portal Web Next.js App Router",
    },
    description: {
      en: "HTML5 web game catalog built for PT Teknotama Prakarsa Mulia with category filtering, fullscreen play controls, and persistent local leaderboards.",
      id: "Portal katalog game HTML5 PT Teknotama Prakarsa Mulia dengan pencarian kategori, layar penuh, dan penyimpanan skor lokal di browser.",
    },
    tags: ["Next.js", "JavaScript", "HTML5 Games"],
    image: "/projects/teknogames.jpg",
    githubUrl: "https://github.com/ImmanuelValentino/Teknogames",
    liveUrl: "https://teknogames.vercel.app/games",
  },
  {
    title: "Teknotama IT BOQ Calculator & SEO",
    subtitle: {
      en: "Enterprise B2B Infrastructure Tool",
      id: "Kalkulator Infrastruktur IT B2B",
    },
    description: {
      en: "Interactive Bill of Quantities simulator for Cat6/Cat6A LAN, Fiber Optic, Wi-Fi 6, NVR CCTV, and Server UPS with full Schema.org @graph SEO.",
      id: "Simulator Bill of Quantities (BOQ) untuk kabel LAN Cat6/Cat6A, Fiber Optic, Wi-Fi 6, NVR CCTV, dan UPS Server beroptimasi Schema.org @graph.",
    },
    tags: ["JavaScript", "Technical SEO", "Schema.org"],
    image: "/projects/teknotama-boq.jpg",
    liveUrl: "https://teknotama.com/kalkulator-boq-it.html",
  },
  {
    title: "Information Systems Portal (v2)",
    subtitle: {
      en: "Academic Web Platform",
      id: "Portal Web Program Studi",
    },
    description: {
      en: "Modern academic showcase featuring scroll-choreographed sections, typewriter hero, curriculum breakdown, and Vercel Analytics.",
      id: "Portal akademik modern dengan animasi scroll halus, efek typewriter, kurikulum interaktif, dan integrasi Vercel Analytics.",
    },
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/sisfo-v2.jpg",
    githubUrl: "https://github.com/Farrel4411l/sistem-informasi-v2",
    liveUrl: "https://sistem-informasi-v2.vercel.app",
  },
  {
    title: "Ashes of Oakhaven: The Hollow Crown",
    subtitle: {
      en: "Web-Native 2D Action RPG",
      id: "Game 2D Action RPG Berbasis Web",
    },
    description: {
      en: "Collaborative 2D top-down Action RPG migrated from Pygame to 100% Web-Native HTML5 Canvas, Vanilla JS, and PHP 7.2 backend (Docker & cPanel ready).",
      id: "Game 2D top-down Action RPG kolaboratif yang dimigrasi penuh ke Web-Native HTML5 Canvas, Vanilla JS, dan backend PHP 7.2 (siap Docker & cPanel).",
    },
    tags: ["HTML5 Canvas", "JavaScript", "PHP 7.2", "Docker"],
    image: "/projects/ashes-oakhaven.jpg",
    githubUrl: "https://github.com/ImmanuelValentino/game",
  },
  {
    title: "PropList Desktop Property CRM",
    subtitle: {
      en: "Offline-First Java 17 Desktop App",
      id: "Aplikasi Desktop Java 17 Offline-First",
    },
    description: {
      en: "Collaborative Java 17 Swing & SQLite desktop app for property catalog KPIs, buyer tracking, multi-photo galleries, and privacy-safe WhatsApp offers.",
      id: "Aplikasi desktop kolaboratif Java 17 Swing & SQLite untuk manajemen katalog properti, pelacakan pembeli, galeri foto, dan penawaran WhatsApp.",
    },
    tags: ["Java 17", "Swing UI", "SQLite"],
    githubUrl: "https://github.com/claudya007/PropListApp",
  },
  {
    title: "Gemini 2.5 Flash Multi-Turn Chatbot",
    subtitle: {
      en: "Generative AI Web Service",
      id: "Layanan Web Generative AI",
    },
    description: {
      en: "Express 5 REST service integrating @google/genai (gemini-2.5-flash) multi-turn conversation state with a clean web chat interface.",
      id: "Layanan REST Express 5 yang mengintegrasikan @google/genai (gemini-2.5-flash) percakapan multi-giliran dengan antarmuka chat ringan.",
    },
    tags: ["Node.js", "Express 5", "Gemini API"],
    githubUrl: "https://github.com/Farrel4411l/gemini-ai-api-project",
  },
  {
    title: "Automation Surat Humas",
    subtitle: {
      en: "Campus Document Automation",
      id: "Otomasi Dokumen Humas Kampus",
    },
    description: {
      en: "Express + PDFKit automation service generating bulk official university PR letters packaged dynamically into downloadable ZIP archives.",
      id: "Layanan otomasi Express + PDFKit untuk menghasilkan surat resmi humas kampus secara massal dalam arsip ZIP siap unduh.",
    },
    tags: ["Node.js", "PDFKit", "Archiver"],
    githubUrl: "https://github.com/ElloMelvin/Automation-Surat-Humas",
  },
  {
    title: "CodeSwipe & Crypto Market Flutter Apps",
    subtitle: {
      en: "Cross-Platform Mobile Engineering",
      id: "Pengembangan Aplikasi Mobile Flutter",
    },
    description: {
      en: "Flutter mobile apps including CodeSwipe (Flask + Supabase swipe-based coding lessons) and a Firebase-backed Crypto Market tracker.",
      id: "Aplikasi mobile Flutter mencakup CodeSwipe (belajar koding interaktif berbasis Flask + Supabase) serta pelacak pasar kripto berbasis Firebase.",
    },
    tags: ["Flutter", "Dart", "Flask", "Supabase", "Firebase"],
    githubUrl: "https://github.com/Farrel4411l/Crypto-Market-Android-Studio",
  },
];

export interface SkillCategory {
  title: BiText;
  accent: "rose" | "blue" | "emerald";
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: {
      en: "AI, LLMs & Machine Learning",
      id: "AI, LLM & Machine Learning",
    },
    accent: "rose",
    skills: [
      "Python & PyTorch (bf16 / CUDA)",
      "Trainable RAG & Hybrid RRF (BM25 + BGE-M3)",
      "QLoRA & PEFT (Qwen2.5 / Florence-2)",
      "NLI Verifiers (mDeBERTa-v3 / IndoBERT)",
      "LangGraph Multi-Agent Systems",
      "Google Gemini API Integration",
      "YOLOv10, OpenCV & XGBoost",
      "RAGAS & Statistical Evaluation",
    ],
  },
  {
    title: {
      en: "Full-Stack, Desktop & Mobile",
      id: "Full-Stack, Desktop & Mobile",
    },
    accent: "blue",
    skills: [
      "Next.js 16 & React 19",
      "TypeScript & Tailwind CSS",
      "Three.js Interactive 3D WebGL",
      "FastAPI & Flask",
      "Node.js, Express & EJS SSR",
      "Java 17 (Swing FlatLaf & Android MVVM)",
      "Flutter (Dart) & Streamlit",
    ],
  },
  {
    title: {
      en: "Data, Cloud & Security Infrastructure",
      id: "Data, Cloud & Infrastruktur Keamanan",
    },
    accent: "emerald",
    skills: [
      "Supabase (PostgreSQL RLS & Object Storage)",
      "pgvector & ChromaDB Vector Stores",
      "ETL Data Pipelines (Dicoding Certified)",
      "SQLite, MySQL & Firebase",
      "Docker, GitHub Actions CI/CD & Vercel",
      "SHA-256 Custody Ledgers & RBAC/CSRF",
      "Technical SEO & Schema.org JSON-LD",
    ],
  },
];

export interface FaqItem {
  question: BiText;
  answer: BiText;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: {
      en: "Who is Muhammad Farrel Haidar?",
      id: "Siapa Muhammad Farrel Haidar?",
    },
    answer: {
      en: "Muhammad Farrel Haidar (GitHub: Farrel4411l) is an Indonesian AI & Machine Learning Engineer, registered HAKI software creator (#001610399), and Informatics Engineering undergraduate (Batch 2024, Semester 5) at Institut Bisnis dan Informatika Kwik Kian Gie in Jakarta, Indonesia.",
      id: "Muhammad Farrel Haidar (GitHub: Farrel4411l) adalah AI & Machine Learning Engineer asal Jakarta, pemegang Hak Cipta Program Komputer HAKI Kemenkum RI (#001610399), serta mahasiswa S1 Teknik Informatika (Angkatan 2024, Semester 5) di Institut Bisnis dan Informatika Kwik Kian Gie.",
    },
  },
  {
    question: {
      en: "What flagship AI & LLM systems has Muhammad Farrel Haidar engineered?",
      id: "Apa saja sistem unggulan AI & LLM yang telah dibangun Muhammad Farrel Haidar?",
    },
    answer: {
      en: "His flagship AI works include Trainable ACV-RAG with the 16,000-pair NusantaraClaim-16K dataset and 4 fine-tuned local verifiers (0.9444 Faithfulness at $0 checker API cost, +40.75 pp Precision@10); 4-bit QLoRA fine-tuning of Qwen2.5-7B-Instruct with Hybrid RAG for PPh 21 tax unit testing (96.1% Pass@1, 96.0% Recall@3); IndoBERT sentiment benchmarking on 12,777 reviews (+22.34 pp Neutral F1); LangGraph 3-agent RAG; and Teknotama B2B CRM v2.1 powered by Google Gemini AI.",
      id: "Karya unggulan AI beliau mencakup Trainable ACV-RAG dengan dataset NusantaraClaim-16K (16.000 klaim) & 4 model verifier lokal (0.9444 Faithfulness dengan $0 biaya API checker, +40.75 pp Precision@10); fine-tuning Qwen2.5-7B 4-bit QLoRA + Hybrid RAG untuk otomasi unit test PPh 21 (96.1% Pass@1, 96.0% Recall@3); studi IndoBERT 12.777 ulasan (+22.34 pp Neutral F1); Multi-Agent LangGraph RAG; serta Teknotama B2B CRM v2.1 berfitur Google Gemini AI.",
    },
  },
  {
    question: {
      en: "What intellectual property (HAKI), certifications, and organizational roles does he hold?",
      id: "Apa pencapaian HAKI, sertifikasi resmi, dan pengalaman organisasi yang dimiliki?",
    },
    answer: {
      en: "He holds Republic of Indonesia Computer Program Copyright HAKI No. 001610399 for WEB IC (informaticscommunity.com), Dicoding's Fundamental Data Processing certification (70 hours, ID N9ZO02D38XG5), IBM Granite & Generative AI credentials, and Wadhwani Foundation's Employability Skills certificate (99% score). At Informatics Community, he completed his full maximum tenure as Head of Scientific Division (2025–2026) and continues as a Scientific Division Member, alongside his internship at PT Teknotama Prakarsa Mulia.",
      id: "Beliau memegang Hak Cipta Program Komputer HAKI Kemenkum RI No. 001610399 atas WEB IC (informaticscommunity.com), sertifikasi Belajar Fundamental Pemrosesan Data Dicoding (70 jam, ID N9ZO02D38XG5), sertifikasi IBM Granite & Generative AI, serta sertifikat Wadhwani Foundation (skor 99%). Di Informatics Community, beliau telah menuntaskan masa jabatan maksimal sebagai Ketua Divisi Keilmuan (2025–2026) dan kini aktif sebagai Anggota Divisi Keilmuan, di samping pengalaman magang di PT Teknotama Prakarsa Mulia.",
    },
  },
  {
    question: {
      en: "How does the live AI Assistant on this portfolio work?",
      id: "Bagaimana cara kerja Asisten AI interaktif di website portofolio ini?",
    },
    answer: {
      en: "The interactive AI Lab on /ai-lab implements Farrel's own Hybrid ACV-RAG architecture: queries pass through an Intent & Language Router, retrieve grounded portfolio evidence via Okapi BM25 + N-Gram Cosine Vector Search fused with Reciprocal Rank Fusion (RRF), generate answers via Server Hybrid/Cloud LLM or in-browser WebGPU Qwen2.5-0.5B-Instruct (4-bit), and audit every sentence through an Atomic Claim Grounding Verifier.",
      id: "AI Lab interaktif di halaman /ai-lab mengimplementasikan langsung arsitektur Hybrid ACV-RAG rancangan Farrel: pertanyaan melewati Intent & Language Router, mengambil bukti portofolio melalui Okapi BM25 + N-Gram Vector Search dengan Reciprocal Rank Fusion (RRF), menghasilkan jawaban lewat Server Hybrid/Cloud LLM atau model neural lokal WebGPU Qwen2.5-0.5B-Instruct (4-bit) di browser, lalu memverifikasi tiap klaim dengan Atomic Claim Verifier.",
    },
  },
];

export function getProjectBySlug(slug: string): FeaturedProject | undefined {
  return FEATURED_PROJECTS.find((p) => p.slug === slug);
}
