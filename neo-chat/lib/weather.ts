export type Weather = {
  city: string;
  temp: number;
  feels: number;
  humidity: number;
  wind: number;
  code: number;
  isDay: boolean;
  days: { code: number; max: number; min: number; label: string }[];
};

export type Look = { label: string; emoji: string; kind: "clear" | "cloud" | "fog" | "rain" | "snow" | "storm"; advice: string };

/** Turns a WMO weather code (what Open-Meteo gives us) into words and a picture. */
export function look(code: number, isDay = true): Look {
  if (code === 0) return { label: isDay ? "Sunny" : "Clear night", emoji: isDay ? "☀️" : "🌙", kind: "clear", advice: isDay ? "Great day to go out. Sunscreen helps if it's hot." : "A clear night. Nice for a walk." };
  if (code === 1 || code === 2) return { label: "Partly cloudy", emoji: isDay ? "⛅" : "☁️", kind: "cloud", advice: "Comfortable. No umbrella needed." };
  if (code === 3) return { label: "Cloudy", emoji: "☁️", kind: "cloud", advice: "Grey skies, but dry for now." };
  if (code === 45 || code === 48) return { label: "Foggy", emoji: "🌫️", kind: "fog", advice: "Low visibility. Drive slowly with lights on." };
  if (code >= 51 && code <= 57) return { label: "Drizzle", emoji: "🌦️", kind: "rain", advice: "Light drizzle. A small umbrella is smart." };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return { label: "Rain", emoji: "🌧️", kind: "rain", advice: "Yes, take an umbrella today." };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { label: "Snow", emoji: "❄️", kind: "snow", advice: "Snow around. Dress warm and watch for ice." };
  if (code >= 95) return { label: "Thunderstorm", emoji: "⛈️", kind: "storm", advice: "Stormy. Better to stay indoors for now." };
  return { label: "Mixed", emoji: "🌤️", kind: "cloud", advice: "Changeable weather. Keep a light jacket." };
}
