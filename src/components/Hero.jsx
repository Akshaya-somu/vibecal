import { motion } from "framer-motion";

export default function Hero({ month, vibeText }) {
  const imageSrc = `/images/${month.toLowerCase()}.jpg`;

  return (
    <div className="relative h-40 md:h-60 overflow-hidden rounded-b-3xl">
      <img
        key={imageSrc}
        src={imageSrc}
        alt={`${month} vibes`}
        className="absolute inset-0 w-full h-full object-cover"
        onError={(e) => {
          console.error(`Failed to load: ${imageSrc}`);
          e.target.src = "https://picsum.photos/id/1015/2000/800";
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/55 to-black/75" />

      <div className="absolute inset-0 flex items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tighter pb-1 pt-0 bg-gradient-to-r from-purple-200 via-pink-200 to-blue-200 bg-clip-text text-transparent drop-shadow-2xl">
            {vibeText}
          </h1>
          <p className="mt-2 text-sm md:text-lg text-white/90">
            Feel every day differently
          </p>
        </motion.div>
      </div>
    </div>
  );
}
