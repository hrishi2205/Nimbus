import React, { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HourlyForecast as HourlyForecastType } from "@/services/weatherService";
import { Cloud, Sun, CloudRain } from "lucide-react";
import gsap from "gsap";

interface HourlyForecastProps {
  forecast: HourlyForecastType[];
}

const HourlyForecast: React.FC<HourlyForecastProps> = ({ forecast }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const cards = containerRef.current.querySelectorAll(".forecast-card");

      gsap.fromTo(
        cards,
        {
          y: 30,
          opacity: 0,
          scale: 0.95,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
        }
      );
    }
  }, [forecast]);

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "clear":
        return <Sun className="w-8 h-8 text-yellow-400" />;
      case "clouds":
        return <Cloud className="w-8 h-8 text-gray-400" />;
      case "rain":
      case "drizzle":
      case "thunderstorm":
        return <CloudRain className="w-8 h-8 text-blue-400" />;
      default:
        return <Sun className="w-8 h-8 text-yellow-400" />;
    }
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
      hour: "numeric",
      hour12: true,
    });
  };

  // Get next 8 hours of forecast
  const hourlyData = forecast.slice(0, 8);

  return (
    <Card
      className="
        rounded-2xl 
        bg-white/20 dark:bg-black/30 
        backdrop-blur-xl 
        border border-white/30 dark:border-white/10
        shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)]
      "
    >
      <CardHeader>
        <CardTitle className="text-white text-xl">Hourly Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <div
          ref={containerRef}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4"
        >
          {hourlyData.map((hour) => (
            <div
              key={hour.dt}
              className="
                forecast-card flex flex-col items-center space-y-2 p-3 rounded-xl
                bg-white/10 dark:bg-black/40 
                backdrop-blur-md 
                border border-white/20 dark:border-white/10
                hover:bg-white/20 dark:hover:bg-black/50
                transition-all duration-300
              "
            >
              <p className="text-white/80 text-sm font-medium">
                {formatTime(hour.dt)}
              </p>

              <div className="flex justify-center">
                {getWeatherIcon(hour.weather[0].main)}
              </div>

              <p className="text-white font-bold text-lg">
                {Math.round(hour.main.temp)}°
              </p>

              <p className="text-white/70 text-xs text-center">
                {hour.weather[0].description}
              </p>

              <div className="text-center">
                <p className="text-white/60 text-xs">
                  {hour.main.humidity}% humidity
                </p>
                <p className="text-white/60 text-xs">
                  {Math.round(hour.wind.speed)} m/s
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default HourlyForecast;
