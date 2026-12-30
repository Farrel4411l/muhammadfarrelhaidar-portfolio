"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Briefcase,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EXPERIENCES,
  HAKI_RECORDS,
  PERSON,
} from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n-context";

export default function Experience({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  const haki = HAKI_RECORDS[0];

  return (
    <section
      id="experience"
      className="py-20 px-4 relative max-w-6xl mx-auto border-t border-white/5"
    >
      <div className="text-center mb-14">
        <p className="text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-3">
          {t(
            "Registered Intellectual Property • Experience • Credentials",
            "Hak Kekayaan Intelektual (HAKI) • Pengalaman • Sertifikasi"
          )}
        </p>
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white tracking-tight">
          {t(
            "HAKI Copyright, Experience & Certifications",
            "Hak Cipta HAKI, Pengalaman & Sertifikasi Resmi"
          )}
        </h2>
        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
          {t(
            "Backed by official Republic of Indonesia computer program copyright registration, organizational engineering delivery, and verified technical credentials.",
            "Didukung Surat Pencatatan Ciptaan resmi Kementerian Hukum RI, rekam jejak rekayasa sistem nyata, serta sertifikasi teknis terverifikasi."
          )}
        </p>
      </div>

      {/* 1. Official Registered HAKI Spotlight Banner */}
      {haki && (
        <article className="mb-10 rounded-3xl bg-gradient-to-br from-emerald-500/[0.08] via-white/[0.02] to-cyan-500/[0.06] border border-emerald-400/30 p-6 sm:p-8 overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-white/15 bg-[#05070e]">
              <Image
                src={haki.image}
                alt={`HAKI #${haki.registrationNumber} — ${haki.title}`}
                width={1280}
                height={720}
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/35">
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {t(haki.type.en, haki.type.id)} • #{haki.registrationNumber}
                  </span>
                </span>
                <span className="text-xs font-mono text-gray-300 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                  {haki.applicationNumber} •{" "}
                  {t(haki.issuedDate.en, haki.issuedDate.id)}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {haki.title}
              </h3>

              <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                {t(haki.summary.en, haki.summary.id)}
              </p>

              <div className="grid sm:grid-cols-2 gap-3 text-xs text-gray-300 pt-1">
                <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                  <p className="text-gray-400 uppercase font-mono text-[10px]">
                    {t("Issuing Authority", "Instansi Penerbit")}
                  </p>
                  <p className="text-white font-semibold mt-0.5">
                    {t(haki.issuer.en, haki.issuer.id)}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                  <p className="text-gray-400 uppercase font-mono text-[10px]">
                    {t("Creator Status & Protection", "Status Pencipta & Pelindungan")}
                  </p>
                  <p className="text-white font-semibold mt-0.5">
                    {t(
                      "1st Named Creator • 50-Year Copyright",
                      "Pencipta Utama (#1) • Berlaku 50 Tahun"
                    )}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={haki.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-400 text-black font-bold text-xs sm:text-sm hover:bg-emerald-300 transition-colors"
                >
                  <FileCheck2 className="w-4 h-4" />
                  <span>
                    {t(
                      "View Official HAKI Certificate (PDF)",
                      "Lihat Surat Pencatatan HAKI Resmi (PDF)"
                    )}
                  </span>
                </a>
                <a
                  href={haki.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-semibold text-xs sm:text-sm transition-colors"
                >
                  <span>informaticscommunity.com</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* 2. Experience Cards */}
      <div className="space-y-6 mb-10">
        {EXPERIENCES.map((exp) => {
          const isBlue = exp.badgeColor === "blue";
          const bullets = t(exp.highlights.en, exp.highlights.id);
          return (
            <article
              key={exp.id}
              className="relative p-7 sm:p-8 rounded-3xl bg-white/[0.025] border border-white/10 hover:border-white/20 transition-all overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                <Briefcase className="w-24 h-24" />
              </div>

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold border ${
                        isBlue
                          ? "bg-blue-500/15 text-blue-300 border-blue-400/30"
                          : "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
                      }`}
                    >
                      {t(exp.period.en, exp.period.id)}
                    </span>
                    {exp.previousRole && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-gray-200 border border-white/15">
                        {t(exp.previousRole.en, exp.previousRole.id)}
                      </span>
                    )}
                  </div>

                  {exp.links && (
                    <div className="flex flex-wrap items-center gap-2">
                      {exp.links.map((lnk) => (
                        <a
                          key={lnk.url}
                          href={lnk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-gray-200 hover:text-white px-3 py-1 rounded-full bg-white/5 border border-white/15 hover:border-white/30 transition-colors"
                        >
                          <span>{lnk.label}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mt-2">
                  {t(exp.role.en, exp.role.id)}
                </h3>
                <p className="text-base sm:text-lg text-gray-300 font-medium mb-4">
                  {exp.organization} • {exp.location}
                </p>

                <ul className="space-y-2.5 text-sm sm:text-base text-gray-300 leading-relaxed">
                  {bullets.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${
                          isBlue ? "bg-blue-400" : "bg-emerald-400"
                        }`}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      {/* 3. Education & Verified Certifications */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Education */}
        <article className="lg:col-span-5 p-7 sm:p-8 rounded-3xl bg-white/[0.025] border border-white/10">
          <div className="w-12 h-12 bg-purple-500/15 rounded-2xl flex items-center justify-center mb-5 text-purple-300 border border-purple-400/25">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">
            {t(PERSON.education.degree.en, PERSON.education.degree.id)}
          </h3>
          <p className="text-purple-300 text-sm font-semibold mb-4">
            {PERSON.education.institution} ({PERSON.education.institutionAlt}) •{" "}
            {PERSON.education.period}
          </p>
          <p className="text-sm text-gray-300 leading-relaxed mb-4">
            {t("Current Academic Standing:", "Status Akademik Saat Ini:")}{" "}
            <strong className="text-white">
              {t(PERSON.education.semester.en, PERSON.education.semester.id)}
            </strong>
          </p>
          <div className="flex flex-wrap gap-1.5">
            {t(
              PERSON.education.coursework.en,
              PERSON.education.coursework.id
            ).map((cw) => (
              <span
                key={cw}
                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/5 text-gray-200 border border-white/10"
              >
                {cw}
              </span>
            ))}
          </div>
        </article>

        {/* Verified Certifications */}
        <article className="lg:col-span-7 p-7 sm:p-8 rounded-3xl bg-white/[0.025] border border-white/10">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-cyan-500/15 rounded-2xl flex items-center justify-center text-cyan-300 border border-cyan-400/25">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  {t("Verified Certifications", "Sertifikasi Terverifikasi")}
                </h3>
                <p className="text-xs text-gray-400">
                  Dicoding • IBM SkillsBuild • Wadhwani Foundation
                </p>
              </div>
            </div>
            {compact && (
              <Link
                href="/credentials"
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200"
              >
                {t("Full Details →", "Detail Lengkap →")}
              </Link>
            )}
          </div>

          <div className="space-y-3.5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="p-4 rounded-2xl bg-white/[0.025] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-cyan-300 font-semibold">
                    <span>{cert.issuer}</span>
                    <span>•</span>
                    <span className="font-mono text-gray-300">{cert.date}</span>
                    {cert.hoursOrScore && (
                      <span className="px-2 py-0.5 rounded-full bg-white/10 text-gray-200 text-[11px]">
                        {t(cert.hoursOrScore.en, cert.hoursOrScore.id)}
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white mt-1">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                    {t(cert.summary.en, cert.summary.id)}
                  </p>
                </div>

                {(cert.verifyUrl || cert.pdfUrl) && (
                  <div className="flex items-center gap-2 shrink-0">
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border border-cyan-400/30 text-xs font-semibold transition-colors"
                      >
                        <span>{t("Verify", "Verifikasi")}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {cert.pdfUrl && (
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-semibold transition-colors"
                      >
                        <span>PDF</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
