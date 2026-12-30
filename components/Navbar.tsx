"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Globe, Menu, Sparkles, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PERSON } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n-context";

export default function Navbar() {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const navItems = [
    { href: "/", label: t("Overview", "Beranda") },
    {
      href: "/ai-lab",
      label: t("AI & RAG Lab", "Lab AI & RAG"),
      isLive: true,
    },
    { href: "/projects", label: t("Projects", "Proyek") },
    { href: "/credentials", label: t("HAKI & Credentials", "HAKI & Kredensial") },
    { href: "/#contact", label: t("Contact", "Kontak") },
  ];

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-blue-500 focus:text-white focus:font-semibold"
      >
        {t("Skip to main content", "Lewati ke konten utama")}
      </a>

      <header className="fixed top-0 inset-x-0 z-50">
        <motion.div
          style={{ scaleX }}
          className="h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 origin-left"
        />

        <div className="max-w-6xl mx-auto px-4 pt-3.5">
          <nav
            aria-label="Primary Navigation"
            className="flex items-center justify-between px-4 sm:px-5 py-2.5 rounded-full border border-white/15 bg-[#05060b]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.55)]"
          >
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 text-white font-semibold tracking-tight group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-full"
            >
              <Image
                src="/brand-icon-192.png"
                alt={`${PERSON.name} Emblem`}
                width={34}
                height={34}
                className="h-8 w-8 rounded-full border border-blue-400/40 object-cover group-hover:scale-105 transition-transform"
              />
              <span className="hidden sm:inline text-sm text-gray-100 group-hover:text-white transition-colors">
                {PERSON.name}
              </span>
            </Link>

            {/* Desktop Multi-Page Links */}
            <ul className="hidden lg:flex items-center gap-1.5 text-sm">
              {navItems.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                        active
                          ? "bg-white text-black font-semibold"
                          : item.isLive
                          ? "text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 hover:bg-cyan-500/20"
                          : "text-gray-300 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {item.isLive && (
                        <Sparkles
                          className={`w-3.5 h-3.5 ${
                            active ? "text-blue-600" : "text-cyan-400"
                          }`}
                        />
                      )}
                      <span>{item.label}</span>
                      {item.isLive && !active && (
                        <span className="ml-0.5 h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Right Controls: Language Toggle + Social + Mobile Menu */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLocale}
                aria-label={t(
                  "Switch language to Bahasa Indonesia",
                  "Ganti bahasa ke Bahasa Inggris"
                )}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Globe className="w-3.5 h-3.5 text-cyan-300" />
                <span>{locale === "en" ? "EN" : "ID"}</span>
              </button>

              <a
                href={PERSON.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-blue-500/20 border border-white/15 hover:border-blue-400/35 text-blue-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>

              <a
                href={PERSON.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-medium text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <FaGithub className="w-3.5 h-3.5" />
                <span>@{PERSON.handle}</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={t("Toggle navigation menu", "Buka menu navigasi")}
                className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                {mobileOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </nav>

          {/* Responsive Mobile Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                id="mobile-nav-drawer"
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden mt-2 p-4 rounded-3xl border border-white/15 bg-[#070912]/95 backdrop-blur-2xl shadow-2xl"
              >
                <ul className="space-y-1.5">
                  {navItems.map((item) => {
                    const active = isRouteActive(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${
                            active
                              ? "bg-white text-black font-semibold"
                              : item.isLive
                              ? "bg-cyan-500/10 text-cyan-300 border border-cyan-400/25"
                              : "text-gray-200 hover:bg-white/10"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            {item.isLive && <Sparkles className="w-4 h-4" />}
                            {item.label}
                          </span>
                          {item.isLive && (
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300">
                              LIVE LLM
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="flex items-center gap-3 mt-4 pt-3 border-t border-white/10">
                  <a
                    href={PERSON.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-500/15 border border-blue-400/30 text-blue-200 text-xs font-semibold"
                  >
                    <FaLinkedin className="w-4 h-4 text-blue-400" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PERSON.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white text-xs font-semibold"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>@{PERSON.handle}</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
