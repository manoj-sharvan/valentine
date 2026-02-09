"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useSpring,
  useTransform,
  useMotionValue,
  PanInfo,
} from "framer-motion";
import { Sparkles, Heart, MoreHorizontal, Send, Bookmark } from "lucide-react";

/* ------------------ FEED CONTAINER ------------------ */

export function GrowingLoveCard() {
  // Simulating a feed environment even if we only have one card for now
  return (
    <div className="w-full h-[540px] sm:h-[650px] md:h-[700px] perspective-1000 relative flex justify-center items-center">
      <StoryCard />
    </div>
  );
}

/* ------------------ STORY CARD ------------------ */

function StoryCard() {
  const [years, setYears] = useState("0.00");
  const [isLiked, setIsLiked] = useState(false);
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const lastTapRef = useRef<number>(0);

  // Physics-based tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  // Spring config for smooth interaction
  const springConfig = { damping: 25, stiffness: 200 };
  const scale = useSpring(1, springConfig);

  useEffect(() => {
    const start = new Date("2017-04-24");
    const interval = setInterval(() => {
      const now = new Date();
      const diff = now.getTime() - start.getTime();
      setYears((diff / (1000 * 60 * 60 * 24 * 365.25)).toFixed(8)); // High precision for 'alive' feel
    }, 50); // Fast update for micro-movement
    return () => clearInterval(interval);
  }, []);

  // --- GESTURE HANDLERS ---

  const handleTap = () => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;

    if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
      // Double Tap
      setIsLiked(true);
      setShowHeartBurst(true);
      setTimeout(() => setShowHeartBurst(false), 1000);
    } else {
      // Single Tap
      // Single Tap
      // setBloom((prev) => !prev); // specific interaction removed for video
    }
    lastTapRef.current = now;
  };

  const handlePointerDown = () => {
    // setIsHolding(true);
    scale.set(0.96);
  };

  const handlePointerUp = () => {
    // setIsHolding(false);
    scale.set(1);
  };

  const handlePan = (event: PointerEvent, info: PanInfo) => {
    x.set(info.offset.x);
    y.set(info.offset.y);
  };

  const handlePanEnd = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        scale,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full max-w-sm h-full bg-white rounded-[2rem] sm:rounded-[2.5rem] shadow-xl border border-rose-100 overflow-hidden select-none touch-none"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPan={handlePan}
      onPanEnd={handlePanEnd}
      onTap={handleTap}
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50/50 to-white pointer-events-none" />

      {/* --- HEADER (Story/Post Style) --- */}
      <div className="absolute top-0 inset-x-0 z-20 p-4 sm:p-6 flex flex-col gap-3 pointer-events-none">
        {/* Story Progress Bars */}
        <div className="flex gap-1.5 h-1">
          <div className="flex-1 bg-black/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 10, ease: "linear" }}
              className="h-full bg-rose-500"
            />
          </div>
          <div className="flex-1 bg-black/5 rounded-full" />
          <div className="flex-1 bg-black/5 rounded-full" />
        </div>

        {/* User Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-rose-400 to-orange-400 p-[2px]">
              <div className="w-full h-full bg-white rounded-full p-[2px]">
                <img
                  src="/images/2026.jpeg" // Fallback expected
                  alt="Avatar"
                  className="w-full h-full rounded-full object-cover bg-rose-100"
                />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white leading-none">
                manoj_love_divya
              </span>
              <span className="text-[10px] text-zinc-500 font-medium">
                Tiruvannamalai
              </span>
            </div>
          </div>
          <MoreHorizontal size={20} className="text-zinc-600" />
        </div>
      </div>

      {/* --- CONTENT CENTER --- */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center pt-8 pb-36 sm:pt-12 sm:pb-32">
        {/* Floating Heart Burst Overlay */}
        <AnimatePresence>
          {showHeartBurst && (
            <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
              <motion.div
                initial={{ scale: 0.5, opacity: 0, rotate: -15 }}
                animate={{ scale: 1.5, opacity: 1, rotate: 0 }}
                exit={{ scale: 2, opacity: 0, y: -100 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Heart
                  size={120}
                  className="fill-rose-500 text-rose-600 drop-shadow-2xl"
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* The Love Reel Video */}
        <div className="relative z-10 flex justify-center items-center">
          <video
            src="/music/Ghibli_Love_Reel_Generation.mp4"
            autoPlay
            loop
            muted
            playsInline
            onLoadedMetadata={(e) => {
              e.currentTarget.currentTime = 0.01;
            }}
            className="w-[200px] sm:w-[280px] md:w-[320px] h-auto object-contain drop-shadow-2xl mix-blend-multiply"
          />
        </div>
      </div>

      {/* --- BOTTOM INTERACTION & NARRATIVE --- */}
      <div className="absolute bottom-0 inset-x-0 bg-white/80 backdrop-blur-xl border-t border-rose-50 p-4 sm:p-6 z-20 rounded-t-[2rem] sm:rounded-t-[2.5rem] shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.05)]">
        {/* Action Bar */}
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="flex items-center gap-4">
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={(e) => {
                e.stopPropagation();
                setIsLiked(!isLiked);
              }}
              className="focus:outline-none"
            >
              <Heart
                size={24} // Standard touch target size
                className={
                  isLiked
                    ? "fill-rose-500 text-rose-500"
                    : "text-zinc-800 hover:text-rose-500 transition-colors"
                }
              />
            </motion.button>
            <motion.button whileTap={{ scale: 0.9 }}>
              <div className="relative">
                <Sparkles size={22} className="text-zinc-800" />
              </div>
            </motion.button>
            <motion.button whileTap={{ scale: 0.9 }}>
              <Send size={22} className="text-zinc-800 -rotate-12" />
            </motion.button>
          </div>
          <motion.button whileTap={{ scale: 0.9 }}>
            <Bookmark size={22} className="text-zinc-800" />
          </motion.button>
        </div>

        {/* Caption Area */}
        <div className="space-y-1 sm:space-y-2">
          {/* Like Count */}
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-bold text-zinc-900"
          >
            {isLiked ? "1,285 likes" : "1,284 likes"}
          </motion.div>

          {/* Narrative Text */}
          <div className="text-xs sm:text-sm text-zinc-700 leading-snug">
            <span className="font-bold mr-2 text-zinc-900">
              {" "}
              manoj_love_divya
            </span>
            Growing stronger for{" "}
            <span className="font-variant-numeric tabular-nums font-medium text-rose-600">
              {years}
            </span>{" "}
            years. Every heartbeat adds a new petal to our story. 🌹✨
          </div>

          <div className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider pt-1">
            April 24, 2017 • Forever Ago
          </div>
        </div>
      </div>
    </motion.div>
  );
}
