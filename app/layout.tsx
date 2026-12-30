import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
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
    default: `${PERSON.name} — ${PERSON.role} | Official Portfolio`,
    template: `%s | ${PERSON.name}`,
  },
  description:
    "Official portfolio of Muhammad Farrel Haidar — Informatics Engineering undergraduate at Institut Bisnis dan Informatika Kwik Kian Gie, Jakarta. Specializing in QLoRA LLM Fine-Tuning, Multi-Agent RAG, IndoBERT NLP, Computer Vision, Data Analytics, and Full-Stack AI engineering.",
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
    title: `${PERSON.name} — ${PERSON.role}`,
    description:
      "AI & Machine Learning Engineer from Jakarta building QLoRA Small Language Models, Multi-Agent RAG pipelines, IndoBERT NLP systems, and FastAPI/Next.js applications.",
    locale: "en_US",
    alternateLocale: ["id_ID"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSON.name} — ${PERSON.role}`,
    description:
      "Official portfolio of Muhammad Farrel Haidar: LLM Fine-Tuning (QLoRA), Multi-Agent RAG, Spatial ML, Computer Vision, and Full-Stack AI Engineering.",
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
      <body className="min-h-full flex flex-col bg-[#030303] text-white selection:bg-blue-500/30">
        {children}
      </body>
    </html>
  );
}
