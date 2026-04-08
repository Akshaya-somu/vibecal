import ThemeToggle from "./ThemeToggle";
import { motion } from "framer-motion";

export default function Header({ theme, setTheme }) {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 backdrop-blur-xl bg-white/40 dark:bg-slate-900/40 border-b border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.1)]"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LEFT */}
        <div className="flex items-center gap-3 group">
          {/* Logo */}
          <div className="relative w-11 h-11 overflow-hidden rounded-lg bg-slate-100/95 dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700/80 shadow-sm transition-all duration-300 group-hover:scale-105">
            <div className="absolute inset-x-0 top-0 h-3 bg-gradient-to-r from-slate-400/85 via-slate-400/85 to-slate-500/85 dark:from-slate-400/90 dark:via-slate-300/90 dark:to-slate-400/90" />
            <div className="absolute left-1.5 right-1.5 top-4 bottom-1.5 grid grid-cols-3 gap-[2px]">
              {Array.from({ length: 9 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`rounded-[3px] ${
                    idx === 4
                      ? "bg-slate-400/90 dark:bg-slate-300/80"
                      : "bg-slate-300/85 dark:bg-slate-200/60"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              VibeCal
            </h1>
            <p className="text-xs text-slate-900 dark:text-slate-400 hidden sm:block">
              Plan Your Time with a Vibe ✨
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>
      </div>
    </motion.header>
  );
}
