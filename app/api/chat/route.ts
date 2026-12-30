import { NextResponse } from "next/server";
import { runPortfolioRagPipeline, type ChatTurn } from "@/lib/rag-engine";
import type { Locale } from "@/lib/i18n-context";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    const preferredLocale: Locale = body?.locale === "id" ? "id" : "en";
    const retrieveOnly = Boolean(body?.retrieveOnly);
    const rawHistory = Array.isArray(body?.history) ? body.history : [];
    const history: ChatTurn[] = rawHistory
      .filter(
        (h: unknown): h is ChatTurn =>
          typeof h === "object" &&
          h !== null &&
          ((h as ChatTurn).role === "user" || (h as ChatTurn).role === "assistant") &&
          typeof (h as ChatTurn).content === "string"
      )
      .slice(-6);

    const result = await runPortfolioRagPipeline({
      message,
      history,
      preferredLocale,
      retrieveOnly,
    });

    return NextResponse.json(result, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to execute Hybrid ACV-RAG pipeline." },
      { status: 500 }
    );
  }
}
