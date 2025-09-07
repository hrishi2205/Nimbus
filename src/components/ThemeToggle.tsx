import React from "react";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      onClick={toggleTheme}
      variant="ghost"
      size="icon"
      className={`
        fixed top-4 right-4 z-50 w-12 h-12 rounded-full
        backdrop-blur-md border
        transition-all duration-300
        ${
          theme === "light"
            ? "bg-white/10 border-white/20 hover:bg-white/20"
            : "bg-black/30 border-black/40 hover:bg-black/50"
        }
      `}
    >
      {theme === "light" ? (
        <Moon className="h-5 w-5 text-white" />
      ) : (
        <Sun className="h-5 w-5 text-yellow-300" />
      )}
    </Button>
  );
};

export default ThemeToggle;
