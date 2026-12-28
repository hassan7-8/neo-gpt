import { requireUser } from "@/lib/supabase/get-user";
import { markImage } from "@/lib/watermark";
import { isBlockedPrompt, BLOCKED_MESSAGE } from "@/lib/content-safety";
import { cloudflareConfigured, cloudflareImage, geminiConfigured, geminiImage, type ImageResult } from "@/lib/providers";
export const maxDuration = 60;

const IMAGE_BASE = "https://gen.pollinations.ai/image";
const IMAGE_MODEL = "flux";

export async function GET(req: Request) {
  const denied = await requireUser();
  if (denied) return denied;

  const { searchParams } = new URL(req.url);
  const prompt = (searchParams.get("prompt") ?? "").trim().slice(0, 500);
  const seed = Number.parseInt(searchParams.get("seed") ?? "", 10);

  if (!prompt) {
    return new Response("Missing prompt", { status: 400 });
  }
  if (isBlockedPrompt(prompt)) {
    return new Response(BLOCKED_MESSAGE, { status: 400 });
  }
  const seedValue = Number.isFinite(seed) ? seed : -1;
  const started = Date.now();
  const left = () => 54000 - (Date.now() - started); // the host stops us at 60 s

  // 1) Pollinations first, as always.
  async function viaPollinations(): Promise<ImageResult | null> {
    if (!process.env.POLLINATIONS_API_KEY) return null;
    const url = new URL(`${IMAGE_BASE}/${encodeURIComponent(prompt)}`);
    url.searchParams.set("model", IMAGE_MODEL);
    url.searchParams.set("width", "1024");
    url.searchParams.set("height", "1024");
    url.searchParams.set("safe", "true"); // ask the image service to apply its safety filter
    url.searchParams.set("seed", String(seedValue));
    // Leave time for the backups: Pollinations gets at most 26 s when a backup is set up, otherwise the full wait.
    const backups = cloudflareConfigured() || geminiConfigured();
    const upstream = await fetch(url, {
      headers: { Authorization: `Bearer ${process.env.POLLINATIONS_API_KEY}` },
      signal: AbortSignal.timeout(backups ? 26000 : 50000),
    });
    if (!upstream.ok) throw new Error(`pollinations ${upstream.status}`);
    return { data: Buffer.from(await upstream.arrayBuffer()), contentType: upstream.headers.get("content-type") ?? "image/jpeg" };
  }

  // 2) and 3) Cloudflare and Gemini, only if their keys are set.
  const steps: [string, () => Promise<ImageResult | null>][] = [
    ["pollinations", viaPollinations],
    ["cloudflare", () => cloudflareImage(prompt, seedValue, Math.min(14000, left()))],
    ["gemini", () => geminiImage(prompt, Math.min(20000, left()))],
  ];

  for (const [name, run] of steps) {
    if (left() < 4000) break;
    try {
      const found = await run();
      if (!found || found.data.length === 0) continue;
      // Add the invisible Cheap Mind AI mark before the picture leaves our server.
      const marked = await markImage(found.data);
      return new Response(new Uint8Array(marked.data), {
        headers: {
          "Content-Type": marked.type,
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    } catch (error) {
      console.error(`image (${name}) failed:`, error);
    }
  }
  return new Response("Image creation is busy right now. Please try again in a moment.", { status: 502 });
}
