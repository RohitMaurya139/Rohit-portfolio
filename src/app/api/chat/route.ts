import { z } from "zod";
import { NextResponse } from "next/server";
import { getAssistantSystemPrompt } from "@/lib/ai/prompts";
import {
  generateAssistantStream,
  getAvailableProviders,
} from "@/lib/ai/providers";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(1200),
});

const requestSchema = z.object({
  messages: z.array(messageSchema).min(1).max(12),
});

export async function GET() {
  const providers = getAvailableProviders();
  return NextResponse.json({
    available: providers.length > 0,
    providerCount: providers.length,
  });
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`chat:${ip}`, 20, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: "Rate limit reached. Please wait a moment and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please provide valid chat messages (up to 1,200 characters each)." },
      { status: 400 }
    );
  }

  const available = getAvailableProviders();
  if (available.length === 0) {
    return NextResponse.json(
      {
        error:
          "AI assistant credentials are not configured in this environment yet. You can still explore every section of Rohit's portfolio or email rohit139maurya@gmail.com directly.",
        code: "NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  try {
    const systemPrompt = getAssistantSystemPrompt();
    const { stream, provider } = await generateAssistantStream(
      systemPrompt,
      parsed.data.messages
    );

    return new Response(stream, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store, no-transform",
        "X-AI-Provider": provider,
        "X-RateLimit-Remaining": String(limit.remaining),
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    const isQuota = /429|quota|rate limit/i.test(msg);
    return NextResponse.json(
      {
        error: isQuota
          ? "The AI provider is temporarily rate-limited. Please try again shortly."
          : "Unable to generate a response right now. Please try again in a moment.",
      },
      { status: isQuota ? 429 : 502 }
    );
  }
}
