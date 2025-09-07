import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface WeatherBackgroundProps {
  condition: "sunny" | "rainy" | "cloudy" | "clear";
}

const WeatherBackground: React.FC<WeatherBackgroundProps> = ({ condition }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rainRef = useRef<HTMLDivElement>(null);
  const cloudsRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);

  const [timeOfDay, setTimeOfDay] = useState<
    "morning" | "afternoon" | "evening" | "night"
  >("morning");

  const rainTweens = useRef<gsap.core.Tween[]>([]);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 12) setTimeOfDay("morning");
    else if (hour >= 12 && hour < 18) setTimeOfDay("afternoon");
    else if (hour >= 18 && hour < 21) setTimeOfDay("evening");
    else setTimeOfDay("night");
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    // Cleanup previous animations
    gsap.killTweensOf([cloudsRef.current, sunRef.current]);
    rainTweens.current.forEach((t) => t.kill());
    rainTweens.current = [];
    if (rainRef.current) rainRef.current.innerHTML = "";
    if (cloudsRef.current) cloudsRef.current.innerHTML = "";

    // Start new animation
    if (condition === "rainy") createRainAnimation();
    else if (condition === "cloudy") createCloudAnimation();
    else if (condition === "sunny" || condition === "clear")
      createSunAnimation();
  }, [condition]);

  const createRainAnimation = () => {
    if (!rainRef.current) return;

    for (let i = 0; i < 120; i++) {
      const drop = document.createElement("div");
      drop.className = "absolute w-px h-12 rounded-full";
      drop.style.background = "linear-gradient(to bottom, #3B82F6, #60A5FA)";
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.top = `-${Math.random() * 300}px`;
      rainRef.current.appendChild(drop);

      const tween = gsap.to(drop, {
        y: window.innerHeight + 200,
        duration: 0.7 + Math.random() * 1.2,
        repeat: -1,
        delay: Math.random() * 2,
        ease: "linear",
        onRepeat: () => {
          drop.style.left = `${Math.random() * 100}%`;
        },
      });

      rainTweens.current.push(tween);
    }
  };

  const createCloudAnimation = () => {
    if (!cloudsRef.current) return;

    for (let i = 0; i < 6; i++) {
      const cloud = document.createElement("div");
      cloud.className = "absolute";
      cloud.style.top = `${10 + Math.random() * 50}%`;
      cloud.style.left = `${Math.random() * 90}%`;

      for (let j = 0; j < 3; j++) {
        const circle = document.createElement("div");
        circle.style.position = "absolute";
        circle.style.background = "rgba(255,255,255,0.6)";
        circle.style.borderRadius = "50%";
        circle.style.width = `${40 + Math.random() * 50}px`;
        circle.style.height = `${40 + Math.random() * 50}px`;
        circle.style.top = `${Math.random() * 20}px`;
        circle.style.left = `${j * 25}px`;
        cloud.appendChild(circle);
      }

      cloudsRef.current.appendChild(cloud);

      gsap.to(cloud, {
        x: window.innerWidth,
        duration: 60 + Math.random() * 30,
        repeat: -1,
        ease: "linear",
      });
    }
  };

  const createSunAnimation = () => {
    if (!sunRef.current) return;

    gsap.fromTo(
      sunRef.current,
      { scale: 0.95 },
      {
        scale: 1.05,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      }
    );

    gsap.to(sunRef.current, {
      rotation: 360,
      duration: 60,
      repeat: -1,
      ease: "linear",
    });
  };

  const getGradientClass = () => {
    switch (condition) {
      case "sunny":
        return "bg-gradient-to-br from-yellow-200 via-orange-300 to-pink-400";
      case "rainy":
        return "bg-gradient-to-br from-blue-400 via-blue-600 to-blue-800";
      case "cloudy":
        return "bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600";
      case "clear":
        return "bg-gradient-to-br from-sky-300 via-sky-400 to-sky-500";
      default:
        return "bg-gradient-to-br from-sky-300 via-sky-400 to-sky-500";
    }
  };

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 -z-10 transition-all duration-2000 ${getGradientClass()}`}
    >
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Rain */}
      <div ref={rainRef} className="absolute inset-0 overflow-hidden" />

      {/* Clouds */}
      <div ref={cloudsRef} className="absolute inset-0 overflow-hidden" />

      {/* Sun / Moon */}
      {(condition === "sunny" || condition === "clear") && (
        <div className="absolute top-20 right-20">
          {timeOfDay === "night" || timeOfDay === "evening" ? (
            <div
              className="relative w-28 h-28 rounded-full bg-gray-300"
              style={{
                boxShadow:
                  "0 0 80px rgba(200,200,255,0.5), 0 0 160px rgba(200,200,255,0.3)",
              }}
            />
          ) : (
            <div className="relative flex items-center justify-center">
              <div
                ref={sunRef}
                className="w-32 h-32 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, #FFD93D 20%, #FF9F1C 70%, #FF6F00 100%)",
                  boxShadow:
                    "0 0 120px rgba(255,200,0,0.8), 0 0 220px rgba(255,150,0,0.5), 0 0 300px rgba(255,100,0,0.3)",
                }}
              />
              <div className="absolute inset-0 animate-spin-slow">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-24 bg-yellow-300/40 rounded-full origin-bottom"
                    style={{
                      left: "50%",
                      bottom: "50%",
                      transform: `translateX(-50%) rotate(${i * 30}deg)`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default WeatherBackground;
