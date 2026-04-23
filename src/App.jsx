import { useState, useEffect, useRef } from "react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isToday,
  isSunday,
} from "date-fns";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CalendarGrid from "./components/CalendarGrid";
import NotesPanel from "./components/NotesPanel";
import { useLocalStorage } from "./hooks/useLocalStorage";

function App() {
  const CUSTOM_FLIP_SOUND_SRC =
    "/sounds/freesound_community-folding-paper-34965.mp3";
  const CUSTOM_FLIP_SOUND_START = 0.12;
  const CUSTOM_FLIP_SOUND_DURATION = 0.56;

  const [currentDate, setCurrentDate] = useState(new Date());
  const [navDirection, setNavDirection] = useState(1);
  const [isFlipping, setIsFlipping] = useState(false);
  const [selectedStart, setSelectedStart] = useState(null);
  const [selectedEnd, setSelectedEnd] = useState(null);
  const [notes, setNotes] = useLocalStorage("vibecal-notes", {});
  const [theme, setTheme] = useLocalStorage("vibecal-theme", "light");
  const [flipSoundEnabled, setFlipSoundEnabled] = useLocalStorage(
    "vibecal-flip-sound-enabled",
    false,
  );
  const shouldReduceMotion = useReducedMotion();
  const audioContextRef = useRef(null);
  const flipAudioRef = useRef(null);
  const flipSoundStopTimerRef = useRef(null);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    const audio = new Audio(CUSTOM_FLIP_SOUND_SRC);
    audio.preload = "auto";
    audio.volume = 1;
    audio.load();
    flipAudioRef.current = audio;

    return () => {
      if (flipSoundStopTimerRef.current) {
        window.clearTimeout(flipSoundStopTimerRef.current);
      }
      if (flipAudioRef.current) {
        flipAudioRef.current.pause();
        flipAudioRef.current = null;
      }
    };
  }, []);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const handleDateClick = (date) => {
    if (!selectedStart || (selectedStart && selectedEnd)) {
      setSelectedStart(date);
      setSelectedEnd(null);
    } else {
      if (date < selectedStart) {
        setSelectedEnd(selectedStart);
        setSelectedStart(date);
      } else {
        setSelectedEnd(date);
      }
    }
  };

  const isInRange = (date) => {
    if (!selectedStart || !selectedEnd) return false;
    return date >= selectedStart && date <= selectedEnd;
  };

  const isStartDate = (date) =>
    selectedStart && date.getTime() === selectedStart.getTime();

  const isEndDate = (date) =>
    selectedEnd && date.getTime() === selectedEnd.getTime();

  const resetSelection = () => {
    setSelectedStart(null);
    setSelectedEnd(null);
  };

  const playFlipSound = () => {
    if (!flipSoundEnabled) return;

    try {
      if (flipAudioRef.current) {
        if (flipSoundStopTimerRef.current) {
          window.clearTimeout(flipSoundStopTimerRef.current);
        }

        const startPlayback = () => {
          if (!flipAudioRef.current) return;

          flipAudioRef.current.pause();

          try {
            flipAudioRef.current.currentTime = CUSTOM_FLIP_SOUND_START;
          } catch {
            // If seeking is still not ready, let it play from the start.
          }

          const playback = flipAudioRef.current.play();
          if (playback && typeof playback.catch === "function") {
            playback.catch(() => {
              // Fallback to synth if browser blocks or file is missing.
            });
          }

          flipSoundStopTimerRef.current = window.setTimeout(
            () => {
              if (flipAudioRef.current) {
                flipAudioRef.current.pause();
              }
            },
            Math.round(CUSTOM_FLIP_SOUND_DURATION * 1000),
          );
        };

        if (flipAudioRef.current.readyState < 1) {
          flipAudioRef.current.addEventListener(
            "loadedmetadata",
            startPlayback,
            {
              once: true,
            },
          );
        } else {
          startPlayback();
        }

        return;
      }

      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContextClass();
      }

      const ctx = audioContextRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const duration = 0.36;
      const frameCount = Math.floor(ctx.sampleRate * duration);

      const noiseBuffer = ctx.createBuffer(1, frameCount, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < frameCount; i += 1) {
        // Lightly correlated noise feels closer to paper rustle than white noise.
        const prev = i > 0 ? data[i - 1] : 0;
        const white = Math.random() * 2 - 1;
        data[i] = prev * 0.7 + white * 0.3;
      }

      const air = ctx.createBufferSource();
      air.buffer = noiseBuffer;

      const highPass = ctx.createBiquadFilter();
      highPass.type = "highpass";
      highPass.frequency.setValueAtTime(1200, now);
      highPass.frequency.exponentialRampToValueAtTime(520, now + duration);

      const lowPass = ctx.createBiquadFilter();
      lowPass.type = "lowpass";
      lowPass.frequency.setValueAtTime(3800, now);
      lowPass.frequency.exponentialRampToValueAtTime(1400, now + duration);
      lowPass.Q.value = 0.65;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.042, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.018, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      air.connect(highPass);
      highPass.connect(lowPass);
      lowPass.connect(gain);
      gain.connect(ctx.destination);

      air.start(now);
      air.stop(now + duration);
    } catch {
      // Audio is optional; fail silently in unsupported or blocked environments.
    }
  };

  const navigateMonth = (direction) => {
    if (isFlipping) return;

    setNavDirection(direction);
    setIsFlipping(true);
    playFlipSound();
    setCurrentDate((prev) =>
      direction > 0 ? addMonths(prev, 1) : subMonths(prev, 1),
    );
  };

  const flipVariants = {
    enter: (direction) => ({
      opacity: 0.95,
      x: direction > 0 ? 20 : -20,
      z: -110,
      rotateY: direction > 0 ? -104 : 104,
      boxShadow: "0 8px 18px rgba(15, 23, 42, 0.15)",
      zIndex: 1,
    }),
    center: {
      opacity: 1,
      x: 0,
      z: 0,
      rotateY: 0,
      boxShadow: "0 20px 52px rgba(15, 23, 42, 0.24)",
      transition: {
        x: { duration: 0.66, ease: [0.12, 0.72, 0.2, 1] },
        z: { duration: 0.66, ease: [0.12, 0.72, 0.2, 1] },
        rotateY: { duration: 0.7, ease: [0.12, 0.72, 0.2, 1] },
        opacity: { duration: 0.32, ease: [0.1, 0.8, 0.2, 1] },
        boxShadow: { duration: 0.66, ease: [0.12, 0.72, 0.2, 1] },
      },
    },
    exit: (direction) => ({
      opacity: 0.95,
      x: direction > 0 ? -20 : 20,
      z: -110,
      rotateY: direction > 0 ? 104 : -104,
      boxShadow: "0 8px 18px rgba(15, 23, 42, 0.13)",
      zIndex: 2,
      transition: {
        x: { duration: 0.66, ease: [0.12, 0.72, 0.2, 1] },
        z: { duration: 0.66, ease: [0.12, 0.72, 0.2, 1] },
        rotateY: { duration: 0.7, ease: [0.12, 0.72, 0.2, 1] },
        opacity: { duration: 0.34, ease: [0.1, 0.8, 0.2, 1] },
        boxShadow: { duration: 0.66, ease: [0.12, 0.72, 0.2, 1] },
      },
    }),
  };

  const reducedMotionVariants = {
    enter: (direction) => ({ opacity: 0, x: direction > 0 ? 16 : -16 }),
    center: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
    exit: (direction) => ({
      opacity: 0,
      x: direction > 0 ? -16 : 16,
      transition: { duration: 0.26, ease: "easeIn" },
    }),
  };

  const vibeText = `${format(currentDate, "MMMM")} Vibes`;
  const monthImageSrc = `/images/${format(currentDate, "MMMM").toLowerCase()}.jpg`;
  const appBackgroundClass =
    theme === "dark"
      ? "bg-gradient-to-br from-[#080c16] via-[#0f172a] to-[#111827]"
      : "bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100";
  const networkNodes = [
    { left: "9%", top: "18%", size: 8, duration: 7.2, delay: 0.3 },
    { left: "21%", top: "31%", size: 6, duration: 8.6, delay: 0.8 },
    { left: "35%", top: "16%", size: 7, duration: 7.8, delay: 0.1 },
    { left: "49%", top: "28%", size: 9, duration: 8.2, delay: 0.6 },
    { left: "66%", top: "20%", size: 7, duration: 7.4, delay: 0.4 },
    { left: "82%", top: "34%", size: 8, duration: 8.1, delay: 0.7 },
    { left: "14%", top: "67%", size: 7, duration: 9.0, delay: 1.2 },
    { left: "33%", top: "76%", size: 8, duration: 8.5, delay: 0.9 },
    { left: "56%", top: "70%", size: 7, duration: 7.7, delay: 1.4 },
    { left: "77%", top: "78%", size: 9, duration: 8.8, delay: 1.0 },
  ];

  return (
    <div
      className={`relative min-h-screen overflow-hidden transition-all duration-700 ${appBackgroundClass}`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          aria-hidden="true"
          className={`absolute -top-40 left-1/3 h-[32rem] w-[32rem] rounded-full blur-3xl ${
            theme === "dark" ? "bg-sky-500/12" : "bg-cyan-300/28"
          }`}
          animate={{ x: [0, 28, 0], y: [0, 22, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className={`absolute bottom-[-10rem] right-[-6rem] h-[30rem] w-[30rem] rounded-full blur-3xl ${
            theme === "dark" ? "bg-fuchsia-500/10" : "bg-violet-300/24"
          }`}
          animate={{ x: [0, -24, 0], y: [0, -18, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          animate={{
            opacity: theme === "dark" ? [0.22, 0.42, 0.22] : [0.42, 0.72, 0.42],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg
            className="h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <g
              stroke={
                theme === "dark"
                  ? "rgba(148,163,184,0.38)"
                  : "rgba(79,70,229,0.5)"
              }
              strokeWidth={theme === "dark" ? "0.12" : "0.16"}
              fill="none"
            >
              <line x1="9" y1="18" x2="21" y2="31" />
              <line x1="21" y1="31" x2="35" y2="16" />
              <line x1="35" y1="16" x2="49" y2="28" />
              <line x1="49" y1="28" x2="66" y2="20" />
              <line x1="66" y1="20" x2="82" y2="34" />
              <line x1="14" y1="67" x2="33" y2="76" />
              <line x1="33" y1="76" x2="56" y2="70" />
              <line x1="56" y1="70" x2="77" y2="78" />
              <line x1="21" y1="31" x2="14" y2="67" />
              <line x1="49" y1="28" x2="56" y2="70" />
              <line x1="82" y1="34" x2="77" y2="78" />
            </g>
          </svg>
        </motion.div>

        {networkNodes.map((node, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            className={`absolute rounded-full ${
              theme === "dark"
                ? "bg-sky-200/70 shadow-[0_0_14px_rgba(255,255,255,0.35)]"
                : "bg-indigo-500/85 shadow-[0_0_18px_rgba(99,102,241,0.55)]"
            }`}
            style={{
              left: node.left,
              top: node.top,
              width: node.size,
              height: node.size,
            }}
            animate={{
              y: [0, -10, 0],
              x: [0, 6, 0],
              opacity: [0.45, 1, 0.45],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: node.duration,
              delay: node.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        <Header theme={theme} setTheme={setTheme} />

        <Hero
          month={format(currentDate, "MMMM").toLowerCase()}
          vibeText={vibeText}
        />

        {/* 🔥 Animation wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Calendar */}
            <div className="lg:col-span-8">
              <div className="mb-3 flex items-center justify-between">
                <button
                  onClick={resetSelection}
                  className="flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-slate-900 hover:shadow-md active:scale-95 dark:border-slate-600/60 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white"
                >
                  <span className="text-base leading-none">↺</span>
                  <span>Clear Selection</span>
                </button>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFlipSoundEnabled((prev) => !prev)}
                    aria-pressed={flipSoundEnabled}
                    className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold shadow-sm backdrop-blur-md transition-all duration-300 active:scale-95 ${
                      flipSoundEnabled
                        ? "border-slate-400/70 bg-slate-500/18 text-slate-800 shadow-[0_0_0_1px_rgba(71,85,105,0.22),0_8px_20px_-10px_rgba(71,85,105,0.45)] hover:bg-slate-500/24 dark:border-slate-300/60 dark:bg-slate-400/18 dark:text-slate-100"
                        : "border-white/60 bg-white/70 text-slate-700 hover:bg-white hover:text-slate-900 dark:border-slate-600/60 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white"
                    }`}
                    title={
                      flipSoundEnabled
                        ? "Flip sound enabled"
                        : "Flip sound muted"
                    }
                  >
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-full transition-colors ${
                        flipSoundEnabled
                          ? "bg-slate-500/25 text-slate-800 dark:bg-slate-300/20 dark:text-slate-100"
                          : "bg-slate-500/15 text-slate-700 dark:bg-slate-200/15 dark:text-slate-100"
                      }`}
                    >
                      {flipSoundEnabled ? (
                        <Volume2 size={13} />
                      ) : (
                        <VolumeX size={13} />
                      )}
                    </span>
                    <span>{flipSoundEnabled ? "Sound On" : "Sound Off"}</span>
                  </button>

                  <button
                    onClick={() => navigateMonth(-1)}
                    disabled={isFlipping}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/70 bg-white/70 text-2xl text-slate-700 shadow-sm transition-all active:scale-95 hover:bg-white hover:text-slate-900 dark:border-slate-600/60 dark:bg-slate-800/85 dark:text-slate-100 dark:hover:bg-slate-700 dark:hover:text-white"
                  >
                    ←
                  </button>

                  <button
                    onClick={() => navigateMonth(1)}
                    disabled={isFlipping}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/70 bg-white/70 text-2xl text-slate-700 shadow-sm transition-all active:scale-95 hover:bg-white hover:text-slate-900 dark:border-slate-600/60 dark:bg-slate-800/85 dark:text-slate-100 dark:hover:bg-slate-700 dark:hover:text-white"
                  >
                    →
                  </button>
                </div>
              </div>

              <div className="flip-book-stage" data-flipping={isFlipping}>
                <AnimatePresence
                  initial={false}
                  custom={navDirection}
                  mode="sync"
                  onExitComplete={() => setIsFlipping(false)}
                >
                  <motion.div
                    key={currentDate.toISOString()}
                    className="flip-book-page"
                    data-theme={theme}
                    custom={navDirection}
                    style={{
                      pointerEvents: isFlipping ? "none" : "auto",
                      transformOrigin:
                        navDirection > 0 ? "left center" : "right center",
                    }}
                    variants={
                      shouldReduceMotion ? reducedMotionVariants : flipVariants
                    }
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    <CalendarGrid
                      monthImageSrc={monthImageSrc}
                      days={days}
                      selectedStart={selectedStart}
                      selectedEnd={selectedEnd}
                      isInRange={isInRange}
                      isStartDate={isStartDate}
                      isEndDate={isEndDate}
                      isToday={isToday}
                      isSunday={isSunday}
                      onDateClick={handleDateClick}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Notes Panel */}
            <div className="lg:col-span-4">
              <NotesPanel
                monthImageSrc={monthImageSrc}
                selectedStart={selectedStart}
                selectedEnd={selectedEnd}
                notes={notes}
                setNotes={setNotes}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default App;
