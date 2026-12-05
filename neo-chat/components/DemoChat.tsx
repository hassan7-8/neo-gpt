"use client";

import { useEffect, useState } from "react";

const PROMPT = "Write 3 Instagram captions for a sunset photo";
const REPLY = [
  "1. Golden hour, no filter needed. ✨",
  "2. Chasing light, collecting calm.",
  "3. The sky said goodnight beautifully.",
];

/** A looping example conversation. It is only a demo, not a live chat. */
export function DemoChat() {
  const [typed, setTyped] = useState("");
  const [lines, setLines] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setTyped(PROMPT);
      setLines(REPLY.length);
      return;
    }
    let dead = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      while (!dead) {
        setTyped("");
        setLines(0);
        await wait(700);
        for (let i = 1; i <= PROMPT.length && !dead; i++) {
          setTyped(PROMPT.slice(0, i));
          await wait(38);
        }
        await wait(500);
        for (let i = 1; i <= REPLY.length && !dead; i++) {
          setLines(i);
          await wait(650);
        }
        await wait(3500);
      }
    })();
    return () => {
      dead = true;
    };
  }, []);

  return (
    <div className="glass-dark ring-gold-deep/30 mx-auto w-full max-w-xl rounded-3xl p-5 text-left ring-1" aria-label="Example conversation">
      <p className="text-mint/80 mb-4 text-[11px] font-semibold uppercase tracking-[0.25em]">Example</p>
      <div className="flex justify-end">
        <p className="bg-mint text-ink min-h-9 max-w-[85%] rounded-2xl rounded-br-md px-4 py-2 text-sm font-medium">
          {typed}
          {typed.length < PROMPT.length && <span className="caret" />}
        </p>
      </div>
      <div className="mt-3 min-h-28 space-y-1.5 text-sm leading-6">
        {REPLY.slice(0, lines).map((l) => (
          <p key={l} className="anim-slideup text-cream/90">{l}</p>
        ))}
      </div>
    </div>
  );
}
