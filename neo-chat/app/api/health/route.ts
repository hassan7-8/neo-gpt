// Open /api/health in a browser to see whether the AI service is working. It never shows secrets.
export const runtime = "edge";

async function probe(url: string, init?: RequestInit) {
  try {
    const res = await fetch(url, { ...init, signal: AbortSignal.timeout(8000) });
    return { ok: res.ok, status: res.status };
  } catch (e) {
    return { ok: false, status: 0, error: String((e as Error)?.message ?? e).slice(0, 80) };
  }
}

export async function GET() {
  const key = process.env.POLLINATIONS_API_KEY;
  const auth = { Authorization: `Bearer ${key ?? ""}` };
  const models = await probe("https://gen.pollinations.ai/v1/models", { headers: auth });
  const chat: Record<string, unknown> = {};
  for (const model of ["openai-fast", "openai", "mistral"]) {
    chat[model] = await probe("https://gen.pollinations.ai/v1/chat/completions", {
      method: "POST",
      headers: { ...auth, "Content-Type": "application/json" },
      body: JSON.stringify({ model, max_tokens: 5, messages: [{ role: "user", content: "Say hi" }] }),
    });
  }
  return Response.json(
    {
      apiKeySet: Boolean(key),
      supabaseConfigured: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
      modelsList: models,
      chatModels: chat,
      hint: "status 401/403 = bad or missing API key, 402 = out of credit, 404 = model name no longer exists, 429 = busy, 0 = could not connect.",
    },
    { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
  );
}
