"use client";

import { useState } from "react";
import { look } from "@/lib/weather";
import { useWeather } from "./useWeather";

/** A small weather tab on the right edge of every page. Click it to open the forecast. */
export function WeatherWidget() {
  const w = useWeather();
  const [open, setOpen] = useState(false);
  if (!w) return null; // no data: show nothing rather than a broken box

  const now = look(w.code, w.isDay);
  return (
    <div className="weather fixed right-0 top-1/3 z-40 flex items-start" data-kind={now.kind} data-night={!w.isDay}>
      {open && (
        <div className="weather-card anim-slideup mr-2 w-60 rounded-2xl p-4 text-sm shadow-xl" role="dialog" aria-label="Weather">
          <p className="text-xs font-semibold uppercase tracking-widest opacity-70">{w.city}</p>
          <div className="mt-1 flex items-center gap-3">
            <span className="weather-icon text-5xl" aria-hidden>{now.emoji}</span>
            <div>
              <p className="font-display text-4xl font-semibold leading-none">{w.temp}°</p>
              <p className="mt-1 opacity-80">{now.label}</p>
            </div>
          </div>
          <p className="mt-3 text-xs opacity-80">Feels like {w.feels}° · Humidity {w.humidity}% · Wind {w.wind} km/h</p>
          <ul className="mt-3 grid grid-cols-4 gap-1 text-center text-[11px]">
            {w.days.map((d) => (
              <li key={d.label} className="rounded-lg bg-white/10 px-1 py-1.5">
                <p className="opacity-70">{d.label}</p>
                <p className="text-base" aria-hidden>{look(d.code).emoji}</p>
                <p className="font-semibold">{d.max}°</p>
                <p className="opacity-60">{d.min}°</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs italic opacity-80">{now.advice}</p>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={`Weather in ${w.city}: ${w.temp} degrees, ${now.label}. ${open ? "Close" : "Open"} forecast`}
        className="weather-tab press flex flex-col items-center gap-0.5 rounded-l-2xl px-2.5 py-2 shadow-lg"
      >
        <span className="weather-icon text-xl" aria-hidden>{now.emoji}</span>
        <span className="text-xs font-semibold">{w.temp}°</span>
      </button>
    </div>
  );
}
