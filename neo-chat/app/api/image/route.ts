import { requireUser } from "@/lib/supabase/get-user";
import { markImage } from "@/lib/watermark";
import { isBlockedPrompt, BLOCKED_MESSAGE } from "@/lib/content-safety";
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
  if (!process.env.POLLINATIONS_API_KEY) {
    return new Response("POLLINATIONS_API_KEY is not set", { status: 500 });
  }

  const url = new URL(`${IMAGE_BASE}/${encodeURIComponent(prompt)}`);
  url.searchParams.set("model", IMAGE_MODEL);
  url.searchParams.set("width", "1024");
  url.searchParams.set("height", "1024");
  url.searchParams.set("safe", "true"); // ask the image service to apply its safety filter
  url.searchParams.set("seed", String(Number.isFinite(seed) ? seed : -1));

  try {
    const upstream = await fetch(url, {
      headers: { Authorization: `Bearer ${process.env.POLLINATIONS_API_KEY}` },
      signal: AbortSignal.timeout(50000), // answer with a clear error before the host cuts us off
    });

    if (!upstream.ok || !upstream.body) {
      const detail = await upstream.text().catch(() => "");
      return new Response(
        `Image generation failed (${upstream.status}). ${detail.slice(0, 300)}`,
        { status: 502 },
      );
    }

    // Add the invisible Cheap Mind AI mark before the picture leaves our server.
    const marked = await markImage(Buffer.from(await upstream.arrayBuffer()));
    return new Response(new Uint8Array(marked.data), {
      headers: {
        "Content-Type": marked.type,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Could not reach the image service", { status: 502 });
  }
}
