"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, HelpCircle, UserCheck } from "lucide-react";
import { FAQ_ITEMS, PERSON } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n-context";

export default function AboutFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  return (
    <section
      id="profile-faq"
      aria-labelledby="profile-faq-heading"
      className="py-20 px-4 relative max-w-6xl mx-auto border-t border-white/5"
    >
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left: Visual Showcase + Declarative Entity Summary Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#040509] group">
            <Image
              src="/brand-visual.jpg"
              alt={`${PERSON.name} — AI & Machine Learning Engineering Neural Core`}
              width={1200}
              height={675}
              className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-gray-200">
              <span className="font-semibold text-white">{PERSON.name}</span>
              <span className="font-mono text-cyan-300">
                AI • RAG • HAKI #001610399
              </span>
            </div>
          </div>

          <div className="p-7 rounded-3xl bg-white/[0.025] border border-white/10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-300 mb-3">
              <UserCheck className="w-4 h-4" />
              <span>
                {t("Verified Profile Summary", "Ringkasan Profil Terverifikasi")}
              </span>
            </div>

            <h2
              id="profile-faq-heading"
              className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4"
            >
              {t(`About ${PERSON.name}`, `Tentang ${PERSON.name}`)}
            </h2>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-6">
              {t(
                <>
                  <strong className="text-white">{PERSON.name}</strong> is an{" "}
                  <strong className="text-white">
                    AI &amp; Machine Learning Engineer
                  </strong>
                  , registered HAKI creator (#001610399), and Informatics
                  Engineering undergraduate at{" "}
                  <strong className="text-white">
                    {PERSON.education.institution}
                  </strong>{" "}
                  (Batch 2024), Jakarta. His verified work spans Trainable
                  ACV-RAG, QLoRA SLMs, IndoBERT NLP, enterprise B2B AI CRM, and
                  technical SEO.
                </>,
                <>
                  <strong className="text-white">{PERSON.name}</strong> adalah{" "}
                  <strong className="text-white">
                    AI &amp; Machine Learning Engineer
                  </strong>
                  , pencipta utama HAKI Program Komputer (#001610399), serta
                  mahasiswa Teknik Informatika di{" "}
                  <strong className="text-white">
                    {PERSON.education.institution}
                  </strong>{" "}
                  (Angkatan 2024), Jakarta. Karyanya mencakup Trainable ACV-RAG,
                  QLoRA SLM, IndoBERT NLP, B2B AI CRM, dan Technical SEO.
                </>
              )}
            </p>

            <dl className="space-y-3 text-sm border-t border-white/10 pt-5">
              <div className="flex justify-between gap-4">
                <dt className="text-gray-400">{t("Full Name", "Nama Lengkap")}</dt>
                <dd className="text-gray-100 font-medium text-right">
                  {PERSON.name}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-400">
                  {t("Primary Focus", "Fokus Utama")}
                </dt>
                <dd className="text-gray-100 font-medium text-right">
                  AI, LLM/RAG &amp; Full-Stack
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-400">{t("University", "Kampus")}</dt>
                <dd className="text-gray-100 font-medium text-right">
                  IBI Kwik Kian Gie (Sem 5)
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-400">HAKI Copyright</dt>
                <dd className="text-emerald-300 font-mono text-right">
                  #001610399 (WEB IC)
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-400">GitHub</dt>
                <dd className="text-cyan-300 font-mono text-right">
                  @{PERSON.handle}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right: Crawlable SSR Q&A Accordion with Complete ARIA */}
        <div className="lg:col-span-7 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-purple-300 mb-2">
            <HelpCircle className="w-4 h-4" />
            <span>
              {t("Quick Answers & Background", "Tanya Jawab & Latar Belakang")}
            </span>
          </div>

          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const btnId = `faq-btn-${idx}`;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.question.en}
                className="rounded-2xl bg-white/[0.025] border border-white/10 hover:border-white/20 transition-colors"
              >
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                >
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    {t(item.question.en, item.question.id)}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-300 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-cyan-300" : ""
                    }`}
                  />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-base text-gray-300 leading-relaxed">
                      {t(item.answer.en, item.answer.id)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
