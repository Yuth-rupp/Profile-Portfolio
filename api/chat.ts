import { GoogleGenAI } from "@google/genai";
import { buildPortfolioSystemInstruction } from "../server/portfolioContext.js";

const CHAT_MODEL = "gemini-3.5-flash-lite";
const SYSTEM_INSTRUCTION = buildPortfolioSystemInstruction();

const MAX_HISTORY_TURNS = 10;
const MAX_HISTORY_MESSAGES = MAX_HISTORY_TURNS * 2;
const MAX_MESSAGE_CHARS = 1000;

// Best-effort per-instance sliding-window IP rate limiting
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 20;
const MAX_TRACKED_IPS = 500;
const ipHits = new Map<string, number[]>();

interface IncomingHistoryItem {
  role: "user" | "assistant";
  content: string;
}

type InteractionStep =
  | { type: "user_input"; content: Array<{ type: "text"; text: string }> }
  | { type: "model_output"; content: Array<{ type: "text"; text: string }> };

function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  return "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (ipHits.size > MAX_TRACKED_IPS) {
    for (const [key, timestamps] of ipHits.entries()) {
      const fresh = timestamps.filter((ts) => ts > windowStart);
      if (fresh.length === 0) {
        ipHits.delete(key);
      } else {
        ipHits.set(key, fresh);
      }
    }
  }

  const existing = (ipHits.get(ip) ?? []).filter((ts) => ts > windowStart);
  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, existing);
    return false;
  }

  existing.push(now);
  ipHits.set(ip, existing);
  return true;
}

function sanitizeHistory(rawHistory: unknown): IncomingHistoryItem[] {
  if (!Array.isArray(rawHistory)) return [];

  const valid: IncomingHistoryItem[] = [];
  for (const item of rawHistory) {
    if (!item || typeof item !== "object") continue;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if (
      (role === "user" || role === "assistant") &&
      typeof content === "string"
    ) {
      const trimmed = content.trim();
      if (trimmed.length > 0) {
        valid.push({
          role,
          content: trimmed.slice(0, MAX_MESSAGE_CHARS),
        });
      }
    }
  }

  // Keep only the most recent 10 turns (20 alternating messages)
  return valid.slice(-MAX_HISTORY_MESSAGES);
}

function buildStatelessInput(
  history: IncomingHistoryItem[],
  currentMessage: string,
): InteractionStep[] {
  const steps: InteractionStep[] = [];

  for (const item of history) {
    steps.push({
      type: item.role === "user" ? "user_input" : "model_output",
      content: [{ type: "text", text: item.content }],
    });
  }

  steps.push({
    type: "user_input",
    content: [{ type: "text", text: currentMessage }],
  });

  return steps;
}

function getFriendlyError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const statusMatch = raw.match(/\b(400|401|403|404|429|500|502|503)\b/);
  const statusCode = statusMatch ? Number(statusMatch[1]) : 500;

  if (
    raw.includes("GEMINI_API_KEY") ||
    raw.includes("API_KEY_INVALID") ||
    statusCode === 401 ||
    statusCode === 403
  ) {
    return {
      status: 503,
      message:
        "The AI assistant is temporarily unavailable. Please try again later or reach out directly via email.",
    };
  }
  if (raw.includes("RESOURCE_EXHAUSTED") || statusCode === 429) {
    return {
      status: 429,
      message:
        "Too many requests right now. Please wait a moment and try again.",
    };
  }
  return {
    status: 500,
    message:
      "Unable to generate a response right now. Please try again in a moment.",
  };
}

function isRetryableError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err);
  return (
    raw.includes("503") ||
    raw.includes("502") ||
    raw.includes("UNAVAILABLE") ||
    raw.includes("fetch failed") ||
    raw.includes("ECONNRESET")
  );
}

function jsonError(message: string, status: number): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

async function createStreamWithRetry(
  ai: GoogleGenAI,
  input: InteractionStep[],
) {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await ai.interactions.create({
        model: CHAT_MODEL,
        input,
        system_instruction: SYSTEM_INSTRUCTION,
        stream: true,
        store: false,
      });
    } catch (err) {
      lastError = err;
      if (attempt === 0 && isRetryableError(err)) {
        await new Promise((resolve) => setTimeout(resolve, 650));
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

export async function POST(request: Request): Promise<Response> {
  const clientIp = extractClientIp(request);
  if (!checkRateLimit(clientIp)) {
    return jsonError(
      "You've sent quite a few messages recently. Please wait a few minutes and try again.",
      429,
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid request format. Please try again.", 400);
  }

  const rawMessage =
    body &&
    typeof body === "object" &&
    typeof (body as { message?: unknown }).message === "string"
      ? (body as { message: string }).message.trim()
      : "";

  if (!rawMessage) {
    return jsonError("Please enter a question to send.", 400);
  }
  if (rawMessage.length > MAX_MESSAGE_CHARS) {
    return jsonError(
      `Message is too long (maximum ${MAX_MESSAGE_CHARS.toLocaleString()} characters).`,
      400,
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return jsonError(
      "The AI assistant is currently not configured. Please reach out directly via email or LinkedIn.",
      503,
    );
  }

  const history = sanitizeHistory(
    body && typeof body === "object"
      ? (body as { history?: unknown }).history
      : undefined,
  );
  const inputSteps = buildStatelessInput(history, rawMessage);

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });

  const encoder = new TextEncoder();

  const readable = new ReadableStream<Uint8Array>({
    async start(controller) {
      const sendEvent = (payload: Record<string, unknown>) => {
        try {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(payload)}\n\n`),
          );
        } catch {
          // Stream already closed by client
        }
      };

      try {
        const stream = await createStreamWithRetry(ai, inputSteps);

        for await (const event of stream) {
          if (request.signal?.aborted) break;
          if (
            event.event_type === "step.delta" &&
            event.delta.type === "text" &&
            event.delta.text
          ) {
            sendEvent({ type: "delta", text: event.delta.text });
          }
        }

        if (!request.signal?.aborted) {
          sendEvent({ type: "done" });
        }
      } catch (err) {
        const friendly = getFriendlyError(err);
        sendEvent({ type: "error", error: friendly.message });
      } finally {
        try {
          controller.close();
        } catch {
          // Already closed
        }
      }
    },
  });

  return new Response(readable, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
