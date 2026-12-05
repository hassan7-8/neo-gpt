import { NextResponse } from "next/server";

export const runtime = "edge";

// Karachi is used only when we cannot tell roughly where the visitor is.
const FALLBACK = { city: "Karachi", lat: 24.86, lon: 67.01 };

const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/**
 * Weather for the visitor's rough area. Vercel tells us the city from the
 * connection (no GPS, no permission pop-up, nothing is stored). Data comes
 * from Open-Meteo, a free service that needs no key.
 */
export async function GET(req: Request) {
  const h = req.headers;
  const lat = Number(h.get("x-vercel-ip-latitude"));
  const lon = Number(h.get("x-vercel-ip-longitude"));
  const located = Number.isFinite(lat) && Number.isFinite(lon) && h.get("x-vercel-ip-latitude") !== null;
  let city = FALLBACK.city;
  if (located) {
    try {
      city = decodeURIComponent(h.get("x-vercel-ip-city") ?? "") || "Your area";
    } catch {
      city = "Your area";
    }
  }
  const la = located ? lat : FALLBACK.lat;
  const lo = located ? lon : FALLBACK.lon;

  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}` +
      `&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=4`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error(`open-meteo ${res.status}`);
    const j = await res.json();
    const c = j.current;
    const d = j.daily;
    const days = (d.time as string[]).map((t, i) => ({
      label: i === 0 ? "Today" : DAY[new Date(`${t}T12:00:00Z`).getUTCDay()],
      code: d.weather_code[i],
      max: Math.round(d.temperature_2m_max[i]),
      min: Math.round(d.temperature_2m_min[i]),
    }));
    return NextResponse.json(
      {
        city,
        temp: Math.round(c.temperature_2m),
        feels: Math.round(c.apparent_temperature),
        humidity: Math.round(c.relative_humidity_2m),
        wind: Math.round(c.wind_speed_10m),
        code: c.weather_code,
        isDay: c.is_day === 1,
        days,
      },
      // private: the answer depends on who is asking, so shared caches must not reuse it.
      { headers: { "Cache-Control": "private, max-age=600" } },
    );
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
