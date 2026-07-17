import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      className="flex h-9 items-center gap-2 rounded-full border border-black/10 bg-black/5 px-1.5 text-black/70 transition dark:border-white/10 dark:bg-white/5 dark:text-white/80"
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full transition ${
          theme === "light" ? "bg-brand-red text-white" : "text-black/40 dark:text-white/40"
        }`}
      >
        <Sun size={13} />
      </span>
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full transition ${
          theme === "dark" ? "bg-brand-red text-white" : "text-black/40 dark:text-white/40"
        }`}
      >
        <Moon size={13} />
      </span>
    </button>
  );
}
