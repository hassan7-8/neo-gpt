import { createOpenAI } from "@ai-sdk/openai";
import { generateText } from "ai";
import { NextResponse } from "next/server";

export const runtime = "edge";
export const maxDuration = 20;

const pollinations = createOpenAI({
  baseURL: "https://gen.pollinations.ai/v1",
  apiKey: process.env.POLLINATIONS_API_KEY,
  compatibility: "compatible",
});

const BUCKET_MS = 20_000;
const CATEGORIES = [
  "writing a short caption or message",
  "studying or homework help",
  "a tiny coding question",
  "translating a short phrase into Urdu (give the Urdu script and then Roman Urdu)",
  "planning a day, a trip or a schedule",
  "a cooking idea using what is at home",
  "an interview or CV tip",
  "a fun fact explained simply",
  "a polite email rewrite",
  "learning useful English words",
  "a small saving-money tip",
  "a short motivational note",
];
const KINDS = ["clear", "cloud", "fog", "rain", "snow", "storm"];
const BANDS = ["cold", "cool", "mild", "warm", "hot"];

const SYSTEM = `You write short example conversations for the landing page of a friendly AI assistant.
Reply with ONLY valid JSON, nothing else: {"prompt": string, "reply": string[]}
- "prompt": one realistic request a normal person might type (max 90 characters).
- "reply": 2 to 4 short lines that answer it well (each max 110 characters).
Rules: family-friendly, plain text only (no markdown, no emojis except at most one), no real people, no brands, no politics, no medical or legal advice.`;

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.replace(/[\r\n]+/g, " ").replace(/[<>]/g, "").trim().slice(0, max) : "";
}

/**
 * One fresh AI-written example for the landing page.
 * It is not personal and is cached for 20 seconds, and the inputs are limited to
 * a few fixed choices, so visitors cannot make this run up a bill.
 */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const now = Math.floor(Date.now() / BUCKET_MS);
  const b = Number(q.get("b"));
  const slot = Number(q.get("s") ?? 0);
  if (!Number.isInteger(b) || Math.abs(b - now) > 3 || !Number.isInteger(slot) || slot < 0 || slot > 3) {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
  const kind = KINDS.includes(q.get("k") ?? "") ? q.get("k") : null;
  const band = BANDS.includes(q.get("t") ?? "") ? q.get("t") : null;
  const night = q.get("n") === "1";

  // Half the time (when the weather is known) the example is about today's weather.
  const aboutWeather = kind && band && (b + slot) % 2 === 0;
  const category = aboutWeather
    ? "advice about what to wear or do outside today, based on the current weather"
    : CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
  const context = aboutWeather
    ? ` Right now it is ${kind === "clear" ? "clear" : kind} and ${band}, and it is ${night ? "night" : "daytime"} for the visitor. The example must fit this weather.`
    : "";

  try {
    const { text } = await generateText({
      model: pollinations.chat("openai-fast"),
      system: SYSTEM,
      prompt: `Category: ${category}.${context} Variation: ${Math.random().toString(36).slice(2, 8)}. Avoid the most obvious example.`,
      maxTokens: 260,
      temperature: 1,
      maxRetries: 0,
      abortSignal: AbortSignal.timeout(9000),
    });
    const m = text.match(/\{[\s\S]*\}/);
    if (!m) throw new Error("no json");
    const j = JSON.parse(m[0]) as { prompt?: unknown; reply?: unknown };
    const prompt = clean(j.prompt, 100);
    const reply = Array.isArray(j.reply) ? j.reply.map((l) => clean(l, 120)).filter(Boolean).slice(0, 4) : [];
    if (!prompt || reply.length < 2) throw new Error("bad shape");
    return NextResponse.json(
      { prompt, reply },
      { headers: { "Cache-Control": "public, s-maxage=20, stale-while-revalidate=60" } },
    );
  } catch (error) {
    console.error("demo error:", error);
    return NextResponse.json({ error: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
