import { useEffect, useState } from "react";

interface WeatherInfo {
  label: string;
  icon: string;
}

//Maps WMO codes to simple weather description and emoji
const getWeatherInfo = (code: number): WeatherInfo => {
  if (code === 0) return { label: "Clear sky", icon: "☀️" };
  if (code >= 1 && code <= 3) return { label: "Partly cloudy", icon: "⛅" };
  if (code >= 45 && code <= 48) return { label: "Fog", icon: "🌫️" };
  if (code >= 51 && code <= 67) return { label: "Rain", icon: "🌧️" };
  if (code >= 71 && code <= 77) return { label: "Snow", icon: "❄️" };
  if (code >= 80 && code <= 82) return { label: "Rain showers", icon: "🌦️" };
  if (code >= 95 && code <= 99) return { label: "Thunderstorm", icon: "⛈️" };

  return { label: "Unknown", icon: "❓" };
};

export interface Weather {
  city: string;
  temp: number;
  wind: number;
  code: number;
}

//Geocoding API response
export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  country_code?: string;
  timezone?: string;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
  generationtime_ms?: number;
}

//Weather forecast API response
export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  is_day: number;
  time: string;
}

export interface WeatherResponse {
  latitude: number;
  longitude: number;
  current_weather: CurrentWeather;
}

export const ShowWeatherApp = () => {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    const fetchCityWeather = async (cityName = "London") => {
      setIsLoading(true);
      setError(null);

      try {
        // 1.Geocode City name to lat/long
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`,
        );

        const geoData = (await geoRes.json()) as GeocodingResponse;

        if (!geoData.results?.length) {
          if (!isCancelled) {
            setError("City not found");
            setIsLoading(false);
          }
          return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // 2. Fetch current weather
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`,
        );

        const weatherData = (await weatherRes.json()) as WeatherResponse;

        if (!isCancelled) {
          setWeather({
            city: `${name}, ${country}`,
            temp: weatherData.current_weather.temperature,
            wind: weatherData.current_weather.windspeed,
            code: weatherData.current_weather.weathercode,
          });
        }
      } catch (error) {
        if (!isCancelled) {
          setError(
            error instanceof Error ? error.message : "Failed to fetch weather",
          );
          setIsLoading(false);
        }
      }
    };

    fetchCityWeather("Kolkata");

    return () => {
      isCancelled = true;
    };
  }, []);

  if (isLoading) return <div>Loading weather...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!weather) return <div>No weather data available.</div>;

  const info = getWeatherInfo(weather.code);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>{weather.city}</h2>
      <h1>
        {weather.temp}°C {info.icon}
      </h1>
      <p>Condition: {info.label}</p>
      <p>Wind speed: {weather.wind}km/h</p>
    </div>
  );
};
