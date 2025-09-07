import React, { useState, useEffect, useRef, useCallback } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import {
  weatherService,
  CurrentWeather,
  ForecastResponse,
} from "@/services/weatherService";
import WeatherBackground from "@/components/weather/WeatherBackground";
import WeatherCard from "@/components/weather/WeatherCard";
import CitySearch from "@/components/weather/CitySearch";
import HourlyForecast from "@/components/weather/HourlyForecast";
import TemperatureChart from "@/components/weather/TemperatureChart";
import gsap from "gsap";

const Index = () => {
  const { theme } = useTheme();
  const [currentWeather, setCurrentWeather] = useState<CurrentWeather | null>(
    null
  );
  const [forecast, setForecast] = useState<ForecastResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [weatherCondition, setWeatherCondition] = useState<
    "sunny" | "rainy" | "cloudy" | "clear"
  >("clear");
  const containerRef = useRef<HTMLDivElement>(null);

  const fetchWeatherData = useCallback(async (city: string) => {
    setIsLoading(true);

    try {
      if (containerRef.current) {
        gsap.to(containerRef.current, {
          scale: 0.95,
          duration: 0.3,
          ease: "power2.out",
        });
      }

      const [weatherData, forecastData] = await Promise.all([
        weatherService.getCurrentWeather(city),
        weatherService.getForecast(city),
      ]);

      setCurrentWeather(weatherData);
      setForecast(forecastData);
      setWeatherCondition(
        weatherService.getWeatherCondition(weatherData.weather[0].main)
      );

      if (containerRef.current) {
        gsap.to(containerRef.current, {
          scale: 1,
          duration: 0.5,
          ease: "back.out(1.7)",
        });
      }
    } catch (error) {
      console.error("Error fetching weather:", error);

      if (containerRef.current) {
        gsap.to(containerRef.current, {
          scale: 1,
          keyframes: {
            "0%": { x: 0 },
            "25%": { x: -10 },
            "50%": { x: 10 },
            "75%": { x: -10 },
            "100%": { x: 0 },
          },
          duration: 0.5,
          ease: "power2.out",
        });
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
      );
    }

    fetchWeatherData("New Delhi");
  }, [fetchWeatherData]);

  const handleLocationRequest = () => {
    if (!navigator.geolocation) {
      console.error("Geolocation is not supported by your browser.");
      return;
    }

    setIsLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const weatherData = await weatherService.getWeatherByCoords(
            latitude,
            longitude
          );
          const forecastData = await weatherService.getForecast(
            weatherData.name
          );

          setCurrentWeather(weatherData);
          setForecast(forecastData);
          setWeatherCondition(
            weatherService.getWeatherCondition(weatherData.weather[0].main)
          );
        } catch (error) {
          console.error("Failed to fetch weather for your location:", error);
        } finally {
          setIsLoading(false);
        }
      },
      () => {
        setIsLoading(false);
        console.error(
          "Unable to access your location. Please enter a city manually."
        );
      }
    );
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Weather Background */}
      <WeatherBackground condition={weatherCondition} />

      {/* Main Content */}
      <div ref={containerRef} className="relative z-10 flex-1 p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-6xl md:text-8xl font-display font-bold text-white mb-6 tracking-tight leading-tight flex items-center justify-center gap-4">
              Nimbus
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-sans font-light max-w-2xl mx-auto leading-relaxed">
              Your personalized sky, anytime, anywhere.
            </p>
          </div>

          {/* City Search */}
          <div className="max-w-2xl mx-auto">
            <CitySearch
              onCitySelect={fetchWeatherData}
              onLocationRequest={handleLocationRequest}
              isLoading={isLoading}
            />
          </div>

          {/* Weather Cards & Charts */}
          {currentWeather && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <WeatherCard weather={currentWeather} isLoading={isLoading} />
              </div>
              <div className="lg:col-span-2">
                {forecast && <TemperatureChart forecast={forecast.list} />}
              </div>
            </div>
          )}

          {/* Hourly Forecast */}
          {forecast && (
            <div className="w-full">
              <HourlyForecast forecast={forecast.list} />
            </div>
          )}
        </div>
      </div>

      {/* Glassmorphism Footer */}
      <footer
        className={`mt-8 py-4 text-center w-full backdrop-blur-md bg-white/20 dark:bg-gray-900/40 rounded-t-2xl border-t border-white/20 dark:border-gray-700/40 transition-colors`}
      >
        Developed by{" "}
        <span className="font-semibold text-amber-500">Hrishi</span>
      </footer>
    </div>
  );
};

export default Index;
