import type { MetadataRoute } from "next";
import { FEATURED_PROJECTS, SITE_URL } from "@/lib/portfolio-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const projectUrls: MetadataRoute.Sitemap = FEATURED_PROJECTS.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${SITE_URL}/brand-visual.jpg`,
        `${SITE_URL}/brand-icon-512.png`,
      ],
    },
    ...projectUrls,
  ];
}
