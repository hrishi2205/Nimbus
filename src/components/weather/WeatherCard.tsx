import React, { useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { CurrentWeather } from "@/services/weatherService";
import { Cloud, Sun, CloudRain, Eye, Wind, Droplets } from "lucide-react";
import gsap from "gsap";

interface WeatherCardProps {
  weather: CurrentWeather;
  isLoading?: boolean;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weather, isLoading }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current && !isLoading) {
      gsap.fromTo(
        cardRef.current,
        {
          y: 50,
          opacity: 0,
          scale: 0.9,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
        }
      );
    }
  }, [weather, isLoading]);

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "clear":
        return <Sun className="w-16 h-16 text-yellow-400" />;
      case "clouds":
        return <Cloud className="w-16 h-16 text-gray-400" />;
      case "rain":
      case "drizzle":
      case "thunderstorm":
        return <CloudRain className="w-16 h-16 text-blue-400" />;
      default:
        return <Sun className="w-16 h-16 text-yellow-400" />;
    }
  };

  if (isLoading) {
    return (
      <Card className="rounded-2xl p-6 animate-pulse bg-white/20 dark:bg-black/20 backdrop-blur-xl border border-white/20 dark:border-white/10">
        <CardContent className="space-y-4">
          <div className="h-8 bg-white/20 dark:bg-white/10 rounded-lg" />
          <div className="h-16 bg-white/20 dark:bg-white/10 rounded-lg" />
          <div className="h-4 bg-white/20 dark:bg-white/10 rounded-lg" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      ref={cardRef}
      className="
        rounded-3xl p-8 hover:scale-105 transition-all duration-500
        bg-white/20 dark:bg-black/30 
        backdrop-blur-xl 
        border border-white/30 dark:border-white/10 
        shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)]
      "
    >
      <CardContent className="space-y-6 p-0">
        {/* City and Country */}
        <div className="text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-2">
            {weather.name}
          </h2>
          <p className="text-white/80 text-xl font-sans font-light">
            {weather.sys.country}
          </p>
        </div>

        {/* Main Weather Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {getWeatherIcon(weather.weather[0].main)}
            <div>
              <div className="text-6xl font-display font-bold text-white mb-1">
                {Math.round(weather.main.temp)}°
              </div>
              <div className="text-white/80 text-xl capitalize font-sans font-medium">
                {weather.weather[0].description}
              </div>
            </div>
          </div>
        </div>

        {/* Feels Like */}
        <div className="text-center">
          <p className="text-white/80">
            Feels like {Math.round(weather.main.feels_like)}°C
          </p>
        </div>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="text-center">
            <Eye className="w-6 h-6 text-white/80 mx-auto mb-2" />
            <p className="text-sm text-white/80">Visibility</p>
            <p className="text-white font-semibold">
              {Math.round(weather.visibility / 1000)}km
            </p>
          </div>

          <div className="text-center">
            <Wind className="w-6 h-6 text-white/80 mx-auto mb-2" />
            <p className="text-sm text-white/80">Wind</p>
            <p className="text-white font-semibold">
              {Math.round(weather.wind.speed)} m/s
            </p>
          </div>

          <div className="text-center">
            <Droplets className="w-6 h-6 text-white/80 mx-auto mb-2" />
            <p className="text-sm text-white/80">Humidity</p>
            <p className="text-white font-semibold">{weather.main.humidity}%</p>
          </div>
        </div>

        {/* Min/Max Temperature */}
        <div className="flex justify-between items-center pt-4 border-t border-white/20 dark:border-white/10">
          <div className="text-center">
            <p className="text-sm text-white/80">Min</p>
            <p className="text-white font-semibold text-lg">
              {Math.round(weather.main.temp_min)}°C
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-white/80">Max</p>
            <p className="text-white font-semibold text-lg">
              {Math.round(weather.main.temp_max)}°C
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WeatherCard;
