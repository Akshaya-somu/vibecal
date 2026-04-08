import { motion } from "framer-motion";

export default function DateCell({
  date,
  isSelected,
  isStart,
  isEnd,
  isInRange,
  isToday,
  isSunday,
  onClick,
}) {
  const dayNumber = date.getDate();
  const floatDelay = (dayNumber % 7) * 0.08;
  const floatDuration = 3.2 + (dayNumber % 3) * 0.3;

  return (
    <motion.div
      whileHover={{ scale: 1.08, y: -4 }}
      whileTap={{ scale: 0.94 }}
      animate={
        isSelected
          ? { scale: 1.04, y: 0 }
          : { scale: [1, 1.018, 1], y: [0, -4, 0] }
      }
      transition={
        isSelected
          ? { type: "spring", stiffness: 300, damping: 25 }
          : {
              scale: {
                duration: floatDuration + 0.25,
                repeat: Infinity,
                ease: "easeInOut",
                delay: floatDelay,
              },
              y: {
                duration: floatDuration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: floatDelay,
              },
            }
      }
      onClick={onClick}
      className={`
        date-cell 
        relative h-16 flex items-center justify-center 
        rounded-3xl text-lg font-medium cursor-pointer overflow-hidden
        transition-all duration-300
        will-change-transform

        ${
          isSelected
            ? "selected-range"
            : isInRange
              ? "in-range"
              : "bg-white/55 dark:bg-slate-800/45 text-slate-900 dark:text-white backdrop-blur-md hover:bg-white/70 dark:hover:bg-slate-700/60 border border-white/20 dark:border-white/10 hover:border-white/35 dark:hover:border-white/20"
        }

        ${isToday ? "today" : ""}
        ${isSunday && !isSelected ? "sunday" : ""}
      `}
    >
      {dayNumber}

      {/* Improved START TAG - positioned better */}
      {isStart && (
        <div className="absolute top-1 right-1 z-20 inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/40 bg-white px-1.5 py-[2px] text-[5.5px] font-bold leading-none text-purple-600 shadow-md dark:border-slate-800/60 dark:bg-slate-900 dark:text-purple-400">
          START
        </div>
      )}

      {/* Improved END TAG */}
      {isEnd && (
        <div className="absolute top-1 right-1 z-20 inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/50 bg-white px-1.5 py-[2px] text-[7px] font-bold leading-none text-pink-600 shadow-md dark:border-slate-800/60 dark:bg-slate-900 dark:text-pink-400">
          END
        </div>
      )}
    </motion.div>
  );
}
