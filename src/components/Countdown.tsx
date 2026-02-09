"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CountdownProps {
  onComplete: () => void;
}

export function Countdown({ onComplete }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<number>(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // 0.5s pause on 0 for drama
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center z-20 relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={timeLeft}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.5, ease: "backOut" }}
          className="relative"
        >
          {timeLeft > 0 ? (
            <div className="relative">
              {/* Pulsing heart behind number */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] leading-none text-rose-200/50 pointer-events-none"
              >
                ♥
              </motion.div>
              <span className="text-8xl md:text-9xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-rose-500 to-purple-600 drop-shadow-sm">
                {timeLeft}
              </span>
            </div>
          ) : (
            <motion.div
              animate={{ scale: [1, 5] }}
              transition={{ duration: 0.5 }}
              className="text-8xl md:text-9xl"
            >
              ❤️
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-sm md:text-lg text-gray-500 mt-4 md:mt-8 font-medium tracking-[0.3em] uppercase"
      >
        Hold your breath...
      </motion.p>
    </div>
  );
}
