// Invisible provenance marks for Cheap Mind AI output.
//
// IMAGES: a 48-bit tag is hidden in the picture itself (not in metadata) by nudging two mid-frequency
//   DCT coefficients of every 8x8 luminance block (quantisation index modulation). Each bit is repeated
//   in hundreds of pseudo-randomly chosen blocks, so it survives JPEG re-saving, mild noise and
//   screenshots at the same size.
// (The text mark lives in text-mark.ts because the chat route runs on the Edge runtime, which has no Node crypto/sharp.)
//
// HONEST LIMITS: no invisible mark is impossible to remove. Cropping/resizing heavily, re-drawing the
// picture with another AI, or pasting text through a "clean" tool can erase it. The mark proves nothing
// about who used the picture, and it carries no personal data: it is the same tag for every user.
import { createHmac } from "crypto";
import sharp from "sharp";

const SECRET = process.env.WATERMARK_SECRET ?? "cheap-mind-ai-default-mark-secret";

function tag(label: string, bytes: number): Buffer {
  return createHmac("sha256", SECRET).update(label).digest().subarray(0, bytes);
}

// ------------------------------------------------------------------ images
const N = 8;
const STEP = 31; // quantisation step: larger = stronger mark, slightly more visible
// Low and mid frequencies: low ones survive blur and shrinking, mid ones survive heavy JPEG compression.
const COEFS: [number, number][] = [[1, 2], [2, 1], [3, 2], [2, 3]];
const BITS = 48;

const basis = (u: number, x: number) => (u === 0 ? Math.SQRT1_2 : 1) * 0.5 * Math.cos(((2 * x + 1) * u * Math.PI) / 16);
const BASIS: number[][] = Array.from({ length: N }, (_, u) => Array.from({ length: N }, (_, x) => basis(u, x)));

function imageBits(): number[] {
  const t = tag("image-v1", 6);
  const bits: number[] = [];
  for (const b of t) for (let i = 7; i >= 0; i--) bits.push((b >> i) & 1);
  return bits;
}

/** Keyed shuffle of 0..47: block (bx, by) carries bit PERM[(bx + 3*by) % 32]. A crop only shifts this cycle. */
const PERM: number[] = (() => {
  const p = Array.from({ length: BITS }, (_, i) => i);
  let seed = tag("layout", 4).readUInt32BE(0) || 1;
  for (let i = BITS - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [p[i], p[j]] = [p[j], p[i]];
  }
  return p;
})();
const slot = (bx: number, by: number) => (bx + 3 * by) % BITS;

const qim = (c: number, bit: number) => Math.round((c - (bit * STEP) / 2) / STEP) * STEP + (bit * STEP) / 2;

function luma(rgb: Buffer, w: number, h: number): Float32Array {
  const y = new Float32Array(w * h);
  for (let i = 0, p = 0; i < y.length; i++, p += 3) y[i] = 0.299 * rgb[p] + 0.587 * rgb[p + 1] + 0.114 * rgb[p + 2];
  return y;
}

function coef(y: Float32Array, w: number, bx: number, by: number, u: number, v: number): number {
  let s = 0;
  for (let j = 0; j < N; j++) {
    const row = (by + j) * w + bx;
    for (let i = 0; i < N; i++) s += y[row + i] * BASIS[u][i] * BASIS[v][j];
  }
  return s;
}

/** Returns the picture as a high-quality JPEG with the hidden tag added. Falls back to the original on any problem. */
export async function markImage(input: Buffer): Promise<{ data: Buffer; type: string }> {
  try {
    const { data, info } = await sharp(input).removeAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
    const { width: w, height: h } = info;
    if (w < 64 || h < 64) return { data: input, type: "image/jpeg" };
    const y = luma(data, w, h);
    const bits = imageBits();
    const bw = Math.floor(w / N);
    const bh = Math.floor(h / N);
    const out = Buffer.from(data); // RGB, 3 bytes per pixel
    for (let by = 0; by < bh; by++) {
      for (let bx = 0; bx < bw; bx++) {
        const bit = bits[PERM[slot(bx, by)]];
        const px = bx * N;
        const py = by * N;
        const delta = new Float32Array(N * N);
        for (const [u, v] of COEFS) {
          const c = coef(y, w, px, py, u, v);
          const d = qim(c, bit) - c;
          for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) delta[j * N + i] += d * BASIS[u][i] * BASIS[v][j];
        }
        for (let j = 0; j < N; j++) {
          for (let i = 0; i < N; i++) {
            const o = ((py + j) * w + px + i) * 3;
            const d = delta[j * N + i];
            out[o] = Math.max(0, Math.min(255, Math.round(out[o] + d)));
            out[o + 1] = Math.max(0, Math.min(255, Math.round(out[o + 1] + d)));
            out[o + 2] = Math.max(0, Math.min(255, Math.round(out[o + 2] + d)));
          }
        }
      }
    }
    const jpeg = await sharp(out, { raw: { width: w, height: h, channels: 3 } })
      .jpeg({ quality: 94, chromaSubsampling: "4:4:4" })
      .toBuffer();
    return { data: jpeg, type: "image/jpeg" };
  } catch {
    return { data: input, type: "image/jpeg" };
  }
}

/** Looks for the hidden tag. `score` is the share of the 48 bits that match (about 0.5 = nothing there). */
export async function detectImage(input: Buffer): Promise<{ found: boolean; score: number }> {
  try {
    const { data, info } = await sharp(input).removeAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
    const { width: w, height: h } = info;
    if (w < 64 || h < 64) return { found: false, score: 0 };
    const y = luma(data, w, h);
    const want = imageBits();
    // Look at the middle of the picture only (fast), and try every 8x8 grid offset so a crop cannot hide the mark.
    const rw = Math.min(w - 16, 512);
    const rh = Math.min(h - 16, 512);
    const x0 = Math.floor((w - rw) / 2);
    const y0 = Math.floor((h - rh) / 2);
    let best = 0;
    for (let oy = 0; oy < N; oy++) {
      for (let ox = 0; ox < N; ox++) {
        const votes = new Float64Array(BITS); // votes per cycle slot
        const bw = Math.floor((rw - ox) / N);
        const bh = Math.floor((rh - oy) / N);
        for (let by = 0; by < bh; by++) {
          for (let bx = 0; bx < bw; bx++) {
            let vote = 0;
            for (const [u, v] of COEFS) {
              const c = coef(y, w, x0 + ox + bx * N, y0 + oy + by * N, u, v);
              vote += Math.abs(c - qim(c, 0)) - Math.abs(c - qim(c, 1)); // >0 means "looks like a 1"
            }
            votes[slot(bx, by)] += vote;
          }
        }
        for (let shift = 0; shift < BITS; shift++) {
          let match = 0;
          for (let t = 0; t < BITS; t++) if (votes[t] > 0 === (want[PERM[(t + shift) % BITS]] === 1)) match++;
          if (match > best) best = match;
        }
      }
    }
    const score = best / BITS;
    return { found: score >= 0.95, score }; // at most 2 of 48 bits wrong: a false hit on an unmarked picture is about 1 in 100 million
  } catch {
    return { found: false, score: 0 };
  }
}
