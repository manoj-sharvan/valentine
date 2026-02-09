"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { validateTextField } from "@/utils/validation";

export function CompatibilityMeter() {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [error1, setError1] = useState<string | null>(null);
  const [error2, setError2] = useState<string | null>(null);
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const v1 = validateTextField(name1);
    const v2 = validateTextField(name2);

    setError1(v1.isValid ? null : v1.message || "Invalid input");
    setError2(v2.isValid ? null : v2.message || "Invalid input");

    if (!v1.isValid || !v2.isValid) return;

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
        <div className="relative">
          <input
            placeholder="Her Name"
            value={name1}
            onChange={(e) => {
              setName1(e.target.value);
              if (error1) setError1(null);
            }}
            className={cn(
              "w-full bg-zinc-50/50 border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 placeholder-gray-400 text-sm text-gray-700 transition-all font-medium",
              error1
                ? "border-red-300 focus:ring-red-100 placeholder-red-300"
                : "border-pink-100 focus:ring-rose-200",
            )}
          />
          <AnimatePresence>
            {error1 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute right-3 top-3.5 text-red-500 flex items-center gap-1.5"
                title={error1}
              >
                <AlertCircle size={14} />
                <span className="text-[10px] font-bold uppercase tracking-tighter">
                  {error1}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex justify-center -my-2 z-10">
          <div className="bg-white rounded-full p-2 shadow-sm text-rose-400 border border-pink-50">
            <Heart size={16} fill="currentColor" />
          </div>
        </div>

        <div className="relative">
          <input
            placeholder="His Name"
            value={name2}
            onChange={(e) => {
              setName2(e.target.value);
              if (error2) setError2(null);
            }}
            className={cn(
              "w-full bg-zinc-50/50 border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 placeholder-gray-400 text-sm text-gray-700 transition-all font-medium",
              error2
                ? "border-red-300 focus:ring-red-100 placeholder-red-300"
                : "border-pink-100 focus:ring-rose-200",
            )}
          />
          <AnimatePresence>
            {error2 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute right-3 top-3.5 text-red-500 flex items-center gap-1.5"
                title={error2}
              >
                <AlertCircle size={14} />
                <span className="text-[10px] font-bold uppercase tracking-tighter">
                  {error2}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <button
        onClick={calculate}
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
