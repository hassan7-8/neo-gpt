"use client";

import { useEffect, useRef, useState } from "react";
import { look } from "@/lib/weather";
import { useWeather } from "./useWeather";

type Scenario = { id: string; tab: string; prompt: string; reply: string[]; rtl?: boolean };

const BASE: Scenario[] = [
  {
    id: "captions",
    tab: "✍️ Writing",
    prompt: "Write 3 Instagram captions for a sunset photo",
    reply: ["1. Golden hour, no filter needed. ✨", "2. Chasing light, collecting calm.", "3. The sky said goodnight beautifully."],
  },
  {
    id: "urdu",
    tab: "🌐 اردو",
    prompt: "Translate to Urdu: Good morning, how are you?",
    reply: ["صبح بخیر، آپ کیسے ہیں؟", "Roman Urdu: Subah bakhair, aap kaise hain?"],
    rtl: true,
  },
  {
    id: "study",
    tab: "📚 Study",
    prompt: "Make a 3-day plan to revise maths",
    reply: ["Day 1: Algebra basics, then 10 practice questions.", "Day 2: Geometry, draw each theorem once.", "Day 3: Past paper, then fix your 3 weak spots."],
  },
  {
    id: "code",
    tab: "💻 Code",
    prompt: "Python: reverse a string",
    reply: ["text = \"hello\"", "print(text[::-1])   # olleh", "The [::-1] slice walks the string backwards."],
  },
];

/** A looping example conversation. It is only a demo, but the weather one uses your real local weather. */
export function DemoChat() {
  const w = useWeather();
  const weather: Scenario = w
    ? (() => {
        const l = look(w.code, w.isDay);
        return {
          id: "weather",
          tab: "🌦️ Weather",
          prompt: "Do I need an umbrella today?",
          reply: [`Right now in ${w.city}: ${w.temp}°C, ${l.label.toLowerCase()} ${l.emoji}`, l.advice],
        };
      })()
    : {
        id: "weather",
        tab: "🌦️ Weather",
        prompt: "Do I need an umbrella today?",
        reply: ["Rain today? Tell me your city and I'll tell you what to wear.", "(On the live site this uses your real local weather.)"],
      };
  const scenarios = [BASE[0], weather, BASE[1], BASE[2], BASE[3]];

  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [lines, setLines] = useState(0);
  const pinned = useRef(false);
  const scenariosRef = useRef(scenarios);
  scenariosRef.current = scenarios;
  const indexRef = useRef(0);

  const pick = (i: number) => {
    pinned.current = true; // the visitor chose one: stop rotating
    indexRef.current = i;
    setIndex(i);
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dead = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      let shownKey = "";
      while (!dead) {
        const list = scenariosRef.current;
        const i = indexRef.current % list.length;
        const s = list[i];
        const key = `${s.id}|${s.reply.join("")}`;
        if (reduce) {
          setTyped(s.prompt);
          setLines(s.reply.length);
          await wait(1000);
          continue;
        }
        shownKey = key;
        setTyped("");
        setLines(0);
        await wait(500);
        for (let n = 1; n <= s.prompt.length && !dead; n++) {
          setTyped(s.prompt.slice(0, n));
          await wait(32);
          if (indexRef.current % list.length !== i) break;
        }
        if (indexRef.current % list.length !== i) continue; // visitor switched tab: restart
        await wait(400);
        for (let n = 1; n <= s.reply.length && !dead; n++) {
          setLines(n);
          await wait(600);
        }
        for (let t = 0; t < 40 && !dead; t++) {
          await wait(100);
          if (indexRef.current % list.length !== i) break;
        }
        if (!pinned.current && indexRef.current % list.length === i) {
          indexRef.current = (i + 1) % list.length;
          setIndex(indexRef.current);
        }
        void shownKey;
      }
    })();
    return () => {
      dead = true;
    };
  }, []);

  const s = scenarios[index % scenarios.length];
  return (
    <div className="glass-dark ring-gold-deep/30 mx-auto w-full max-w-xl rounded-3xl p-5 text-left ring-1" aria-label="Example conversation">
      <div className="mb-4 flex flex-wrap items-center gap-1.5">
        <p className="text-mint/80 mr-2 text-[11px] font-semibold uppercase tracking-[0.25em]">Example</p>
        {scenarios.map((sc, i) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => pick(i)}
            aria-pressed={i === index % scenarios.length}
            className={`press rounded-full px-2.5 py-1 text-xs font-semibold ring-1 transition-colors ${
              i === index % scenarios.length ? "bg-mint text-ink ring-transparent" : "text-cream/70 ring-cream/20 hover:text-cream"
            }`}
          >
            {sc.tab}
          </button>
        ))}
      </div>
      <div className="flex justify-end">
        <p dir="auto" className="bg-mint text-ink min-h-9 max-w-[85%] rounded-2xl rounded-br-md px-4 py-2 text-sm font-medium">
          {typed}
          {typed.length < s.prompt.length && <span className="caret" />}
        </p>
      </div>
      <div dir={s.rtl ? "auto" : undefined} className="mt-3 min-h-28 space-y-1.5 text-sm leading-6">
        {s.reply.slice(0, lines).map((l) => (
          <p key={s.id + l} dir="auto" className="anim-slideup text-cream/90">{l}</p>
        ))}
      </div>
    </div>
  );
}
