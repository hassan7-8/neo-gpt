// Extra AI providers that back up Pollinations. Pollinations stays the first choice everywhere;
// these two are only used when it is slow, busy or out of credit.
//
//   GEMINI_API_KEY         Google Gemini API key         -> chat + images + photo edits
//   CLOUDFLARE_API_TOKEN   Cloudflare Workers AI token   -> chat + images
//   CLOUDFLARE_ACCOUNT_ID  optional: found automatically from the token when it is allowed to list accounts
//
// The keys are read from environment variables only (set them in Vercel). They are never written into code.
// Nothing here uses Node-only APIs, so it also runs on the Edge runtime used by the chat route.

// The two addresses can be overridden (GEMINI_API_BASE, CLOUDFLARE_API_BASE) for testing; normally leave them unset.
const GEMINI_API = process.env.GEMINI_API_BASE ?? "https://generativelanguage.googleapis.com/v1beta";
const CF_API = process.env.CLOUDFLARE_API_BASE ?? "https://api.cloudflare.com/client/v4";

export const geminiKey = () => (process.env.GEMINI_API_KEY ?? "").trim();
export const cloudflareToken = () => (process.env.CLOUDFLARE_API_TOKEN ?? "").trim();
export const geminiConfigured = () => geminiKey().length > 0;
export const cloudflareConfigured = () => cloudflareToken().length > 0;

export const GEMINI_OPENAI_BASE = `${GEMINI_API}/openai`;

/** Model names can be changed in Vercel without touching the code. */
export function geminiChatModels(): string[] {
  const set = (process.env.GEMINI_CHAT_MODEL ?? "").trim();
  return set ? [set] : ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
}
export function geminiImageModels(): string[] {
  const set = (process.env.GEMINI_IMAGE_MODEL ?? "").trim();
  return set ? [set] : ["gemini-3.1-flash-image", "gemini-2.5-flash-image"];
}
// Cloudflare retires models regularly (llama-3.1-8b-instruct stopped working on 2026-05-30), so two current ones are listed.
// Change them in Vercel with CLOUDFLARE_CHAT_MODEL (one model id) when Cloudflare retires these too.
export function cloudflareChatModels(): string[] {
  const set = (process.env.CLOUDFLARE_CHAT_MODEL ?? "").trim();
  return set ? [set] : ["@cf/meta/llama-3.3-70b-instruct-fp8-fast", "@cf/google/gemma-4-26b-a4b-it"];
}
export const cloudflareImageModel = () =>
  (process.env.CLOUDFLARE_IMAGE_MODEL ?? "").trim() || "@cf/black-forest-labs/flux-1-schnell";

let cachedAccount: string | null = null;

/** Workers AI URLs contain the account id. Use the env var, otherwise ask Cloudflare which account the token belongs to. */
export async function cloudflareAccountId(): Promise<string | null> {
  const fromEnv = (process.env.CLOUDFLARE_ACCOUNT_ID ?? "").trim();
  if (fromEnv) return fromEnv;
  if (cachedAccount) return cachedAccount;
  if (!cloudflareConfigured()) return null;
  try {
    const res = await fetch(`${CF_API}/accounts?per_page=1`, {
      headers: { Authorization: `Bearer ${cloudflareToken()}` },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: { id?: string }[] };
    cachedAccount = json.result?.[0]?.id ?? null;
    return cachedAccount;
  } catch {
    return null;
  }
}

export async function cloudflareChatBase(): Promise<string | null> {
  const id = await cloudflareAccountId();
  return id ? `${CF_API}/accounts/${id}/ai/v1` : null;
}

// ------------------------------------------------------------------ images

export type ImageResult = { data: Buffer; contentType: string };

function fromBase64(b64: string, contentType: string): ImageResult {
  return { data: Buffer.from(b64, "base64"), contentType };
}

/** Text to picture with Cloudflare Workers AI (FLUX schnell). Returns null when it cannot make one. */
export async function cloudflareImage(prompt: string, seed: number, ms: number): Promise<ImageResult | null> {
  if (!cloudflareConfigured()) return null;
  const account = await cloudflareAccountId();
  if (!account) return null;
  const res = await fetch(`${CF_API}/accounts/${account}/ai/run/${cloudflareImageModel()}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${cloudflareToken()}`, "Content-Type": "application/json" },
    body: JSON.stringify({ prompt: prompt.slice(0, 2000), steps: 6, seed: Number.isFinite(seed) && seed >= 0 ? seed : 0 }),
    signal: AbortSignal.timeout(ms),
  });
  if (!res.ok) throw new Error(`cloudflare image ${res.status}`);
  const type = res.headers.get("content-type") ?? "";
  if (type.startsWith("image/")) return { data: Buffer.from(await res.arrayBuffer()), contentType: type };
  const json = (await res.json()) as { result?: { image?: string }; image?: string };
  const b64 = json.result?.image ?? json.image;
  return b64 ? fromBase64(b64, "image/jpeg") : null;
}

type GeminiPart = { text?: string; inlineData?: { mimeType?: string; data?: string }; inline_data?: { mime_type?: string; data?: string } };

/** Text (and optionally photos) to picture with Gemini. Returns null when the model answers with text only. */
export async function geminiImage(
  prompt: string,
  ms: number,
  photos: { mimeType: string; data: string }[] = [],
): Promise<ImageResult | null> {
  if (!geminiConfigured()) return null;
  const started = Date.now();
  let lastError = "";
  for (const model of geminiImageModels()) {
    const left = ms - (Date.now() - started);
    if (left < 3000) break;
    try {
      const res = await fetch(`${GEMINI_API}/models/${model}:generateContent`, {
        method: "POST",
        headers: { "x-goog-api-key": geminiKey(), "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                ...photos.map((p) => ({ inlineData: { mimeType: p.mimeType, data: p.data } })),
                { text: photos.length ? prompt : `Create an image: ${prompt}` },
              ],
            },
          ],
          generationConfig: { responseModalities: ["TEXT", "IMAGE"] },
        }),
        signal: AbortSignal.timeout(left),
      });
      if (!res.ok) {
        lastError = `gemini image ${res.status}`;
        continue;
      }
      const json = (await res.json()) as { candidates?: { content?: { parts?: GeminiPart[] } }[] };
      for (const part of json.candidates?.[0]?.content?.parts ?? []) {
        const data = part.inlineData?.data ?? part.inline_data?.data;
        if (data) return fromBase64(data, part.inlineData?.mimeType ?? part.inline_data?.mime_type ?? "image/png");
      }
      lastError = "gemini image: no picture in answer";
    } catch (e) {
      lastError = `gemini image: ${String((e as Error)?.message ?? e).slice(0, 80)}`;
    }
  }
  if (lastError) throw new Error(lastError);
  return null;
}
