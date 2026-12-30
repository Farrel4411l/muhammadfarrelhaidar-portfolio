"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, HelpCircle, UserCheck } from "lucide-react";
import { FAQ_ITEMS, PERSON } from "@/lib/portfolio-data";

export default function AboutFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="profile-faq"
      aria-labelledby="profile-faq-heading"
      className="py-24 px-4 relative max-w-6xl mx-auto border-t border-white/5"
    >
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left: Visual Showcase + Declarative Entity Summary Card (GEO / AI Overview Friendly) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#040509] group">
            <Image
              src="/brand-visual.jpg"
              alt={`${PERSON.name} — AI & Machine Learning Engineering Neural Core`}
              width={1200}
              height={675}
              priority
              className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-gray-300">
              <span className="font-semibold text-white">{PERSON.name}</span>
              <span className="font-mono text-blue-300">AI • LLM • Data</span>
            </div>
          </div>

          <div className="p-7 rounded-3xl bg-white/[0.02] border border-white/10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-400 mb-3">
              <UserCheck className="w-4 h-4" />
              <span>Verified Profile Summary</span>
            </div>

            <h2
              id="profile-faq-heading"
              className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4"
            >
              About {PERSON.name}
            </h2>

            <p className="text-sm sm:text-base text-gray-300/90 leading-relaxed mb-6">
              <strong className="text-white">{PERSON.name}</strong> is an{" "}
              <strong className="text-white">
                AI &amp; Machine Learning Engineer
              </strong>{" "}
              and Informatics Engineering undergraduate at{" "}
              <strong className="text-white">
                {PERSON.education.institution}
              </strong>{" "}
              (Batch 2024), Jakarta, Indonesia. His portfolio focuses on applied
              LLM engineering, Multi-Agent RAG, empirical NLP research, CleanTech
              control planes, and technical SEO.
            </p>

            <dl className="space-y-3 text-sm border-t border-white/10 pt-5">
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Full Name</dt>
                <dd className="text-gray-200 font-medium text-right">
                  {PERSON.name}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Domain Focus</dt>
                <dd className="text-gray-200 font-medium text-right">
                  AI, ML, Data &amp; Full-Stack
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">University</dt>
                <dd className="text-gray-200 font-medium text-right">
                  IBI Kwik Kian Gie (Semester 5)
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Location</dt>
                <dd className="text-gray-200 font-medium text-right">
                  {PERSON.location.city}, {PERSON.location.country}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">GitHub</dt>
                <dd className="text-blue-400 font-mono text-right">
                  @{PERSON.handle}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right: Crawlable SSR Q&A Accordion */}
        <div className="lg:col-span-7 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-purple-400 mb-2">
            <HelpCircle className="w-4 h-4" />
            <span>Quick Answers &amp; Background</span>
          </div>

          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                >
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    {item.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-blue-400" : ""
                    }`}
                  />
                </button>

                {/* Keep all answers in initial SSR HTML via grid-rows CSS transition for Google crawlers */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-base text-gray-400 leading-relaxed">
                      {item.answer}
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
