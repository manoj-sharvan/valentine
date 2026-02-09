"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import { AskCard } from "@/components/AskCard";
import { Countdown } from "@/components/Countdown";
import { Surprise } from "@/components/Surprise";
import { Volume2, VolumeX } from "lucide-react";

type Step = "ask" | "countdown" | "surprise";

export default function Home() {
  const [step, setStep] = useState<Step>("ask");
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio] = useState(() => {
    if (typeof Audio !== "undefined") {
      const a = new Audio("/music/romantic.mp3");
      a.volume = 0.35;
      return a;
    }
    return null;
  });

  const toggleMusic = () => {
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch((e) => console.log("Audio play failed", e));
      audio.loop = true;
    }
    setIsPlaying(!isPlaying);
  };

  const handleYes = () => {
    setStep("countdown");
    // Auto-start music on interaction if not playing?
    // Browsers block autoplay, but after "Yes" click we can play.
    if (audio && !isPlaying) {
      audio.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleCountdownComplete = () => {
    setStep("surprise");
  };

  const handleReplay = () => {
    setStep("ask");
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      setIsPlaying(false);
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden font-sans text-gray-900">
      <ParticleBackground />

      {/* Music Toggle - Fixed top right */}
      <button
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-50 bg-white/50 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-white/80 transition-all text-pink-600"
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      <AnimatePresence mode="wait">
        {step === "ask" && (
          <motion.div
            key="ask"
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-0"
          >
            <AskCard onSuccess={handleYes} />
          </motion.div>
        )}

        {step === "countdown" && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="absolute inset-0"
          >
            <Countdown onComplete={handleCountdownComplete} />
          </motion.div>
        )}

        {step === "surprise" && (
          <motion.div
            key="surprise"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 overflow-y-auto"
          >
            <Surprise onReplay={handleReplay} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
