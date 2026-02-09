"use client";
import { motion } from "framer-motion";

export function Rose() {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 3, ease: "easeInOut" as const },
    },
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <motion.svg
        width="200"
        height="300"
        viewBox="0 0 100 150"
        initial="hidden"
        animate="visible"
        className="stroke-2 overflow-visible"
      >
        {/* Stem */}
        <motion.path
          d="M50 140 Q 40 90 50 50"
          variants={pathVariants}
          className="stroke-emerald-600 fill-none"
        />

        {/* Leaves */}
        <motion.path
          d="M50 110 Q 70 100 65 85 Q 55 95 50 100"
          variants={pathVariants}
          transition={{ delay: 0.5 }}
          className="stroke-emerald-500 fill-emerald-100"
        />
        <motion.path
          d="M50 80 Q 30 70 35 55 Q 45 65 50 70"
          variants={pathVariants}
          transition={{ delay: 0.8 }}
          className="stroke-emerald-500 fill-emerald-100"
        />

        {/* Petals - Layered for depth */}
        <motion.path
          d="M50 50 C 30 40 20 60 40 70 C 60 60 70 50 50 50"
          variants={pathVariants}
          transition={{ delay: 1.5 }}
          className="stroke-rose-600 fill-rose-100"
        />
        <motion.path
          d="M50 50 C 30 30 70 30 50 50"
          variants={pathVariants}
          transition={{ delay: 2.0 }}
          className="stroke-rose-500 fill-rose-200"
        />
        <motion.path
          d="M50 50 Q 60 40 50 30 Q 40 40 50 50"
          variants={pathVariants}
          transition={{ delay: 2.5 }}
          className="stroke-rose-400 fill-rose-300"
        />
      </motion.svg>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4 }}
        className="mt-4 text-rose-500 font-display italic text-lg"
      >
        Simulating 8.75 years of love...
      </motion.p>
    </div>
  );
}
