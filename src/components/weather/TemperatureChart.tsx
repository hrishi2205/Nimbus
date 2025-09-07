import React, { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { HourlyForecast } from "@/services/weatherService";
import gsap from "gsap";

interface TemperatureChartProps {
  forecast: HourlyForecast[];
}

const TemperatureChart: React.FC<TemperatureChartProps> = ({ forecast }) => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chartRef.current) {
      gsap.fromTo(
        chartRef.current,
        {
          y: 30,
          opacity: 0,
          scale: 0.95,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          delay: 0.3,
        }
      );
    }
  }, [forecast]);

  // Prepare data for the chart - next 24 hours
  const chartData = forecast.slice(0, 8).map((item) => ({
    time: new Date(item.dt * 1000).toLocaleTimeString("en-US", {
      hour: "numeric",
      hour12: true,
    }),
    temperature: Math.round(item.main.temp),
    feelsLike: Math.round(item.main.feels_like),
    humidity: item.main.humidity,
    wind: Math.round(item.wind.speed),
  }));

  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: Array<{ value: number; dataKey: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg p-3 border bg-white/20 dark:bg-black/30 border-white/30 dark:border-white/10 backdrop-blur-md">
          <p className="text-white font-semibold">{label}</p>
          <p className="text-blue-300">Temperature: {payload[0].value}°C</p>
          <p className="text-green-300">Feels like: {payload[1].value}°C</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card
      ref={chartRef}
      className="
        rounded-2xl 
        bg-white/20 dark:bg-black/30 
        backdrop-blur-xl 
        border border-white/30 dark:border-white/10 
        shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)]
      "
    >
      <CardHeader>
        <CardTitle className="text-white text-xl">Temperature Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.15)"
              />
              <XAxis
                dataKey="time"
                stroke="rgba(255,255,255,0.8)"
                fontSize={12}
              />
              <YAxis
                stroke="rgba(255,255,255,0.8)"
                fontSize={12}
                domain={["dataMin - 5", "dataMax + 5"]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke="#60A5FA"
                strokeWidth={3}
                dot={{ fill: "#60A5FA", strokeWidth: 2, r: 4 }}
                activeDot={{
                  r: 6,
                  stroke: "#60A5FA",
                  strokeWidth: 2,
                  fill: "#1E40AF",
                }}
                animationDuration={1500}
              />
              <Line
                type="monotone"
                dataKey="feelsLike"
                stroke="#34D399"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: "#34D399", strokeWidth: 2, r: 3 }}
                animationDuration={1500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex justify-center space-x-6 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-0.5 bg-blue-400"></div>
            <span className="text-white/80 text-sm">Temperature</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-0.5 bg-green-400 border-dashed border-t"></div>
            <span className="text-white/80 text-sm">Feels Like</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TemperatureChart;
