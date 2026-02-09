"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";

export function CompatibilityMeter() {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    if (!name1 || !name2) return;

    // Simulate complex "AI" calculation
    let base = 85;
    const combined = (name1 + name2)
      .toLowerCase()
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const bonus = combined % 16; // 85 + max 15 = 100
    const final = Math.min(100, base + bonus);

    setResult(final);

    if (final > 90) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#e22553", "#ffc0cb"],
      });
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      <div className="flex flex-col gap-4 w-full mb-6">
        <input
          placeholder="First Name"
          value={name1}
          onChange={(e) => setName1(e.target.value)}
          className="bg-white/50 border border-white/40 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-rose-200 placeholder-gray-400 text-gray-700 shadow-inner"
        />

        <div className="flex justify-center -my-2 z-10">
          <div className="bg-white rounded-full p-2 shadow-sm text-rose-400">
            <Heart size={20} fill="currentColor" />
          </div>
        </div>

        <input
          placeholder="Second Name"
          value={name2}
          onChange={(e) => setName2(e.target.value)}
          className="bg-white/50 border border-white/40 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-rose-200 placeholder-gray-400 text-gray-700 shadow-inner"
        />
      </div>

      <button
        onClick={calculate}
        disabled={!name1 || !name2}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Calculate Percentage
      </button>

      <AnimatePresence>
        {result !== null && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-8 text-center"
          >
            <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-rose-500 to-purple-600 font-display">
              {result}%
            </div>
            <p className="text-rose-500 font-medium mt-2">
              {result > 95 ? "A Perfect Match! 🔥" : "Made for each other! 😍"}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
