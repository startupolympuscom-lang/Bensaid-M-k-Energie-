import Anthropic from "@anthropic-ai/sdk";
import { localAnswer } from "@/lib/mekou/local";
import { mekouSystemPrompt } from "@/lib/mekou/prompt";

/**
 * Mekou AI — answers visitors' questions about the website.
 *
 * POST { messages: [{ role: "user" | "assistant", content: string }, …] }
 * → streamed plain text.
 *
 * With ANTHROPIC_API_KEY set, Claude answers from the site's content
 * (src/lib/mekou/knowledge.ts). Without it — or if the API fails — Mekou's
 * built-in answers take over (src/lib/mekou/local.ts), so the assistant
 * always works.
 */

export const maxDuration = 60;

const MODEL = "claude-opus-5-5";
const MAX_MESSAGES = 12;
const MAX_CHARS = 800;

type ChatMessage = { role: "user" | "assistant"; content: string };

/** Validates the conversation: alternating turns, starting and ending with the visitor. */
function readMessages(body: unknown): ChatMessage[] | null {
  if (
    !body ||
    typeof body !== "object" ||
    !Array.isArray((body as { messages?: unknown }).messages)
  )
    return null;
  const raw = (body as { messages: unknown[] }).messages.slice(-MAX_MESSAGES);
  const messages: ChatMessage[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_CHARS);
    if (!text) return null;
    if (messages.at(-1)?.role === role) return null;
    messages.push({ role, content: text });
  }
  while (messages[0]?.role === "assistant") messages.shift();
  return messages.length && messages.at(-1)!.role === "user" ? messages : null;
}

// Best-effort rate limit per visitor (per server instance).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20;
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return recent.length > MAX_REQUESTS;
}

const textHeaders = (mode: "ai" | "local") => ({
  "content-type": "text/plain; charset=utf-8",
  "cache-control": "no-store",
  "x-mekou-mode": mode,
});

let client: Anthropic | null = null;

function answerWithClaude(messages: ChatMessage[], question: string): Response {
  client ??= new Anthropic();
  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 4096,
    // Short conversational answers: low effort keeps them quick.
    output_config: { effort: "low" },
    // If the model declines, the API retries on a fallback model in the same call.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [{ type: "text", text: mekouSystemPrompt, cache_control: { type: "ephemeral" } }],
    messages,
  });

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
            sent = true;
          }
        }
        const final = await stream.finalMessage();
        if (!sent || final.stop_reason === "refusal") {
          controller.enqueue(encoder.encode(localAnswer(question)));
        }
      } catch (error) {
        console.error(
          "Mekou AI:",
          error instanceof Anthropic.APIError ? `${error.status} ${error.message}` : error,
        );
        if (!sent) controller.enqueue(encoder.encode(localAnswer(question)));
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, { headers: textHeaders("ai") });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response("Requête invalide.", { status: 400 });
  }
  const messages = readMessages(body);
  if (!messages) return new Response("Requête invalide.", { status: 400 });

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(visitor)) {
    return new Response(
      "Vous m’avez posé beaucoup de questions ! Réessayez dans quelques minutes, ou appelez directement notre équipe.",
      { status: 429, headers: textHeaders("local") },
    );
  }

  const question = messages.at(-1)!.content;
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(localAnswer(question), { headers: textHeaders("local") });
  }
  return answerWithClaude(messages, question);
}
