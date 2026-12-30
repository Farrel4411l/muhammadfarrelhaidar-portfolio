import { ImageResponse } from "next/og";
import { FEATURED_PROJECTS, getProjectBySlug, PERSON } from "@/lib/portfolio-data";

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export const alt = `Project Case Study — ${PERSON.name}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title ?? `${PERSON.name} Portfolio`;
  const category = project?.category ?? "Engineering Case Study";
  const metric = project?.headlineMetric ?? PERSON.role;
  const tags = project?.tags.slice(0, 4) ?? [];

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
            "radial-gradient(circle at 82% 20%, rgba(59, 130, 246, 0.24), transparent 45%), radial-gradient(circle at 18% 82%, rgba(139, 92, 246, 0.2), transparent 45%)",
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
          <div
            style={{
              display: "flex",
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
            {category.toUpperCase()}
          </div>
          <div style={{ fontSize: 20, color: "#9ca3af" }}>
            {PERSON.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 52,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#93c5fd",
              fontWeight: 600,
            }}
          >
            {metric}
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
            {tags.map((tag) => (
              <div
                key={tag}
                style={{
                  padding: "8px 16px",
                  borderRadius: 10,
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontSize: 18,
                  color: "#e2e8f0",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "#cbd5e1" }}>
            {`github.com/${PERSON.handle}`}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
