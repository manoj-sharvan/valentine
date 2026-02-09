"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/cn";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";

interface AskCardProps {
  onSuccess: () => void;
}

const NO_PHRASES = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again!",
  "Last chance!",
  "Surely not?",
  "You might regret this!",
  "Give it a try!",
  "Have a heart!",
  "Don't be so cold!",
];

export function AskCard({ onSuccess }: AskCardProps) {
  const [noCount, setNoCount] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleNoHover = () => {
    // Playful escape: move the button randomly within a small range
    // but keep it generally below the YES button or just shift it.
    const x = Math.random() * 100 - 50;
    const y = Math.random() * 60 - 30;
    setPosition({ x, y });
    setNoCount(noCount + 1);
    setYesScale((prev) => Math.min(prev + 0.1, 1.5)); // Caps growth
  };

  const handleYesClick = () => {
    confetti({
      particleCount: 150,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#ec185d", "#ffc0cb", "#ffffff"],
    });
    onSuccess();
  };

  const getNoText = () => {
    return NO_PHRASES[Math.min(noCount, NO_PHRASES.length - 1)];
  };

  return (
    <div className="flex flex-col items-center justify-center h-[100dvh] p-4 z-10 relative overflow-hidden">
      <AnimatePresence>
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white rounded-xl p-6 md:p-8 max-w-[340px] w-full max-h-[90vh] relative flex flex-col items-center justify-between text-center overflow-hidden shadow-md border border-white"
        >
          {/* Decorative background blur */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-pink-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-rose-200/40 rounded-full blur-3xl pointer-events-none" />

          {/* Top: Small floating heart icon */}
          <motion.div
            animate={{
              y: [0, -8, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mb-4"
          >
            <div className="w-14 h-14 bg-pink-50 rounded-xl flex items-center justify-center shadow-sm">
              <Heart className="w-7 h-7 text-pink-500 fill-pink-500" />
            </div>
          </motion.div>

          <div className="flex-1 flex flex-col justify-center">
            {/* Headline (2 lines max) */}
            <h1 className="text-2xl md:text-3xl font-bold mb-2 md:mb-3 font-heading text-neutral-800 leading-tight">
              Will you be my <span className="text-gradient">Valentine?</span>
            </h1>

            {/* Short friendly subtitle */}
            <p className="text-sm md:text-base text-muted-foreground font-medium leading-relaxed mb-6 md:mb-8 px-2">
              I promise no bugs, just features and lots of chocolates. 🍫
            </p>
          </div>

          <div className="w-full flex flex-col gap-4 mt-auto">
            {/* BIG YES button: full width, glow animation */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ scale: yesScale }}
              onClick={handleYesClick}
              className="relative group w-full cursor-pointer"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-rose-500 rounded-full blur opacity-40 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 animate-pulse" />
              <div className="relative bg-pink-600 text-white font-bold py-4 rounded-full shadow-md text-lg tracking-wide flex items-center justify-center gap-2 cursor-pointer">
                YES 💖
              </div>
            </motion.button>

            {/* Playful NO button: smaller, below YES */}
            <div className="relative h-12 flex items-center justify-center">
              <motion.button
                animate={position}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                onMouseEnter={handleNoHover}
                onClick={handleNoHover}
                className="text-neutral-500 font-medium py-2 px-6 rounded-full hover:bg-neutral-100 transition-colors text-sm cursor-pointer"
              >
                {getNoText()}
              </motion.button>
            </div>
          </div>

          {/* Minimal spacing at bottom */}
          <div className="mt-6">
            <p className="text-[10px] text-muted-foreground/40 font-bold tracking-[0.2em] uppercase">
              Handcrafted for You
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
