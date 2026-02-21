import { useQuery } from "@tanstack/react-query";

interface WeatherData {
  temperature: number;
  weatherCode: number;
  windSpeed: number;
  humidity: number;
  description: string;
  icon: string;
}

const weatherCodeToDescription: Record<number, { desc: string; icon: string }> = {
  0: { desc: "Clear sky", icon: "☀️" },
  1: { desc: "Mainly clear", icon: "🌤️" },
  2: { desc: "Partly cloudy", icon: "⛅" },
  3: { desc: "Overcast", icon: "☁️" },
  45: { desc: "Foggy", icon: "🌫️" },
  48: { desc: "Icy fog", icon: "🌫️" },
  51: { desc: "Light drizzle", icon: "🌦️" },
  53: { desc: "Drizzle", icon: "🌦️" },
  55: { desc: "Heavy drizzle", icon: "🌧️" },
  61: { desc: "Light rain", icon: "🌧️" },
  63: { desc: "Rain", icon: "🌧️" },
  65: { desc: "Heavy rain", icon: "🌧️" },
  71: { desc: "Light snow", icon: "🌨️" },
  73: { desc: "Snow", icon: "❄️" },
  75: { desc: "Heavy snow", icon: "❄️" },
  80: { desc: "Rain showers", icon: "🌦️" },
  81: { desc: "Heavy showers", icon: "🌧️" },
  82: { desc: "Violent showers", icon: "⛈️" },
  95: { desc: "Thunderstorm", icon: "⛈️" },
  96: { desc: "Thunderstorm with hail", icon: "⛈️" },
  99: { desc: "Severe thunderstorm", icon: "⛈️" },
};

async function fetchWeather(lat: number, lon: number): Promise<WeatherData> {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`
  );
  if (!res.ok) throw new Error("Weather fetch failed");
  const data = await res.json();
  const code = data.current.weather_code;
  const info = weatherCodeToDescription[code] || { desc: "Unknown", icon: "🌡️" };
  return {
    temperature: Math.round(data.current.temperature_2m),
    weatherCode: code,
    windSpeed: data.current.wind_speed_10m,
    humidity: data.current.relative_humidity_2m,
    description: info.desc,
    icon: info.icon,
  };
}

export function useWeather(lat: number, lon: number) {
  return useQuery({
    queryKey: ["weather", lat, lon],
    queryFn: () => fetchWeather(lat, lon),
    staleTime: 10 * 60 * 1000,
    retry: 2,
  });
}
