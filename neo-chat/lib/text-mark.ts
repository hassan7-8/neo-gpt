// Invisible text mark for Cheap Mind AI chat replies: a short run of zero-width characters placed after the
// first sentence of each paragraph. Pure TypeScript (no Node-only imports) so it runs on the Edge runtime.
//
// HONEST LIMITS: anyone can strip zero-width characters (a "clean text" tool does it in one click), and the
// mark carries no personal data: it is the same tag for every user.
const SECRET = process.env.WATERMARK_SECRET ?? "cheap-mind-ai-default-mark-secret";

/** Small keyed hash (FNV-1a) giving 16 stable bits. */
function tag16(label: string): number {
  let h = 2166136261;
  for (const c of `${SECRET}|${label}`) {
    h ^= c.codePointAt(0)!;
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 16;
  return (h >>> 0) & 0xffff;
}

const ZERO = "\u200c"; // zero-width non-joiner
const ONE = "\u200d"; // zero-width joiner
const EDGE = "\u2060"; // word joiner
const TEXT_BITS = 16;

function textBits(): string {
  const t = tag16("text-v1");
  let s = "";
  for (let i = 15; i >= 0; i--) s += (t >> i) & 1 ? ONE : ZERO;
  return s;
}
const MARK = EDGE + textBits() + EDGE;

/** True if this text contains our hidden text mark; `count` is how many copies were found. */
export function detectText(text: string): { found: boolean; count: number } {
  let count = 0;
  let from = 0;
  for (;;) {
    const a = text.indexOf(EDGE, from);
    if (a < 0) break;
    const b = text.indexOf(EDGE, a + 1);
    if (b < 0) break;
    if (b - a - 1 === TEXT_BITS && text.slice(a, b + 1) === MARK) count++;
    from = b + 1;
  }
  return { found: count > 0, count };
}

/**
 * Adds the invisible mark to streamed chat text. It never touches code (fenced or inline), links, or
 * numbers, and adds at most one mark per paragraph, right after its first sentence ends.
 */
export class TextMarker {
  private inFence = false;
  private inInline = false;
  private ticks = 0; // consecutive backticks seen
  private word = ""; // current run of non-space characters
  private marked = false; // already marked in this paragraph
  private prev = "";

  push(chunk: string): string {
    let out = "";
    for (const ch of chunk) {
      out += ch;
      if (ch === "`") {
        this.ticks++;
        if (this.ticks === 3) {
          this.inFence = !this.inFence;
          this.inInline = false;
        }
      } else {
        if (this.ticks > 0 && this.ticks < 3 && !this.inFence) this.inInline = !this.inInline;
        this.ticks = 0;
      }
      if (ch === "\n") {
        if (this.prev === "\n") this.marked = false; // blank line = new paragraph
        this.word = "";
      } else if (/\s/.test(ch)) {
        this.word = "";
      } else {
        this.word += ch;
      }
      const ender = ch === "." || ch === "!" || ch === "?" || ch === "۔" || ch === "؟";
      if (
        ender &&
        !this.marked &&
        !this.inFence &&
        !this.inInline &&
        this.ticks === 0 &&
        !/(:\/\/|www\.|@)/.test(this.word) &&
        /[\p{L}\p{M})"'”’\]]/u.test(this.prev) &&
        this.word.length > 3
      ) {
        out += MARK;
        this.marked = true;
      }
      this.prev = ch;
    }
    return out;
  }
}
