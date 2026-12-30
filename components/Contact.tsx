"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PERSON } from "@/lib/portfolio-data";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 relative max-w-4xl mx-auto border-t border-white/5"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, type: "spring" }}
        className="text-center mb-8 p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10"
      >
        <p className="text-blue-400 text-xs font-semibold uppercase tracking-widest mb-3">
          Get In Touch
        </p>
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">
          Let&apos;s build something impactful together.
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
          Open to AI Engineering internships, Machine Learning research collaborations, Data Analytics roles, and full-stack software projects.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${PERSON.email}`}
            className="group flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform w-full sm:w-auto"
          >
            <Mail className="w-5 h-5" />
            <span>{PERSON.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/5 text-gray-200 font-medium border border-white/10 hover:bg-white/10 transition-colors cursor-pointer w-full sm:w-auto"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href={PERSON.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-blue-500/10 text-blue-200 font-semibold border border-blue-400/25 hover:bg-blue-500/20 hover:border-blue-400/45 transition-colors w-full sm:w-auto"
          >
            <FaLinkedin className="w-5 h-5 text-blue-400" />
            <span>LinkedIn Profile</span>
          </a>

          <a
            href={PERSON.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 transition-colors w-full sm:w-auto"
          >
            <FaGithub className="w-5 h-5" />
            <span>GitHub (@{PERSON.handle})</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
