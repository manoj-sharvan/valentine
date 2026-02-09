"use client";
import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import confetti from "canvas-confetti";
import { Share2, Camera, RotateCcw, Heart } from "lucide-react";
import { MessageGenerator } from "./viral/MessageGenerator";
import { CompatibilityMeter } from "./viral/CompatibilityMeter";
import { PhotoFrame } from "./viral/PhotoFrame";
import { ScratchCard } from "./viral/ScratchCard";
import { MemoryReel } from "./viral/MemoryReel";
import { Rose } from "./viral/Rose";
import { MemoryGrid } from "./viral/MemoryGrid";
import LoveJourney from "./viral/LoveJourney";
import {
  InstagramPhoto,
  getInstagramPhotos,
  instagramPhotos as fallbackPhotos,
} from "@/lib/instagram";

interface SurpriseProps {
  onReplay: () => void;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0, scale: 0.95 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

export function Surprise({ onReplay }: SurpriseProps) {
  const [photos, setPhotos] = useState<InstagramPhoto[]>(fallbackPhotos);
  const [isLoading, setIsLoading] = useState(true);

  const shuffledPhotos = useMemo(() => {
    return [...photos].sort(() => Math.random() - 0.5);
  }, [photos]);

  useEffect(() => {
    const fetchPhotos = async () => {
      setIsLoading(true);
      try {
        const data = await getInstagramPhotos();
        setPhotos(data);
      } catch (err) {
        console.error("Failed to fetch photos", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPhotos();

    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#ec185d", "#ffc0cb"],
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#ec185d", "#ffc0cb"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "My Valentine",
          text: "Will you be my Valentine? Check this out! 💖",
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share failed", err);
      }
    } else {
      alert("Link copied to clipboard! 📋");
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleScreenshotMode = () => {
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 },
      zIndex: 9999,
      colors: ["#ec185d", "#ffc0cb", "#ffffff"],
    });
  };

  return (
    <div className="relative z-10 min-h-screen pb-20 pt-8 md:pt-16">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-4 md:px-8 max-w-6xl space-y-8 md:space-y-16"
      >
        {/* HERO SECTION */}
        <motion.header
          variants={itemVariants}
          className="text-center flex flex-col items-center justify-center max-w-3xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.5 }}
            className="w-16 h-16 md:w-20 md:h-20 mb-3 md:mb-6 bg-white/50 rounded-full flex items-center justify-center shadow-md backdrop-blur-sm"
          >
            <Heart className="w-8 h-8 md:w-10 md:h-10 text-primary fill-primary animate-pulse" />
          </motion.div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-rose-500 font-heading mb-3 md:mb-6 leading-tight">
            She Said YES! 🌹
          </h1>

          <p className="text-sm md:text-xl text-muted-foreground font-medium max-w-xl mx-auto leading-relaxed px-2">
            The beginning of our forever. Explore the little surprises I made
            for you.
          </p>
        </motion.header>

        {/* JOURNEY SECTION - FEATURE GRID */}
        <div className="space-y-6">
          <motion.h2
            variants={itemVariants}
            className="text-lg md:text-2xl font-semibold text-center font-heading text-neutral-800"
          >
            Our Love Frequency
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {/* Card 1: AI Messages */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-xl p-4 md:p-5 flex flex-col shadow-sm border border-pink-100/50 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">💌</span>
                <h3 className="text-base font-semibold font-heading">
                  AI Love Notes
                </h3>
              </div>
              <div className="flex-grow">
                <MessageGenerator />
              </div>
            </motion.div>

            {/* Card 2: Growing Love (Rose) */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-xl p-4 md:p-5 flex flex-col shadow-sm border border-pink-100/50 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🌹</span>
                <h3 className="text-base font-semibold font-heading">
                  Growing Love
                </h3>
              </div>
              <div className="flex items-center justify-center">
                <Rose />
              </div>
            </motion.div>

            {/* Card 3: Memory Reel */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-xl p-4 md:p-5 flex flex-col shadow-sm border border-pink-100/50 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">📸</span>
                <h3 className="text-base font-semibold font-heading">
                  Our Memories
                </h3>
              </div>
              <div>
                <MemoryReel photos={photos} />
              </div>
            </motion.div>
          </div>
        </div>

        {/* 📸 LOVE JOURNEY TIMELINE SECTION */}
        <section className="w-full">
          <LoveJourney initialPhotos={photos} />
        </section>

        {/* 🌹 GROWING LOVE GRID SECTION */}
        <section className="max-w-6xl mx-auto px-4 py-10 md:py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-50/10 to-transparent pointer-events-none -z-10" />

          <motion.div
            variants={itemVariants}
            className="text-center mb-10 md:mb-16 space-y-3"
          >
            <h2 className="text-2xl md:text-4xl font-bold font-heading text-neutral-900 tracking-tight">
              Growing Love <span className="text-primary italic">Gallery</span>{" "}
              💖
            </h2>
            <div className="h-1 w-12 bg-primary/20 rounded-full mx-auto" />
            <p className="text-neutral-500 text-sm md:text-base max-w-lg mx-auto font-medium">
              A collection of our most cherished moments, frozen in time and
              growing in love every single day.
            </p>
          </motion.div>

          <div className="relative">
            {/* Decorative background glow */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-pink-100/50 rounded-full blur-3xl opacity-50 -z-10 animate-pulse" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-rose-100/50 rounded-full blur-3xl opacity-50 -z-10 animate-pulse delay-700" />

            <MemoryGrid photos={shuffledPhotos} isLoading={isLoading} />
          </div>
        </section>

        {/* INTERACTIVE GRID - 2 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {/* Card 4: Compatibility */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-xl p-4 md:p-6 shadow-sm border border-pink-100/50 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">⚡</span>
              <h3 className="text-base font-semibold font-heading">
                Compatibility
              </h3>
            </div>
            <CompatibilityMeter />
          </motion.div>

          {/* Card 5: Photo Frame */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-xl p-4 md:p-6 shadow-sm border border-pink-100/50 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">🖼️</span>
              <h3 className="text-base font-semibold font-heading">Frame Us</h3>
            </div>
            <PhotoFrame />
          </motion.div>
        </div>

        {/* SURPRISE SECTION - Centered Reveal */}
        <motion.div
          variants={itemVariants}
          className="max-w-2xl mx-auto w-full pt-4 pb-8"
        >
          <div className="bg-white rounded-xl p-6 md:p-8 text-center relative overflow-hidden group shadow-sm border border-pink-100/50 hover:shadow-md transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-b from-white/0 to-pink-50/20 pointer-events-none" />

            <h2 className="text-lg md:text-2xl font-semibold mb-1 md:mb-2 font-heading text-neutral-800">
              A Secret Surprise...
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground mb-6 md:mb-8 font-medium">
              Rub the card below to reveal my true feelings
            </p>

            <div className="flex justify-center relative z-10">
              <div className="w-full max-w-sm aspect-video bg-white rounded-xl shadow-inner overflow-hidden mx-auto">
                <ScratchCard />
              </div>
            </div>

            <div className="mt-8 text-xs text-muted-foreground uppercase tracking-widest">
              Made with ❤️ for you
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Action Bar */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, type: "spring" }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-auto"
      >
        <div className="glass-button px-6 py-3 rounded-full flex items-center gap-6 shadow-2xl border border-white/60 bg-white/90">
          <button
            onClick={onReplay}
            className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors group px-2"
          >
            <RotateCcw
              size={20}
              className="group-hover:-rotate-90 transition-transform duration-500"
            />
            <span className="text-[10px] font-bold uppercase tracking-wider mt-1">
              Replay
            </span>
          </button>

          <div className="w-px h-8 bg-neutral-200" />

          <button
            onClick={handleShare}
            className="bg-primary hover:bg-primary/90 text-white p-3 rounded-full shadow-lg shadow-primary/30 hover:scale-105 active:scale-95 transition-all"
            aria-label="Share"
          >
            <Share2 size={24} fill="currentColor" />
          </button>

          <div className="w-px h-8 bg-neutral-200" />

          <button
            onClick={handleScreenshotMode}
            className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors group px-2"
          >
            <Camera
              size={20}
              className="group-hover:scale-110 transition-transform"
            />
            <span className="text-[10px] font-bold uppercase tracking-wider mt-1">
              Capture
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
