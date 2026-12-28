import {
  GEMINI_OPENAI_BASE,
  cloudflareAccountId,
  cloudflareChatModels,
  cloudflareConfigured,
  cloudflareToken,
  geminiChatModels,
  geminiConfigured,
  geminiImageModels,
  geminiKey,
} from "@/lib/providers";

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

/** A tiny real chat request, so the page shows whether answers truly work, plus the provider's own reason if not. */
async function tryChat(base: string, key: string, model: string) {
  try {
    const res = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model, max_tokens: 8, messages: [{ role: "user", content: "Say hi" }] }),
      signal: AbortSignal.timeout(9000),
    });
    const text = await res.text().catch(() => "");
    let reason = "";
    if (!res.ok) {
      try {
        const j = JSON.parse(text) as unknown;
        const first = Array.isArray(j) ? j[0] : j;
        reason = String((first as { error?: { message?: string } })?.error?.message ?? text).slice(0, 220);
      } catch {
        reason = text.slice(0, 220);
      }
    }
    return { ok: res.ok, status: res.status, model, ...(reason ? { reason } : {}) };
  } catch (e) {
    return { ok: false, status: 0, model, reason: String((e as Error)?.message ?? e).slice(0, 120) };
  }
}

async function backups() {
  const out: Record<string, unknown> = {
    gemini: { keySet: geminiConfigured() },
    cloudflare: { tokenSet: cloudflareConfigured() },
  };
  if (geminiConfigured()) {
    const [first, second] = geminiChatModels();
    const test = await tryChat(GEMINI_OPENAI_BASE, geminiKey(), first);
    out.gemini = {
      keySet: true,
      answerTest: test,
      ...(!test.ok && second ? { secondModelTest: await tryChat(GEMINI_OPENAI_BASE, geminiKey(), second) } : {}),
      imageModels: geminiImageModels(),
    };
  }
  if (cloudflareConfigured()) {
    const accountId = await cloudflareAccountId();
    out.cloudflare = {
      tokenSet: true,
      tokenCheck: await probe(`${process.env.CLOUDFLARE_API_BASE ?? "https://api.cloudflare.com/client/v4"}/user/tokens/verify`, {
        headers: { Authorization: `Bearer ${cloudflareToken()}` },
      }),
      accountFound: Boolean(accountId),
      ...(accountId
        ? await (async () => {
            const base = `${process.env.CLOUDFLARE_API_BASE ?? "https://api.cloudflare.com/client/v4"}/accounts/${accountId}/ai/v1`;
            const [first, second] = cloudflareChatModels();
            const test = await tryChat(base, cloudflareToken(), first);
            return { answerTest: test, ...(!test.ok && second ? { secondModelTest: await tryChat(base, cloudflareToken(), second) } : {}) };
          })()
        : { note: "Set CLOUDFLARE_ACCOUNT_ID in Vercel (Cloudflare dashboard > Workers AI shows it)." }),
    };
  }
  return out;
}

export async function GET() {
  const key = process.env.POLLINATIONS_API_KEY;
  const auth = { Authorization: `Bearer ${key ?? ""}` };
  const models = await probe("https://gen.pollinations.ai/v1/models", { headers: auth });
  const chat: Record<string, unknown> = {};
  for (const model of ["openai-fast", "openai", "mistral"]) {
    const r = await fetch("https://gen.pollinations.ai/v1/chat/completions", {
      method: "POST",
      headers: { ...auth, "Content-Type": "application/json" },
      body: JSON.stringify({ model, max_tokens: 20, messages: [{ role: "user", content: "Say hi" }] }),
      signal: AbortSignal.timeout(8000),
    }).catch(() => null);
    const body = r ? await r.text().catch(() => "") : "";
    const outOfBalance = /paid balance|top[- ]?up/i.test(body);
    chat[model] = { ok: Boolean(r?.ok) && !outOfBalance, status: r?.status ?? 0, ...(outOfBalance ? { problem: "Pollinations says the paid balance is empty. Chat uses the backups until you top up." } : {}) };
  }
  return Response.json(
    {
      apiKeySet: Boolean(key),
      supabaseConfigured: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
      modelsList: models,
      chatModels: chat,
      backups: await backups(),
      hint: "status 401/403 = bad or missing API key, 402 = out of credit, 404 = model name no longer exists, 429 = busy, 0 = could not connect.",
    },
    { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
  );
}
