import { useEffect, useState } from "react";

//Maps WMO codes to simple weather description and emoji
const getWeatherInfo = (code: number) => {
  if (code === 0) return { label: "Clear sky", icon: "☀️" };
  if (code >= 1 && code <= 3) return { label: "Partly cloudy", icon: "⛅" };
  if (code >= 51 && code <= 67) return { label: "Rain", icon: "🌧️" };
  if (code >= 71 && code <= 77) return { label: "Snow", icon: "❄️" };
};

type Weather = {
  city: string;
  temp: string;
  wind: string;
  code: number;
};

export const ShowWeatherApp = () => {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCityWeather = async (cityName = "London") => {
    setIsLoading(true);

    try {
      // 1.Geocode City name to lat/long
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`,
      );

      const geoData = await geoRes.json();

      if (!geoData.results?.length) return;

      const { latitude, longitude, name, country } = geoData.results[0];

      // 2. Fetch current weather
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`,
      );

      const weatherData = await weatherRes.json();

      setWeather({
        city: `${name}, ${country}`,
        temp: weatherData.current_weather.temperature,
        wind: weatherData.current_weather.windspeed,
        code: weatherData.current_weather.weathercode,
      });
    } catch (error) {
      console.error("Failed to fetch weather", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCityWeather("Kolkata");
  }, []);

  if (isLoading) return <div>Loading weather...</div>;

  const info = weather ? getWeatherInfo(weather.code) : undefined;

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>{weather?.city}</h2>
      <h1>{weather?.temp}</h1>
      <p>Condition: {info?.label}</p>
      <p>Wind speed: {weather?.wind}km/h</p>
    </div>
  );
};
