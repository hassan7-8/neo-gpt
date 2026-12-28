import { requireUser } from "@/lib/supabase/get-user";
import { SUPABASE_URL } from "@/lib/supabase/config";
import { markImage } from "@/lib/watermark";
import { isBlockedPrompt, BLOCKED_MESSAGE } from "@/lib/content-safety";
import { geminiConfigured, geminiImage, type ImageResult } from "@/lib/providers";

export const maxDuration = 60;

const IMAGE_BASE = "https://gen.pollinations.ai/image";
// Model names can be changed in Vercel without touching the code.
const MODEL_ONE = process.env.POLLINATIONS_EDIT_MODEL ?? "kontext";
const MODEL_MANY = process.env.POLLINATIONS_EDIT_MODEL_MULTI ?? "nanobanana";

/** Only photos from our own Supabase "photo-edits" bucket may be sent to the editor. */
function isOurPhoto(url: string) {
  return Boolean(
    SUPABASE_URL && url.startsWith(`${SUPABASE_URL}/storage/v1/object/public/photo-edits/`),
  );
}

export async function GET(req: Request) {
  const denied = await requireUser();
  if (denied) return denied;

  const { searchParams } = new URL(req.url);
  const prompt = (searchParams.get("prompt") ?? "").trim().slice(0, 500);
  const images = (searchParams.get("image") ?? "").split(",").map((u) => u.trim()).filter(Boolean).slice(0, 2);
  const seed = Number.parseInt(searchParams.get("seed") ?? "", 10);

  if (!prompt) return new Response("Missing instructions", { status: 400 });
  if (isBlockedPrompt(prompt)) return new Response(BLOCKED_MESSAGE, { status: 400 });
  if (images.length === 0 || !images.every(isOurPhoto)) {
    return new Response("Missing or invalid photo", { status: 400 });
  }
  const seedValue = Number.isFinite(seed) ? seed : -1;
  const started = Date.now();
  const left = () => 54000 - (Date.now() - started);

  // 1) Pollinations first, as always.
  async function viaPollinations(): Promise<ImageResult | null> {
    if (!process.env.POLLINATIONS_API_KEY) return null;
    const url = new URL(`${IMAGE_BASE}/${encodeURIComponent(prompt)}`);
    url.searchParams.set("model", images.length > 1 ? MODEL_MANY : MODEL_ONE);
    url.searchParams.set("image", images.join(","));
    url.searchParams.set("seed", String(seedValue));
    url.searchParams.set("safe", "true");
    const upstream = await fetch(url, {
      headers: { Authorization: `Bearer ${process.env.POLLINATIONS_API_KEY}` },
      signal: AbortSignal.timeout(geminiConfigured() ? 30000 : 50000),
    });
    if (!upstream.ok) throw new Error(`pollinations ${upstream.status}`);
    return { data: Buffer.from(await upstream.arrayBuffer()), contentType: upstream.headers.get("content-type") ?? "image/jpeg" };
  }

  // 2) Gemini can edit photos too. (Cloudflare's text-to-image model cannot, so it is not used here.)
  async function viaGemini(): Promise<ImageResult | null> {
    if (!geminiConfigured()) return null;
    const photos = await Promise.all(
      images.map(async (u) => {
        const r = await fetch(u, { signal: AbortSignal.timeout(6000) });
        if (!r.ok) throw new Error(`photo ${r.status}`);
        const type = r.headers.get("content-type") ?? "image/jpeg";
        return { mimeType: type.split(";")[0], data: Buffer.from(await r.arrayBuffer()).toString("base64") };
      }),
    );
    return geminiImage(prompt, Math.min(20000, left()), photos);
  }

  for (const [name, run] of [["pollinations", viaPollinations], ["gemini", viaGemini]] as const) {
    if (left() < 4000) break;
    try {
      const found = await run();
      if (!found || found.data.length === 0) continue;
      // Add the invisible Cheap Mind AI mark before the picture leaves our server.
      const marked = await markImage(found.data);
      return new Response(new Uint8Array(marked.data), {
        headers: {
          "Content-Type": marked.type,
          "Cache-Control": "private, max-age=31536000, immutable",
        },
      });
    } catch (error) {
      console.error(`photo edit (${name}) failed:`, error);
    }
  }
  return new Response("Photo editing is busy right now. Please try again in a moment.", { status: 502 });
}
