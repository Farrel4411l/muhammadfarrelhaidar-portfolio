import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { PERSON } from "@/lib/portfolio-data";

export const alt = `${PERSON.name} — ${PERSON.role} Portfolio`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const emblemData = await readFile(
  join(process.cwd(), "public/brand-icon-192.png"),
  "base64"
);
const emblemSrc = `data:image/png;base64,${emblemData}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#040509",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.22), transparent 45%), radial-gradient(circle at 18% 85%, rgba(139, 92, 246, 0.18), transparent 45%)",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={emblemSrc}
              alt={`${PERSON.name} Emblem`}
              width={52}
              height={52}
              style={{ borderRadius: 14 }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 20px",
                borderRadius: 9999,
                border: "1px solid rgba(255,255,255,0.16)",
                backgroundColor: "rgba(255,255,255,0.05)",
                fontSize: 18,
                fontWeight: 600,
                color: "#93c5fd",
                letterSpacing: "0.06em",
              }}
            >
              AI & MACHINE LEARNING ENGINEER
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              color: "#9ca3af",
            }}
          >
            Jakarta, Indonesia
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            {PERSON.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.4,
              color: "#cbd5e1",
              maxWidth: 960,
            }}
          >
            Informatics Engineering at Kwik Kian Gie • Building QLoRA LLMs, Multi-Agent RAG, Empirical NLP & Full-Stack AI Systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            {[
              "QLoRA & Hybrid RAG",
              "IndoBERT NLP",
              "FastAPI & Next.js",
              "CleanTech MRV",
            ].map((pill) => (
              <div
                key={pill}
                style={{
                  display: "flex",
                  padding: "8px 16px",
                  borderRadius: 10,
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontSize: 18,
                  color: "#e2e8f0",
                }}
              >
                {pill}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              color: "#60a5fa",
              fontWeight: 600,
            }}
          >
            github.com/Farrel4411l
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
