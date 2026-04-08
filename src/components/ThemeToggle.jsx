import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ theme, setTheme }) {
  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`relative h-9 w-16 rounded-full p-1 transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${
        isDark
          ? "bg-slate-800/90 shadow-[inset_0_1px_6px_rgba(0,0,0,0.55)]"
          : "bg-white/85 shadow-[inset_0_1px_4px_rgba(148,163,184,0.35)]"
      }`}
    >
      <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2">
        <Moon
          className={`h-3.5 w-3.5 transition-colors duration-300 ${
            isDark ? "text-slate-300" : "text-slate-500"
          }`}
        />
      </span>

      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2">
        <Sun
          className={`h-3.5 w-3.5 transition-colors duration-300 ${
            isDark ? "text-amber-300" : "text-amber-500"
          }`}
        />
      </span>

      <span
        className={`pointer-events-none absolute top-1 h-7 w-7 rounded-full transition-all duration-300 ease-out ${
          isDark
            ? "left-1 bg-slate-200 shadow-[0_4px_10px_rgba(15,23,42,0.45)]"
            : "left-8 bg-white shadow-[0_4px_10px_rgba(148,163,184,0.35)]"
        }`}
      />
    </button>
  );
}
