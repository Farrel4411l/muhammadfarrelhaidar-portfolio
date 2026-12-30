import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PERSON } from "@/lib/portfolio-data";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 pt-32 pb-20 bg-[#030303] text-white"
      >
        <span className="px-4 py-1.5 rounded-full text-xs font-mono font-semibold bg-blue-500/10 text-blue-300 border border-blue-400/25 mb-6">
          HTTP 404 • ROUTE NOT FOUND
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4">
          Out-of-Distribution Route
        </h1>
        <p className="text-gray-300 max-w-lg mb-8 leading-relaxed">
          The page you requested does not exist in {PERSON.name}&apos;s portfolio
          index. Explore the interactive AI &amp; RAG Studio or return to the
          main command center.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Overview</span>
          </Link>
          <Link
            href="/ai-lab"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30 font-semibold text-sm hover:bg-cyan-500/25 transition-colors"
          >
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>Open Live AI Lab</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
