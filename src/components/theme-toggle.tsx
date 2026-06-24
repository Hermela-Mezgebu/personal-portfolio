"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/lib/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative p-2 rounded-full bg-card border border-white/5 hover:border-teal-500/30 transition-all duration-300 group"
      aria-label="Toggle theme"
    >
      <Sun className="w-4 h-4 text-muted hidden dark:block group-hover:text-teal group-hover:rotate-90 transition-all duration-300" />
      <Moon className="w-4 h-4 text-muted block dark:hidden group-hover:text-teal group-hover:-rotate-12 transition-all duration-300" />
    </button>
  );
}
