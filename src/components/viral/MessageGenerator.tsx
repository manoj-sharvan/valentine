"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MESSAGES = [
  "You make my heart smile every single day! 💖",
  "Every love story is beautiful, but ours is my favorite. 📖",
  "I love you more than pizza. And that's saying a lot! 🍕",
  "You are my favorite notification. 📱",
  "I fell in love with you because of the million things you never knew you were doing. ✨",
  "In a sea of people, my eyes will always search for you. 👀",
  "You are the best thing that's ever been mine. 🎵",
  "You're the missing puzzle piece I didn't know I needed. 🧩",
];

export function MessageGenerator() {
  const [msg, setMsg] = useState("");

  const generate = () => {
    // Avoid same message twice
    let random;
    do {
      random = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
    } while (random === msg && MESSAGES.length > 1);
    setMsg(random);
  };

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="min-h-[80px] flex items-center justify-center w-full">
        <AnimatePresence mode="wait">
          {msg ? (
            <motion.p
              key={msg}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 1.05 }}
              className="text-base md:text-lg font-medium text-gray-700 italic leading-snug px-2"
            >
              "{msg}"
            </motion.p>
          ) : (
            <p className="text-xs md:text-sm text-gray-400 font-light italic">
              Tap below for a secret thought...
            </p>
          )}
        </AnimatePresence>
      </div>

      <button
        onClick={generate}
        className="mt-4 btn-primary w-full py-2.5 text-sm"
      >
        Generate Note
      </button>
    </div>
  );
}
