import React, { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, ChevronDown } from "lucide-react";
import { getFilteredCities } from "@/data/cities";
import gsap from "gsap";

interface CitySearchProps {
  onCitySelect: (city: string) => void;
  onLocationRequest: () => void;
  isLoading?: boolean;
}

const CitySearch: React.FC<CitySearchProps> = ({
  onCitySelect,
  onLocationRequest,
  isLoading,
}) => {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchRef.current) {
      gsap.fromTo(
        searchRef.current,
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "back.out(1.7)" }
      );
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      if (searchRef.current) {
        const button = searchRef.current.querySelector('button[type="submit"]');
        if (button) {
          gsap.to(button, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: "power2.out",
          });
        }
      }
      onCitySelect(city.trim());
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCity(value);

    const filtered = getFilteredCities(value);
    setSuggestions(filtered);
    setShowSuggestions(filtered.length > 0 && value.length >= 2);

    if (filtered.length > 0 && value.length >= 2 && suggestionsRef.current) {
      gsap.fromTo(
        suggestionsRef.current,
        { opacity: 0, y: -10, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "back.out(1.7)" }
      );
    }
  };

  const handleSuggestionClick = (selectedCity: string) => {
    setCity(selectedCity);
    setSuggestions([]);
    setShowSuggestions(false);
    onCitySelect(selectedCity);
  };

  const handleClickOutside = (e: MouseEvent) => {
    if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
      setShowSuggestions(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLocationClick = () => {
    if (searchRef.current) {
      const button = searchRef.current.querySelector('button[type="button"]');
      if (button) {
        gsap.to(button, {
          rotate: 360,
          duration: 0.5,
          ease: "back.out(1.7)",
        });
      }
    }
    onLocationRequest();
  };

  return (
    <div
      ref={searchRef}
      className="
        relative rounded-2xl p-6
        bg-white/20 dark:bg-black/30
        backdrop-blur-xl
        border border-white/30 dark:border-white/10
        shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)]
        z-50
      "
    >
      <form onSubmit={handleSubmit} className="flex space-x-4">
        <div className="flex-1 relative">
          <Input
            type="text"
            placeholder="Search for a city..."
            value={city}
            onChange={handleInputChange}
            className="
              bg-white/10 dark:bg-black/30 
              border border-white/20 dark:border-white/10
              text-white placeholder:text-white/70
              focus:bg-white/20 dark:focus:bg-black/40
              focus:border-white/40 dark:focus:border-white/20
              transition-all duration-300
              font-sans text-lg h-12 pr-10 rounded-xl
            "
            disabled={isLoading}
          />
          <ChevronDown
            className={`
              absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/60
              transition-transform duration-300
              ${showSuggestions ? "rotate-180" : ""}
            `}
          />

          {/* Suggestions Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div
              ref={suggestionsRef}
              className="
                absolute top-full left-0 right-0 mt-2 rounded-xl overflow-hidden
                bg-white/20 dark:bg-black/40
                backdrop-blur-xl
                border border-white/20 dark:border-white/10
                shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)]
                z-[9999]
              "
            >
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="
                    w-full px-4 py-3 text-left text-white
                    hover:bg-white/30 dark:hover:bg-black/50
                    transition-all duration-200
                    font-sans border-b border-white/10 last:border-b-0
                  "
                >
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-white/60" />
                    <span>{suggestion}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <Button
          type="submit"
          disabled={isLoading || !city.trim()}
          className="
            h-12 px-6 font-mono font-semibold text-white
            rounded-xl
            bg-white/20 dark:bg-black/30
            backdrop-blur-md
            border border-white/30 dark:border-white/10
            hover:bg-white/30 dark:hover:bg-black/50
            transition-all duration-300
            shadow-md
          "
        >
          <Search className="w-5 h-5" />
        </Button>

        <Button
          type="button"
          onClick={handleLocationClick}
          disabled={isLoading}
          className="
            h-12 px-6 font-mono font-semibold text-white
            rounded-xl
            bg-white/20 dark:bg-black/30
            backdrop-blur-md
            border border-white/30 dark:border-white/10
            hover:bg-white/30 dark:hover:bg-black/50
            transition-all duration-300
            shadow-md
          "
        >
          <MapPin className="w-5 h-5" />
        </Button>
      </form>
    </div>
  );
};

export default CitySearch;
