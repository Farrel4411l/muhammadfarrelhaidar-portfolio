"use client";

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  FileCode2,
  Layers,
  Loader2,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  User,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";
import {
  verifyAtomicClaims,
  type ChatTurn,
  type RagPipelineTrace,
} from "@/lib/rag-engine";

type RuntimeMode = "hybrid_server" | "webgpu_qwen";
type InspectorTab = "retrieval" | "verifier" | "blueprint";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  engineBadge?: string;
  faithfulness?: number;
  sources?: Array<{ id: string; title: string; route: string }>;
}

interface WebLlmEngineLike {
  chat: {
    completions: {
      create: (opts: {
        messages: Array<{ role: string; content: string }>;
        temperature?: number;
        max_tokens?: number;
        stream?: boolean;
      }) => Promise<AsyncIterable<{ choices?: Array<{ delta?: { content?: string } }> }>>;
    };
  };
}

const PRESET_PROMPTS = [
  {
    en: "Explain Trainable ACV-RAG & the NusantaraClaim-16K dataset",
    id: "Jelaskan riset Trainable ACV-RAG & dataset NusantaraClaim-16K",
  },
  {
    en: "How does QLoRA Qwen2.5-7B + Hybrid RAG work in 5.24 GB VRAM?",
    id: "Bagaimana QLoRA Qwen2.5-7B + Hybrid RAG bekerja di 5.24 GB VRAM?",
  },
  {
    en: "Tell me about HAKI Copyright #001610399 & Teknotama B2B CRM",
    id: "Ceritakan tentang HAKI #001610399 & Teknotama B2B CRM Gemini AI",
  },
  {
    en: "Compare Trainable ACV-RAG vs. Multi-Agent LangGraph RAG",
    id: "Bandingkan Trainable ACV-RAG vs Multi-Agent LangGraph RAG",
  },
  {
    en: "Why should our team hire Farrel as an AI Engineer?",
    id: "Mengapa tim kami harus merekrut Farrel sebagai AI Engineer?",
  },
];

function renderFormattedContent(text: string) {
  const lines = text.split("\n");
  return lines.map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={idx} className="h-2.5" />;
    }
    const isBullet = /^[-•*]\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed);
    const cleanLine = trimmed.replace(/^[-•*]\s+/, "");

    // Split inline **bold** and *italic*
    const parts = cleanLine.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    const formatted = parts.map((part, pIdx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={pIdx} className="text-white font-semibold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
        return (
          <em key={pIdx} className="text-cyan-200 not-italic font-medium">
            {part.slice(1, -1)}
          </em>
        );
      }
      return <span key={pIdx}>{part}</span>;
    });

    if (isBullet && !/^\d+\.\s+/.test(trimmed)) {
      return (
        <div key={idx} className="flex items-start gap-2 pl-1 my-1">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
          <p className="text-sm text-gray-200 leading-relaxed">{formatted}</p>
        </div>
      );
    }

    return (
      <p key={idx} className="text-sm text-gray-200 leading-relaxed my-1">
        {formatted}
      </p>
    );
  });
}

const subscribeNoop = () => () => {};
const getWebGpuClientSnapshot = () =>
  typeof navigator !== "undefined" && "gpu" in navigator;
const getWebGpuServerSnapshot = () => false;

