import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientShell from "@/components/ClientShell";
import { PERSON, SITE_URL } from "@/lib/portfolio-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PERSON.name} — ${PERSON.role} | Official AI & LLM Portfolio`,
    template: `%s | ${PERSON.name}`,
  },
  description:
    "Official portfolio & Live Hybrid ACV-RAG AI Lab of Muhammad Farrel Haidar — Informatics Engineering undergraduate at Institut Bisnis dan Informatika Kwik Kian Gie, Jakarta. Registered HAKI creator (#001610399), specializing in Trainable RAG, QLoRA Small Language Models, IndoBERT NLP, Computer Vision, and Full-Stack AI engineering.",
  applicationName: `${PERSON.name} Portfolio`,
  keywords: [...PERSON.keywords],
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  publisher: PERSON.name,
  category: "technology",
  referrer: "origin-when-cross-origin",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Muhammad Farrel",
    lastName: "Haidar",
    username: PERSON.handle,
    url: SITE_URL,
    siteName: PERSON.name,
    title: `${PERSON.name} — ${PERSON.role} & Live LLM Lab`,
    description:
      "Interactive AI Engineering portfolio of Muhammad Farrel Haidar: Trainable ACV-RAG (NusantaraClaim-16K), 4-Bit QLoRA Qwen2.5, IndoBERT NLP, Registered HAKI #001610399, and Live Hybrid RAG Assistant.",
    locale: "en_US",
    alternateLocale: ["id_ID"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSON.name} — ${PERSON.role}`,
    description:
      "Explore Muhammad Farrel Haidar's interactive 3D portfolio & chat live with his Hybrid ACV-RAG AI Engineering Assistant.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
  other: {
    "geo.region": "ID-JK",
    "geo.placename": "Jakarta, Indonesia",
  },
};

export const viewport: Viewport = {
  themeColor: "#030303",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#030303] text-white selection:bg-cyan-500/30">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
