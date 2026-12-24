import { detectImage } from "@/lib/watermark";
import { detectText } from "@/lib/text-mark";

export const maxDuration = 30;
const MAX_BYTES = 8 * 1024 * 1024;

/** POST text/plain {text} or an image file (multipart "file"): says whether it carries the Cheap Mind AI mark. */
export async function POST(req: Request) {
  try {
    const type = req.headers.get("content-type") ?? "";
    if (type.includes("multipart/form-data")) {
      const file = (await req.formData()).get("file");
      if (!(file instanceof File) || file.size === 0 || file.size > MAX_BYTES) {
        return Response.json({ error: "Please choose an image smaller than 8 MB." }, { status: 400 });
      }
      const r = await detectImage(Buffer.from(await file.arrayBuffer()));
      return Response.json({ kind: "image", found: r.found, score: Math.round(r.score * 100) });
    }
    const body = (await req.json()) as { text?: string };
    const text = (body.text ?? "").slice(0, 100000);
    if (!text.trim()) return Response.json({ error: "Paste some text first." }, { status: 400 });
    return Response.json({ kind: "text", ...detectText(text) });
  } catch {
    return Response.json({ error: "Could not check that. Please try again." }, { status: 400 });
  }
}
