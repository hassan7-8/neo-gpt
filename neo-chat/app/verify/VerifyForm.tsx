"use client";

import { useState } from "react";

export function VerifyForm() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(body: BodyInit, headers?: HeadersInit) {
    setBusy(true);
    setResult("");
    try {
      const r = await fetch("/api/verify", { method: "POST", body, headers });
      const j = await r.json();
      if (j.error) setResult(j.error);
      else if (j.kind === "image")
        setResult(j.found ? `Cheap Mind AI mark found in this picture (match ${j.score}%).` : `No Cheap Mind AI mark found (match ${j.score}%).`);
      else setResult(j.found ? "Cheap Mind AI mark found in this text." : "No Cheap Mind AI mark found in this text.");
    } catch {
      setResult("Could not check that. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="font-semibold" htmlFor="vt">Text</label>
        <textarea id="vt" value={text} onChange={(e) => setText(e.target.value)} rows={5} className="bg-paper ring-ink/10 mt-2 w-full rounded-xl p-3 ring-1" placeholder="Paste text here" />
        <button type="button" disabled={busy} onClick={() => run(JSON.stringify({ text }), { "Content-Type": "application/json" })} className="press bg-mint text-ink mt-2 rounded-xl px-5 py-2 text-sm font-semibold disabled:opacity-50">
          Check text
        </button>
      </div>
      <div>
        <label className="font-semibold" htmlFor="vf">Picture</label>
        <input
          id="vf"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          disabled={busy}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            const fd = new FormData();
            fd.append("file", f);
            void run(fd);
          }}
          className="mt-2 block text-sm"
        />
      </div>
      {result && <p role="status" className="bg-paper ring-gold-deep/20 rounded-xl p-4 font-semibold ring-1">{result}</p>}
    </div>
  );
}
