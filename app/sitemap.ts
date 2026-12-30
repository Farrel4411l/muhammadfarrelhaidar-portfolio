import type { MetadataRoute } from "next";
import { FEATURED_PROJECTS, SITE_URL } from "@/lib/portfolio-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestReleaseDate = new Date("2026-12-30");

  const projectUrls: MetadataRoute.Sitemap = FEATURED_PROJECTS.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: new Date(project.lastModified),
    changeFrequency: "monthly",
    priority: 0.85,
    images: [
      `${SITE_URL}${project.image}`,
      ...(project.secondaryImage ? [`${SITE_URL}${project.secondaryImage}`] : []),
    ],
  }));

  return [
    {
      url: SITE_URL,
      lastModified: latestReleaseDate,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${SITE_URL}/brand-visual.jpg`,
        `${SITE_URL}/brand-icon-512.png`,
        `${SITE_URL}/projects/web-ic-haki.jpg`,
      ],
    },
    {
      url: `${SITE_URL}/ai-lab`,
      lastModified: latestReleaseDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: latestReleaseDate,
      changeFrequency: "weekly",
      priority: 0.92,
    },
    {
      url: `${SITE_URL}/credentials`,
      lastModified: latestReleaseDate,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/projects/web-ic-haki.jpg`],
    },
    ...projectUrls,
  ];
}
