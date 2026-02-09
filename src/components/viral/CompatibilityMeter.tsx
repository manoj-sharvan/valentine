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
      <div className="flex flex-col gap-3 w-full mb-4">
        <input
          placeholder="Her Name"
          value={name1}
          onChange={(e) => setName1(e.target.value)}
          className="bg-zinc-50/50 border border-pink-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-200 placeholder-gray-400 text-sm text-gray-700 transition-all font-medium"
        />

        <div className="flex justify-center -my-2 z-10">
          <div className="bg-white rounded-full p-2 shadow-sm text-rose-400 border border-pink-50">
            <Heart size={16} fill="currentColor" />
          </div>
        </div>

        <input
          placeholder="His Name"
          value={name2}
          onChange={(e) => setName2(e.target.value)}
          className="bg-zinc-50/50 border border-pink-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-200 placeholder-gray-400 text-sm text-gray-700 transition-all font-medium"
        />
      </div>

      <button
        onClick={calculate}
        disabled={!name1 || !name2}
        className="btn-primary w-full py-2.5 text-xs uppercase tracking-[0.1em] font-bold"
      >
        Check Love Compatibility
      </button>

      <AnimatePresence>
        {result !== null && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="mt-6 text-center"
          >
            <div className="text-5xl font-black text-gradient font-heading tracking-tighter">
              {result}%
            </div>
            <p className="text-rose-500 font-bold text-xs uppercase tracking-widest mt-1">
              {result > 95 ? "A Perfect Match! 🔥" : "Made for each other! 😍"}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
