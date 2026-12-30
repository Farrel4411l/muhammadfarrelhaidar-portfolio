"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PERSON } from "@/lib/portfolio-data";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#portfolio" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 origin-left"
      />

      <div className="max-w-6xl mx-auto px-4 pt-4">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between px-4 sm:px-6 py-3 rounded-full border border-white/10 bg-[#050507]/75 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 text-white font-semibold tracking-tight group"
          >
            <Image
              src="/brand-icon-192.png"
              alt={`${PERSON.name} Emblem`}
              width={34}
              height={34}
              className="h-8 w-8 rounded-full border border-blue-400/30 object-cover group-hover:scale-105 transition-transform"
            />
            <span className="hidden sm:inline text-sm text-gray-200 group-hover:text-white transition-colors">
              {PERSON.name}
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-6 text-sm text-gray-400">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={PERSON.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-blue-500/20 border border-white/10 hover:border-blue-400/30 text-blue-300 transition-all"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
            <a
              href={PERSON.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-xs sm:text-sm font-medium text-white transition-all"
            >
              <FaGithub className="w-4 h-4" />
              <span>@{PERSON.handle}</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
