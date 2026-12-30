"use client";

import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PERSON } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n-context";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/10 bg-[#030303] py-12 px-4 text-sm text-gray-400">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="text-gray-200 font-semibold">{PERSON.name}</p>
          <p className="text-gray-400 mt-1">
            {t(
              "AI & Machine Learning Engineer • Jakarta, Indonesia",
              "AI & Machine Learning Engineer • Jakarta, Indonesia"
            )}
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center justify-center gap-5 text-gray-300"
        >
          <Link href="/" className="hover:text-white transition-colors">
            {t("Overview", "Beranda")}
          </Link>
          <Link href="/ai-lab" className="hover:text-cyan-300 transition-colors">
            {t("AI & RAG Lab", "Lab AI & RAG")}
          </Link>
          <Link href="/projects" className="hover:text-white transition-colors">
            {t("Projects", "Proyek")}
          </Link>
          <Link
            href="/credentials"
            className="hover:text-white transition-colors"
          >
            {t("HAKI & Credentials", "HAKI & Kredensial")}
          </Link>
        </nav>

        <div className="flex items-center gap-4 text-gray-300">
          <a
            href={PERSON.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <FaLinkedin className="w-4 h-4 text-blue-400" />
            <span>LinkedIn</span>
          </a>
          <span aria-hidden="true" className="text-gray-400">
            •
          </span>
          <a
            href={PERSON.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <FaGithub className="w-4 h-4" />
            <span>@{PERSON.handle}</span>
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/5 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} {PERSON.name}.{" "}
        {t("All rights reserved.", "Seluruh hak cipta dilindungi.")} •{" "}
        <a
          href={PERSON.portfolioRepo}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-gray-200 transition-colors"
        >
          {t("Open-Source Portfolio Repo", "Repositori Portofolio Publik")}
        </a>
      </div>
    </footer>
  );
}