export default function AiStudioLab({ initialQuery }: { initialQuery?: string }) {
  const { locale, t } = useLanguage();
  const [runtimeMode, setRuntimeMode] = useState<RuntimeMode>("hybrid_server");
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>("retrieval");
  const [input, setInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeStage, setActiveStage] = useState<number>(0);
  const webGpuSupported = useSyncExternalStore(
    subscribeNoop,
    getWebGpuClientSnapshot,
    getWebGpuServerSnapshot
  );
  const [webLlmLoadText, setWebLlmLoadText] = useState<string>("");
  const [webLlmReady, setWebLlmReady] = useState<boolean>(false);

  const webLlmRef = useRef<WebLlmEngineLike | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const autoRanQueryRef = useRef<boolean>(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-0",
      role: "assistant",
      content:
        locale === "id"
          ? "Halo! Saya **Farrel AI** — asisten interaktif bertenaga **Hybrid ACV-RAG** rancangan **Muhammad Farrel Haidar**. Silakan ketik pertanyaan bebas atau klik topik di bawah, lalu amati **telemetri BM25 + Vector RRF + Atomic Claim Verifier** menyala secara *real-time* di panel arsitektur sebelah kanan."
          : "Welcome! I am **Farrel AI** — an interactive assistant running **Muhammad Farrel Haidar's Hybrid ACV-RAG** architecture. Ask any question below (in English or Bahasa Indonesia) and watch the **BM25 + Vector RRF + Atomic Claim Verifier** telemetry light up in real time on the right.",
      engineBadge: "Hybrid ACV-RAG Ready",
      faithfulness: 1.0,
    },
  ]);

  const [trace, setTrace] = useState<RagPipelineTrace | null>(null);

  useEffect(() => {
    const el = chatScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isGenerating]);

  const ensureWebGpuEngine = useCallback(async (): Promise<WebLlmEngineLike | null> => {
    if (webLlmRef.current) return webLlmRef.current;
    if (!webGpuSupported) return null;

    setWebLlmLoadText(
      t(
        "Initializing WebGPU & downloading 4-bit Qwen2.5-0.5B-Instruct weights...",
        "Menginisialisasi WebGPU & mengunduh bobot 4-bit Qwen2.5-0.5B-Instruct..."
      )
    );

    // Dynamic browser-only ESM import so Next.js server bundle stays 0 KB heavier
    const importer = new Function(
      'return import("https://esm.run/@mlc-ai/web-llm")'
    ) as () => Promise<{
      CreateMLCEngine: (
        model: string,
        opts: { initProgressCallback: (p: { text: string }) => void }
      ) => Promise<WebLlmEngineLike>;
    }>;

    const webllm = await importer();
    const engine = await webllm.CreateMLCEngine(
      "Qwen2.5-0.5B-Instruct-q4f16_1-MLC",
      {
        initProgressCallback: (report) => {
          setWebLlmLoadText(report.text);
        },
      }
    );

    webLlmRef.current = engine;
    setWebLlmReady(true);
    setWebLlmLoadText("");
    return engine;
  }, [webGpuSupported, t]);

  const handleSelectWebGpuMode = async () => {
    if (!webGpuSupported) return;
    setRuntimeMode("webgpu_qwen");
    if (!webLlmRef.current) {
      try {
        await ensureWebGpuEngine();
      } catch {
        setWebLlmLoadText(
          t(
            "WebGPU initialization unavailable on this GPU/driver — falling back to Server Hybrid ACV-RAG.",
            "WebGPU gagal dimuat pada GPU/driver ini — beralih otomatis ke Server Hybrid ACV-RAG."
          )
        );
        setRuntimeMode("hybrid_server");
      }
    }
  };

  const sendQuery = useCallback(
    async (rawQuery: string) => {
      const trimmed = rawQuery.trim();
      if (!trimmed || isGenerating) return;

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        content: trimmed,
      };

      const historySnapshot: ChatTurn[] = messages
        .slice(-6)
        .map((m) => ({ role: m.role, content: m.content }));

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsGenerating(true);
      setActiveStage(1);

      try {
        if (runtimeMode === "webgpu_qwen" && webGpuSupported) {
          // 1. Fetch grounded Hybrid RRF chunks from server
          setActiveStage(2);
          const retRes = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              message: trimmed,
              history: historySnapshot,
              locale,
              retrieveOnly: true,
            }),
          });
          const retData = (await retRes.json()) as {
            trace: RagPipelineTrace;
          };

          setActiveStage(3);
          const engine = await ensureWebGpuEngine();
          if (!engine) {
            throw new Error("WebGPU unavailable");
          }

          setActiveStage(4);
          const assistantId = `a-${Date.now()}`;
          setMessages((prev) => [
            ...prev,
            {
              id: assistantId,
              role: "assistant",
              content: "",
              engineBadge: "WebGPU • Qwen2.5-0.5B-Instruct (q4f16)",
              sources: retData.trace.retrievedChunks.slice(0, 3).map((c) => ({
                id: c.id,
                title: c.title,
                route: c.route,
              })),
            },
          ]);

          const tGen0 = performance.now();
          const stream = await engine.chat.completions.create({
            messages: [
              { role: "system", content: retData.trace.systemPromptPreview },
              ...historySnapshot.slice(-2),
              { role: "user", content: trimmed },
            ],
            temperature: 0.2,
            max_tokens: 380,
            stream: true,
          });

          let streamedText = "";
          for await (const chunk of stream) {
            const delta = chunk?.choices?.[0]?.delta?.content || "";
            if (delta) {
              streamedText += delta;
              const snapshot = streamedText;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId ? { ...m, content: snapshot } : m
                )
              );
            }
          }
          const genMs = Math.round(performance.now() - tGen0);

          // Stage 5: Run ACV-RAG Atomic Claim Verifier on WebGPU neural output
          setActiveStage(5);
          const tVer0 = performance.now();
          const { claims, faithfulnessScore } = verifyAtomicClaims(
            streamedText,
            retData.trace.retrievedChunks
          );
          const verMs = Math.max(1, Math.round(performance.now() - tVer0));

          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? { ...m, faithfulness: faithfulnessScore }
                : m
            )
          );

          setTrace({
            ...retData.trace,
            engineUsed: "Client WebGPU • Qwen2.5-0.5B-Instruct (4-bit q4f16 MLC)",
            generationLatencyMs: genMs,
            verificationLatencyMs: verMs,
            latencyMs: retData.trace.retrievalLatencyMs + genMs + verMs,
            completionTokensEstimate: Math.round(streamedText.length / 4),
            faithfulnessScore,
            claimVerifications: claims,
          });
        } else {
          // Server Hybrid ACV-RAG / Cloud LLM mode
          setActiveStage(2);
          const res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              message: trimmed,
              history: historySnapshot,
              locale,
            }),
          });

          setActiveStage(4);
          const data = (await res.json()) as {
            answer: string;
            trace: RagPipelineTrace;
          };

          setActiveStage(5);
          setTrace(data.trace);

          const assistantId = `a-${Date.now()}`;
          const fullAnswer = data.answer || "No response generated.";

          // Smooth progressive token reveal for readable UX
          setMessages((prev) => [
            ...prev,
            {
              id: assistantId,
              role: "assistant",
              content: "",
              engineBadge: data.trace?.engineUsed?.includes("Gemini")
                ? "Gemini 2.5 Flash"
                : data.trace?.engineUsed?.includes("Groq")
                ? "Llama-3.3-70B"
                : "Hybrid ACV-RAG Engine",
              faithfulness: data.trace?.faithfulnessScore,
              sources: data.trace?.retrievedChunks?.slice(0, 3).map((c) => ({
                id: c.id,
                title: c.title,
                route: c.route,
              })),
            },
          ]);

          const words = fullAnswer.split(" ");
          const stepSize = Math.max(3, Math.ceil(words.length / 18));
          for (let i = stepSize; i <= words.length + stepSize; i += stepSize) {
            const slice = words.slice(0, i).join(" ");
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, content: slice } : m
              )
            );
            await new Promise((r) => setTimeout(r, 22));
          }
        }
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            content: t(
              "Connection error while executing RAG pipeline. Please retry.",
              "Terjadi kendala saat menjalankan pipeline RAG. Silakan coba kembali."
            ),
          },
        ]);
      } finally {
        setIsGenerating(false);
        setActiveStage(0);
      }
    },
    [
      isGenerating,
      messages,
      runtimeMode,
      webGpuSupported,
      locale,
      ensureWebGpuEngine,
      t,
    ]
  );

  useEffect(() => {
    if (initialQuery && !autoRanQueryRef.current) {
      autoRanQueryRef.current = true;
      void sendQuery(initialQuery);
    }
  }, [initialQuery, sendQuery]);

  const handleReset = () => {
    setTrace(null);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        content: t(
          "Session reset. Ask anything about Muhammad Farrel Haidar's AI research, HAKI, projects, or RAG architecture!",
          "Sesi direset. Silakan tanyakan apa saja mengenai riset AI, HAKI, proyek, atau arsitektur RAG Muhammad Farrel Haidar!"
        ),
        engineBadge: "Hybrid ACV-RAG Ready",
        faithfulness: 1.0,
      },
    ]);
  };

  const pipelineStages = [
    {
      num: 1,
      title: t("Intent & Guardrail", "Router & Guardrail"),
      sub: trace
        ? `${trace.detectedLocale.toUpperCase()} • ${trace.intent}`
        : t("EN/ID + Coreference", "ID/EN + Koreferensi"),
    },
    {
      num: 2,
      title: t("Hybrid RRF Search", "Hybrid RRF Search"),
      sub: trace
        ? `BM25 + Vec (${trace.retrievalLatencyMs}ms)`
        : "BM25 + Cosine RRF",
    },
    {
      num: 3,
      title: t("Grounded Prompt", "Perakitan Konteks"),
      sub: trace
        ? `~${trace.promptTokensEstimate} tokens`
        : "Top-4 [CTX] Window",
    },
    {
      num: 4,
      title: t("LLM Inference", "Inferensi LLM"),
      sub: trace
        ? `${trace.generationLatencyMs}ms`
        : runtimeMode === "webgpu_qwen"
        ? "Qwen2.5-0.5B q4"
        : "Server / Cloud",
    },
    {
      num: 5,
      title: t("ACV-RAG Verifier", "Verifier ACV-RAG"),
      sub: trace
        ? `Faithfulness ${trace.faithfulnessScore}`
        : t("Atomic Claim Audit", "Audit Klaim Atomik"),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Live 5-Stage Pipeline Architecture Strip */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white/[0.025] border border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
            <Activity className="w-4 h-4" />
            <span>
              {t(
                "LIVE 5-STAGE HYBRID ACV-RAG TELEMETRY GRAPH",
                "GRAF TELEMETRI 5-TAHAP HYBRID ACV-RAG SECARA LIVE"
              )}
            </span>
          </div>
          {trace && (
            <span className="text-xs font-mono text-emerald-300 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25">
              End-to-End: {trace.latencyMs} ms • Faithfulness:{" "}
              {(trace.faithfulnessScore * 100).toFixed(1)}%
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {pipelineStages.map((stage) => {
            const isRunning = activeStage === stage.num;
            const isCompleted = trace !== null && activeStage === 0;
            return (
              <div
                key={stage.num}
                className={`p-3.5 rounded-2xl border transition-all ${
                  isRunning
                    ? "bg-cyan-500/15 border-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.25)]"
                    : isCompleted
                    ? "bg-white/[0.03] border-emerald-400/30"
                    : "bg-white/[0.015] border-white/10"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-mono text-gray-400">
                    STAGE 0{stage.num}
                  </span>
                  {isRunning ? (
                    <Loader2 className="w-3.5 h-3.5 text-cyan-300 animate-spin" />
                  ) : isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                  )}
                </div>
                <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                  {stage.title}
                </p>
                <p className="text-[11px] font-mono text-cyan-300/90 mt-1 truncate">
                  {stage.sub}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Split Grid: Left = Interactive Chat, Right = Architecture & Evidence Inspector */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Interactive Chat Console */}
        <div className="lg:col-span-7 flex flex-col rounded-3xl bg-[#060811] border border-white/15 overflow-hidden shadow-2xl">
          {/* Chat Header + Runtime Switcher */}
          <div className="p-4 sm:px-6 border-b border-white/10 bg-white/[0.02] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-white">
                  Farrel AI — Portfolio RAG Engineer
                </h2>
                <p className="text-xs text-gray-400">
                  {runtimeMode === "webgpu_qwen"
                    ? webLlmReady
                      ? t(
                          "Running 4-Bit Qwen2.5-0.5B locally in WebGPU",
                          "Menjalankan Qwen2.5-0.5B 4-Bit lokal di WebGPU"
                        )
                      : t(
                          "Preparing local WebGPU Qwen2.5-0.5B...",
                          "Menyiapkan WebGPU lokal Qwen2.5-0.5B..."
                        )
                    : t(
                        "Hybrid BM25 + Vector RRF + Claim Verifier",
                        "Hybrid BM25 + Vector RRF + Verifier Klaim"
                      )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Runtime Mode Pills */}
              <div className="inline-flex p-1 rounded-full bg-black/60 border border-white/10 text-xs">
                <button
                  type="button"
                  onClick={() => setRuntimeMode("hybrid_server")}
                  className={`px-3 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                    runtimeMode === "hybrid_server"
                      ? "bg-white text-black"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    {t("Instant RAG", "RAG Instan")}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={!webGpuSupported}
                  onClick={() => void handleSelectWebGpuMode()}
                  title={
                    webGpuSupported
                      ? t(
                          "Run 4-bit quantized Qwen2.5-0.5B-Instruct directly on your browser GPU",
                          "Jalankan Qwen2.5-0.5B-Instruct 4-bit langsung di GPU browser Anda"
                        )
                      : t(
                          "WebGPU requires desktop Chrome/Edge",
                          "WebGPU membutuhkan browser Chrome/Edge desktop"
                        )
                  }
                  className={`px-3 py-1 rounded-full font-semibold transition-colors ${
                    !webGpuSupported
                      ? "text-gray-500 cursor-not-allowed"
                      : runtimeMode === "webgpu_qwen"
                      ? "bg-cyan-400 text-black cursor-pointer"
                      : "text-cyan-300 hover:text-white cursor-pointer"
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <Cpu className="w-3 h-3" />
                    WebGPU Qwen2.5
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleReset}
                aria-label={t("Reset conversation", "Reset percakapan")}
                className="p-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* WebGPU Model Download Progress Banner */}
          {webLlmLoadText && (
            <div className="px-5 py-2.5 bg-cyan-500/10 border-b border-cyan-400/25 text-xs font-mono text-cyan-200 flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
              <span className="truncate">{webLlmLoadText}</span>
            </div>
          )}

          {/* Chat Message Stream */}
          <div
            ref={chatScrollRef}
            className="h-[430px] sm:h-[470px] overflow-y-auto p-4 sm:p-6 space-y-5"
          >
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    isUser ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ${
                      isUser
                        ? "bg-blue-500/20 border-blue-400/35 text-blue-300"
                        : "bg-cyan-500/15 border-cyan-400/30 text-cyan-300"
                    }`}
                  >
                    {isUser ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                  </div>

                  <div
                    className={`max-w-[86%] rounded-2xl p-4 ${
                      isUser
                        ? "bg-blue-600/25 border border-blue-400/30 text-white"
                        : "bg-white/[0.035] border border-white/10 text-gray-200"
                    }`}
                  >
                    {!isUser && (msg.engineBadge || msg.faithfulness) && (
                      <div className="flex flex-wrap items-center gap-2 mb-2 pb-2 border-b border-white/10 text-[11px] font-mono">
                        {msg.engineBadge && (
                          <span className="text-cyan-300">{msg.engineBadge}</span>
                        )}
                        {typeof msg.faithfulness === "number" && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
                            Grounded {(msg.faithfulness * 100).toFixed(0)}%
                          </span>
                        )}
                      </div>
                    )}

                    <div>{renderFormattedContent(msg.content)}</div>

                    {/* Clickable Grounded Citation Pills */}
                    {!isUser && msg.sources && msg.sources.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] text-gray-400 mr-1">
                          {t("Citations:", "Sumber:")}
                        </span>
                        {msg.sources.map((src) => (
                          <Link
                            key={src.id}
                            href={src.route}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 hover:bg-cyan-500/20 text-cyan-200 border border-white/10 transition-colors"
                          >
                            <span>[{src.id}]</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isGenerating && (
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 pl-11">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>
                  {t(
                    "Retrieving RRF chunks & verifying atomic claims...",
                    "Mengambil dokumen RRF & memverifikasi klaim atomik..."
                  )}
                </span>
              </div>
            )}
          </div>

          {/* Preset Prompt Chips */}
          <div className="px-4 sm:px-6 py-3 bg-white/[0.015] border-t border-white/10">
            <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2">
              {t("Suggested Engineering Queries:", "Pertanyaan Rekomendasi:")}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_PROMPTS.map((p, idx) => {
                const label = locale === "id" ? p.id : p.en;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isGenerating}
                    onClick={() => void sendQuery(label)}
                    className="text-left text-xs px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-cyan-500/15 text-gray-200 hover:text-cyan-200 border border-white/10 hover:border-cyan-400/30 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuery(input);
            }}
            className="p-3 sm:p-4 border-t border-white/10 bg-black/50 flex items-center gap-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t(
                "Ask anything about Farrel's AI architectures, projects, HAKI, or skills...",
                "Tanyakan apa saja soal arsitektur AI, proyek, HAKI, atau skill Farrel..."
              )}
              aria-label={t("Chat message input", "Input pesan chat AI")}
              className="flex-1 bg-white/[0.04] border border-white/15 focus:border-cyan-400 rounded-full px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isGenerating || !input.trim()}
              aria-label={t("Send message", "Kirim pesan")}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-cyan-200 transition-colors disabled:opacity-40 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{t("Ask", "Kirim")}</span>
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: Live Architecture & Evidence Inspector */}
        <div className="lg:col-span-5 rounded-3xl bg-[#060811] border border-white/15 overflow-hidden shadow-2xl">
          {/* Inspector Tabs */}
          <div
            role="tablist"
            aria-label="LLM Architecture Inspector Tabs"
            className="grid grid-cols-3 border-b border-white/10 bg-white/[0.02] p-1.5 gap-1"
          >
            <button
              type="button"
              role="tab"
              id="tab-retrieval"
              aria-selected={inspectorTab === "retrieval"}
              aria-controls="panel-retrieval"
              onClick={() => setInspectorTab("retrieval")}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-2xl text-xs font-semibold transition-colors cursor-pointer ${
                inspectorTab === "retrieval"
                  ? "bg-white text-black"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>{t("RRF Chunks", "Retrieval RRF")}</span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-verifier"
              aria-selected={inspectorTab === "verifier"}
              aria-controls="panel-verifier"
              onClick={() => setInspectorTab("verifier")}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-2xl text-xs font-semibold transition-colors cursor-pointer ${
                inspectorTab === "verifier"
                  ? "bg-white text-black"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t("Claim Audit", "Audit Klaim")}</span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-blueprint"
              aria-selected={inspectorTab === "blueprint"}
              aria-controls="panel-blueprint"
              onClick={() => setInspectorTab("blueprint")}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-2xl text-xs font-semibold transition-colors cursor-pointer ${
                inspectorTab === "blueprint"
                  ? "bg-white text-black"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t("Blueprint", "Rancangan")}</span>
            </button>
          </div>

          {/* Tab Panel Content */}
          <div className="p-5 sm:p-6 max-h-[650px] overflow-y-auto">
            {inspectorTab === "retrieval" && (
              <div
                id="panel-retrieval"
                role="tabpanel"
                aria-labelledby="tab-retrieval"
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-cyan-400" />
                    <span>
                      {t(
                        "Hybrid Okapi BM25 + Vector RRF Top-4",
                        "Top-4 Dokumen Hybrid BM25 + Vector RRF"
                      )}
                    </span>
                  </h3>
                  {trace && (
                    <span className="text-xs font-mono text-cyan-300">
                      {trace.retrievalLatencyMs} ms
                    </span>
                  )}
                </div>

                {!trace ? (
                  <div className="p-6 rounded-2xl bg-white/[0.02] border border-dashed border-white/15 text-center text-xs text-gray-300 leading-relaxed">
                    {t(
                      "Send any message on the left to inspect real-time BM25 lexical scores, N-Gram cosine similarity, and Reciprocal Rank Fusion (RRF) evidence chunks retrieved from Farrel's knowledge base.",
                      "Kirim pertanyaan di panel kiri untuk melihat skor leksikal BM25, kemiripan vektor cosinus N-Gram, serta dokumen bukti Reciprocal Rank Fusion (RRF) secara langsung."
                    )}
                  </div>
                ) : (
                  <>
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono text-gray-300 space-y-1">
                      <div>
                        Intent:{" "}
                        <span className="text-cyan-300 font-semibold">
                          {trace.intent}
                        </span>{" "}
                        • Lang:{" "}
                        <span className="text-purple-300 font-semibold">
                          {trace.detectedLocale.toUpperCase()}
                        </span>
                      </div>
                      <div className="truncate">
                        Tokens:{" "}
                        <span className="text-gray-200">
                          [{trace.queryTokens.slice(0, 8).join(", ")}]
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {trace.retrievedChunks.map((chunk, idx) => (
                        <div
                          key={chunk.id}
                          className="p-4 rounded-2xl bg-white/[0.025] border border-white/10 space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[11px] font-mono text-cyan-300">
                                [CTX-{idx + 1}] • {chunk.id}
                              </span>
                              <h4 className="text-xs sm:text-sm font-bold text-white leading-snug">
                                {chunk.title}
                              </h4>
                            </div>
                            <span className="px-2 py-0.5 rounded-md bg-cyan-500/15 text-cyan-200 font-mono text-[11px] font-semibold shrink-0">
                              RRF {chunk.rrfScore.toFixed(3)}
                            </span>
                          </div>

                          {/* Dual BM25 & Vector Score Bars */}
                          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                            <div>
                              <div className="flex justify-between text-gray-300 mb-1">
                                <span>BM25</span>
                                <span>{chunk.bm25Score.toFixed(2)}</span>
                              </div>
                              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                                <div
                                  className="h-full bg-blue-400 rounded-full"
                                  style={{
                                    width: `${Math.min(
                                      100,
                                      Math.round(chunk.bm25Score * 100)
                                    )}%`,
                                  }}
                                />
                              </div>
                            </div>
                            <div>
                              <div className="flex justify-between text-gray-300 mb-1">
                                <span>Vec Cosine</span>
                                <span>{chunk.vectorScore.toFixed(2)}</span>
                              </div>
                              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                                <div
                                  className="h-full bg-purple-400 rounded-full"
                                  style={{
                                    width: `${Math.min(
                                      100,
                                      Math.round(chunk.vectorScore * 180)
                                    )}%`,
                                  }}
                                />
                              </div>
                            </div>
                          </div>

                          <p className="text-xs text-gray-300 line-clamp-3 leading-relaxed">
                            {chunk.snippet}
                          </p>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {inspectorTab === "verifier" && (
              <div
                id="panel-verifier"
                role="tabpanel"
                aria-labelledby="tab-verifier"
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>
                      {t(
                        "ACV-RAG Atomic Claim Audit",
                        "Audit Klaim Atomik ACV-RAG"
                      )}
                    </span>
                  </h3>
                  {trace && (
                    <span className="text-xs font-mono text-emerald-300">
                      Faithfulness: {(trace.faithfulnessScore * 100).toFixed(1)}%
                    </span>
                  )}
                </div>

                {!trace ? (
                  <div className="p-6 rounded-2xl bg-white/[0.02] border border-dashed border-white/15 text-center text-xs text-gray-300 leading-relaxed">
                    {t(
                      "After generating an answer, this panel decomposes every output sentence into atomic claims and audits lexical/entity support against retrieved [CTX] blocks—demonstrating Farrel's ACV-RAG anti-hallucination design.",
                      "Setelah jawaban dibuat, panel ini memecah kalimat jawaban menjadi klaim atomik dan memverifikasi keterdukungannya terhadap blok bukti [CTX]—mendemonstrasikan langsung algoritma anti-halusinasi ACV-RAG."
                    )}
                  </div>
                ) : (
                  <>
                    <div className="space-y-2.5">
                      {trace.claimVerifications.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-2xl bg-white/[0.025] border border-white/10 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 font-semibold">
                              ✓ {item.status} ({Math.round(item.confidence * 100)}%)
                            </span>
                            <span className="text-cyan-300">
                              ← {item.supportingChunkId}
                            </span>
                          </div>
                          <p className="text-xs text-gray-200 leading-relaxed">
                            &ldquo;{item.claim}&rdquo;
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Inspectable System Prompt Window */}
                    <div className="pt-3 border-t border-white/10">
                      <div className="flex items-center justify-between text-xs font-semibold text-gray-200 mb-2">
                        <span className="inline-flex items-center gap-1.5">
                          <FileCode2 className="w-3.5 h-3.5 text-blue-400" />
                          {t(
                            "Assembled Grounded System Prompt",
                            "System Prompt & Context Window Terakit"
                          )}
                        </span>
                        <span className="font-mono text-[11px] text-gray-400">
                          ~{trace.promptTokensEstimate} tok
                        </span>
                      </div>
                      <pre className="p-3 rounded-xl bg-black/70 border border-white/10 text-[11px] font-mono text-gray-300 overflow-x-auto max-h-44 whitespace-pre-wrap">
                        {trace.systemPromptPreview}
                      </pre>
                    </div>
                  </>
                )}
              </div>
            )}

            {inspectorTab === "blueprint" && (
              <div
                id="panel-blueprint"
                role="tabpanel"
                aria-labelledby="tab-blueprint"
                className="space-y-4 text-xs sm:text-sm text-gray-300 leading-relaxed"
              >
                <h3 className="text-base font-bold text-white">
                  {t(
                    "How Farrel Designed & Integrated This LLM Architecture",
                    "Bagaimana Farrel Merancang & Mengintegrasikan Arsitektur LLM Ini"
                  )}
                </h3>

                <div className="p-4 rounded-2xl bg-cyan-500/5 border border-cyan-400/20 space-y-1.5">
                  <p className="font-bold text-cyan-300">
                    1. {t("Hybrid BM25 + Vector RRF (Solving Entity Misses)", "Hybrid BM25 + Vector RRF (Anti False-Refusal)")}
                  </p>
                  <p className="text-xs text-gray-300">
                    {t(
                      "In Farrel's NusantaraFact-250 study, dense-only embeddings suffered a 24.78% false refusal rate on domain-specific Indonesian entities (like 'HAKI #001610399' or 'PPh 21 TER'). Fusing Okapi BM25 lexical scoring with N-Gram vector cosine similarity via Reciprocal Rank Fusion lifted Precision@10 by +40.75 pp (0.5025 → 0.9100).",
                      "Dalam riset NusantaraFact-250 Farrel, pencarian vektor murni mengalami 24.78% false refusal pada entitas spesifik (seperti 'HAKI #001610399' atau 'PPh 21 TER'). Menggabungkan skor leksikal Okapi BM25 dan vektor cosinus N-Gram lewat Reciprocal Rank Fusion menaikkan Precision@10 sebesar +40.75 pp (0.5025 → 0.9100)."
                    )}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-purple-500/5 border border-purple-400/20 space-y-1.5">
                  <p className="font-bold text-purple-300">
                    2. {t("Multi-Runtime Inference (Edge WebGPU + Serverless)", "Inferensi Multi-Runtime (WebGPU Lokal + Serverless)")}
                  </p>
                  <p className="text-xs text-gray-300">
                    {t(
                      "Echoing Farrel's 4-bit QLoRA Qwen2.5-7B edge deployment (5.24 GB VRAM), visitors can switch between <80ms Server Hybrid/Cloud inference (/api/chat supporting Gemini 2.5 Flash & Llama-3.3-70B) and 100% client-side WebGPU 4-bit Qwen2.5-0.5B-Instruct running inside browser VRAM with $0 server cost.",
                      "Mencerminkan riset QLoRA 4-bit Qwen2.5-7B Farrel di 5.24 GB VRAM, pengunjung dapat memilih antara inferensi Server Hybrid/Cloud <80ms (/api/chat mendukung Gemini 2.5 Flash & Llama-3.3-70B) atau menjalankan model neural 4-bit Qwen2.5-0.5B-Instruct 100% lokal di GPU browser dengan biaya server $0."
                    )}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-400/20 space-y-1.5">
                  <p className="font-bold text-emerald-300">
                    3. {t("Atomic Claim-Level Verification (ACV-RAG)", "Verifikasi Tingkat Klaim Atomik (ACV-RAG)")}
                  </p>
                  <p className="text-xs text-gray-300">
                    {t(
                      "Instead of letting an LLM rewrite entire paragraphs unchecked (which caused 32.5% regression in Self-RAG), every generated response is decomposed into atomic sentences and cross-checked against the retrieved [CTX] evidence window.",
                      "Alih-alih membiarkan LLM menulis ulang seluruh paragraf tanpa kendali (yang memicu regresi 32.5% pada Self-RAG), setiap kalimat output dipecah menjadi klaim atomik dan diaudit kesesuaiannya terhadap blok bukti [CTX]."
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
