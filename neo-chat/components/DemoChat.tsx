"use client";

import { useEffect, useRef, useState } from "react";
import { useWeather } from "./useWeather";
import { look } from "@/lib/weather";

type Example = { prompt: string; reply: string[] };

// Used only while the AI example is loading, or if the AI is unavailable.
const LOCAL: Example[] = [
  { prompt: "Write 3 Instagram captions for a sunset photo", reply: ["1. Golden hour, no filter needed.", "2. Chasing light, collecting calm.", "3. The sky said goodnight beautifully."] },
  { prompt: "Translate to Urdu: Good morning, how are you?", reply: ["صبح بخیر، آپ کیسے ہیں؟", "Roman Urdu: Subah bakhair, aap kaise hain?"] },
  { prompt: "Make a 3-day plan to revise maths", reply: ["Day 1: Algebra basics, then 10 practice questions.", "Day 2: Geometry, draw each theorem once.", "Day 3: Past paper, then fix your 3 weak spots."] },
  { prompt: "Python: reverse a string", reply: ["text = \"hello\"", "print(text[::-1])   # olleh", "The [::-1] slice walks the string backwards."] },
  { prompt: "What can I cook with eggs and rice?", reply: ["Egg fried rice: scramble eggs, add cold rice and soy sauce.", "Ready in 10 minutes, with one pan to wash."] },
];

const BUCKET_MS = 20_000;

function band(t: number) {
  return t < 8 ? "cold" : t < 18 ? "cool" : t < 26 ? "mild" : t < 33 ? "warm" : "hot";
}

/** A looping example conversation. Each one is written fresh by the AI. */
export function DemoChat() {
  const w = useWeather();
  const [prompt, setPrompt] = useState(LOCAL[0].prompt);
  const [typed, setTyped] = useState("");
  const [lines, setLines] = useState<string[]>([]);
  const [reply, setReply] = useState<string[]>(LOCAL[0].reply);
  const weatherRef = useRef(w);
  weatherRef.current = w;

  useEffect(() => {
    let dead = false;
    const seen = new Set<string>();
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const localPick = (): Example => {
      const fresh = LOCAL.filter((e) => !seen.has(e.prompt));
      const pool = fresh.length ? fresh : LOCAL;
      return pool[Math.floor(Math.random() * pool.length)];
    };

    async function fromAI(): Promise<Example | null> {
      const wx = weatherRef.current;
      for (let attempt = 0; attempt < 3 && !dead; attempt++) {
        const p = new URLSearchParams({
          b: String(Math.floor(Date.now() / BUCKET_MS)),
          s: String(Math.floor(Math.random() * 4)),
        });
        if (wx) {
          p.set("k", look(wx.code, wx.isDay).kind);
          p.set("t", band(wx.temp));
          if (!wx.isDay) p.set("n", "1");
        }
        try {
          const r = await fetch(`/api/demo?${p}`);
          if (!r.ok) return null; // AI unavailable: use the built-in examples
          const j = (await r.json()) as Example;
          if (j?.prompt && Array.isArray(j.reply) && !seen.has(j.prompt)) return j;
        } catch {
          return null;
        }
      }
      return null;
    }

    (async () => {
      let next: Example | null = localPick();
      let pending: Promise<Example | null> = fromAI(); // the first AI example loads while a built-in one plays
      while (!dead) {
        const ex: Example = next ?? localPick();
        seen.add(ex.prompt);
        if (seen.size > 30) seen.clear();
        setPrompt(ex.prompt);
        setReply(ex.reply);
        setLines([]);
        setTyped("");
        if (reduce) {
          setTyped(ex.prompt);
          setLines(ex.reply);
        } else {
          await wait(400);
          for (let n = 1; n <= ex.prompt.length && !dead; n++) {
            setTyped(ex.prompt.slice(0, n));
            await wait(30);
          }
          await wait(350);
          for (let n = 1; n <= ex.reply.length && !dead; n++) {
            setLines(ex.reply.slice(0, n));
            await wait(700);
          }
        }
        // While this one is on screen, the next one is already being written.
        const got = await Promise.race([pending, wait(5500).then(() => "wait" as const)]);
        const result = got === "wait" ? await pending : got;
        await wait(reduce ? 6000 : 2500);
        next = result;
        pending = fromAI();
      }
    })();

    return () => {
      dead = true;
    };
  }, []);

  return (
    <div className="glass-dark ring-gold-deep/30 mx-auto w-full max-w-xl rounded-3xl p-5 text-left ring-1" aria-label="Example conversation">
      <p className="text-mint/80 mb-4 text-[11px] font-semibold uppercase tracking-[0.25em]">Example · written by the AI</p>
      <div className="flex justify-end">
        <p dir="auto" className="bg-mint text-ink min-h-9 max-w-[85%] rounded-2xl rounded-br-md px-4 py-2 text-sm font-medium">
          {typed}
          {typed.length < prompt.length && <span className="caret" />}
        </p>
      </div>
      <div className="mt-3 min-h-28 space-y-1.5 text-sm leading-6">
        {lines.slice(0, reply.length).map((l, i) => (
          <p key={i + l} dir="auto" className="anim-slideup text-cream/90">{l}</p>
        ))}
      </div>
    </div>
  );
}
