"use client";

import { motion, type Variants } from "framer-motion";
import { Briefcase, GraduationCap, Award, ExternalLink } from "lucide-react";
import {
  CERTIFICATIONS,
  EXPERIENCES,
  PERSON,
} from "@/lib/portfolio-data";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, type: "spring", bounce: 0.2 },
  },
};

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-4 relative max-w-5xl mx-auto border-t border-white/5"
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        className="text-center mb-16"
      >
        <p className="text-blue-400 text-xs font-semibold uppercase tracking-widest mb-3">
          Background &amp; Credentials
        </p>
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white tracking-tight">
          Experience &amp; Education
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Engineering leadership, industry web &amp; SEO delivery, academic foundation, and technical certifications.
        </p>
      </motion.div>

      <div className="space-y-8">
        {EXPERIENCES.map((exp, index) => {
          const isBlue = exp.badgeColor === "blue";
          return (
            <motion.article
              key={index}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="relative p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all hover:bg-white/[0.04] overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                <Briefcase className="w-28 h-28" />
              </div>

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold border ${
                      isBlue
                        ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                        : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    }`}
                  >
                    {exp.period}
                  </span>

                  {exp.link && (
                    <a
                      href={exp.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-white px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-white/25 transition-colors"
                    >
                      <span>{exp.link.label}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-white mt-2">
                  {exp.role}
                </h3>
                <p className="text-lg text-gray-300 font-medium mb-4">
                  {exp.organization} • {exp.location}
                </p>

                <ul className="space-y-3 text-gray-400 leading-relaxed">
                  {exp.highlights.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                          isBlue ? "bg-blue-400" : "bg-emerald-400"
                        }`}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          );
        })}

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <motion.article
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all hover:bg-white/[0.04]"
          >
            <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 text-purple-400 border border-purple-500/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {PERSON.education.degree}
            </h3>
            <p className="text-purple-400 text-sm font-semibold mb-4">
              {PERSON.education.institution} ({PERSON.education.institutionAlt}) •{" "}
              {PERSON.education.period}
            </p>
            <p className="text-gray-400 leading-relaxed">
              Current Status:{" "}
              <strong className="text-gray-200">
                {PERSON.education.semester}
              </strong>
              <br />
              <strong className="text-gray-200">Relevant Coursework:</strong>{" "}
              {PERSON.education.coursework.join(", ")}.
            </p>
          </motion.article>

          {/* Certifications */}
          <motion.article
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all hover:bg-white/[0.04]"
          >
            <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 text-emerald-400 border border-emerald-500/20">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              Certifications
            </h3>
            <ul className="space-y-3 text-gray-400">
              {CERTIFICATIONS.map((cert, cIdx) => (
                <li key={cIdx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>
                    {cert.title} –{" "}
                    <strong className="text-gray-200">{cert.issuer}</strong>
                  </span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
