import type { MetadataRoute } from "next";
import { PERSON } from "@/lib/portfolio-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PERSON.name} — ${PERSON.role}`,
    short_name: PERSON.shortName,
    description: PERSON.tagline.en,
    start_url: "/",
    display: "standalone",
    background_color: "#030303",
    theme_color: "#030303",
    icons: [
      {
        src: "/brand-icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand-icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
