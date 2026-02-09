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
  const [bloom, setBloom] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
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
      setBloom((prev) => !prev);
    }
    lastTapRef.current = now;
  };

  const handlePointerDown = () => {
    setIsHolding(true);
    scale.set(0.96);
  };

  const handlePointerUp = () => {
    setIsHolding(false);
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
              <span className="text-xs font-bold text-zinc-900 leading-none">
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

        {/* The Rose */}
        <RoseBloom bloom={bloom} isHolding={isHolding} />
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

/* 🌸 ROSE COMPONENT - Physics & Botanical Reality */
function RoseBloom({
  bloom,
  isHolding,
}: {
  bloom: boolean;
  isHolding: boolean;
}) {
  // Realistic petal animation
  const petalVariants = {
    closed: { scale: 0.9, rotate: 0, opacity: 0.9, y: 0 },
    bloom: (custom: number) => ({
      scale: 1,
      rotate: custom * 1.5, // Subtle organic rotation
      opacity: 1,
      y: -2,
      transition: {
        duration: 1.8,
        delay: custom * 0.08,
        ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number], // Spring-like ease
      },
    }),
  };

  return (
    <motion.div
      className="relative z-10"
      animate={{
        scale: isHolding ? 0.95 : 1,
        filter: isHolding ? "blur(2px)" : "blur(0px)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <motion.svg
        viewBox="0 0 200 350"
        className="w-[200px] sm:w-[280px] md:w-[320px] h-auto drop-shadow-2xl overflow-visible"
        preserveAspectRatio="xMidYMid meet"
        animate={{
          y: bloom ? [0, -8, 0] : 0,
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <defs>
          <linearGradient id="stemGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#064e3b" />
            <stop offset="30%" stopColor="#15803d" />
            <stop offset="60%" stopColor="#166534" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>

          <linearGradient id="leafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>

          {/* Deep Crimson (Outer Petals) */}
          <radialGradient id="gradOuter" cx="50%" cy="20%" r="90%">
            <stop offset="10%" stopColor="#be123c" />
            <stop offset="90%" stopColor="#4c0519" />
          </radialGradient>

          {/* Rich Rose Red (Middle Petals) */}
          <radialGradient id="gradMiddle" cx="50%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#9f1239" />
          </radialGradient>

          {/* Soft Pink Center (Inner Petals) */}
          <radialGradient id="gradInner" cx="50%" cy="40%" r="60%">
            <stop offset="10%" stopColor="#fecdd3" />
            <stop offset="95%" stopColor="#e11d48" />
          </radialGradient>

          {/* Texture & Depth Filter */}
          <filter id="petalShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
            <feOffset dx="0" dy="2" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.3" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* --- STEM & LEAVES (Base Layer) --- */}
        <motion.g
          initial={{ opacity: 0, pathLength: 0 }}
          animate={{ opacity: 1, pathLength: 1 }}
          transition={{ duration: 1.5 }}
        >
          {/* Main Stem - slightly curved, organic */}
          <path
            d="M 100 350 C 108 300, 92 200, 100 145"
            fill="none"
            stroke="url(#stemGradient)"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Thorny Bits */}
          <path d="M 102 280 L 108 276 L 102 272 Z" fill="#3f0f0f" />
          <path d="M 97 210 L 91 206 L 97 202 Z" fill="#3f0f0f" />

          {/* Left Leaf - Realistic serrated shape illusion via multiple curves */}
          <motion.path
            d="M 100 240 Q 90 238, 70 230 C 50 220, 40 200, 35 220 C 30 235, 50 250, 98 245"
            fill="url(#leafGradient)"
            stroke="#14532d"
            strokeWidth="0.5"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 }}
            style={{ originX: 1, originY: 0.5 }}
          />

          {/* Right Leaf */}
          <motion.path
            d="M 100 280 Q 110 278, 140 265 C 160 255, 170 235, 160 255 C 150 275, 130 290, 102 285"
            fill="url(#leafGradient)"
            stroke="#14532d"
            strokeWidth="0.5"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7 }}
            style={{ originX: 0, originY: 0.5 }}
          />
        </motion.g>

        {/* --- BLOOM GROUP (Centered at 100, 110) --- */}
        <g transform="translate(100, 110)">
          {/* Update Sepals (little green leaves under bloom) */}
          <g>
            <path
              d="M -5 35 C -10 50, -20 55, -25 65 L 0 40 Z"
              fill="#15803d"
            />
            <path d="M 5 35 C 10 50, 20 55, 25 65 L 0 40 Z" fill="#15803d" />
            <path d="M 0 35 L 0 50" stroke="#14532d" strokeWidth="4" />
          </g>

          {/* 
              PETAL LAYERS: 
              Back -> Outer -> Middle -> Inner -> Center 
          */}
          <motion.g animate={bloom ? "bloom" : "closed"}>
            {/* LAYER 1: Deep Back Petals (Foundation) */}
            <motion.path
              custom={-1}
              variants={petalVariants}
              // Top-left back
              d="M -45 -15 C -55 -45, -25 -75, 0 -65 C 25 -75, 55 -45, 45 -15 C 35 5, -35 5, -45 -15"
              fill="url(#gradOuter)"
              filter="url(#petalShadow)"
            />

            {/* LAYER 2: Wide Outer Petals (Drooping/Wide) */}
            <motion.path
              custom={1}
              variants={petalVariants}
              // Bottom Wide
              d="M -40 25 C -55 35, -20 65, 0 60 C 20 65, 55 35, 40 25 C 30 10, -30 10, -40 25"
              fill="url(#gradOuter)"
              filter="url(#petalShadow)"
            />
            <motion.path
              custom={-2}
              variants={petalVariants}
              // Side Left
              d="M -25 10 C -65 20, -75 -20, -45 -45 C -35 -35, -15 0, -25 10"
              fill="url(#gradOuter)"
              filter="url(#petalShadow)"
            />
            <motion.path
              custom={2}
              variants={petalVariants}
              // Side Right
              d="M 25 10 C 65 20, 75 -20, 45 -45 C 35 -35, 15 0, 25 10"
              fill="url(#gradOuter)"
              filter="url(#petalShadow)"
            />

            {/* LAYER 3: Middle Petals (Rich color, forming the cup) */}
            <motion.path
              custom={-3}
              variants={petalVariants}
              // Left Mid
              d="M -15 25 C -45 15, -40 -30, -10 -45 C 0 -35, 10 20, -15 25"
              fill="url(#gradMiddle)"
              filter="url(#petalShadow)"
            />
            <motion.path
              custom={3}
              variants={petalVariants}
              // Right Mid
              d="M 15 25 C 45 15, 40 -30, 10 -45 C 0 -35, -10 20, 15 25"
              fill="url(#gradMiddle)"
              stroke="#9f1239"
              strokeWidth="0.5"
            />
            <motion.path
              custom={0}
              variants={petalVariants}
              // Front Center Low
              d="M -20 15 Q 0 45, 20 15 Q 10 -10, -20 15"
              fill="url(#gradMiddle)"
            />

            {/* LAYER 4: Inner Petals (Tight center) */}
            <motion.path
              custom={4}
              variants={petalVariants}
              d="M -12 -5 C -25 10, 0 20, 12 -5 C 10 -20, -10 -20, -12 -5"
              fill="url(#gradInner)"
            />
            <motion.path
              custom={-4}
              variants={petalVariants}
              d="M 0 -10 C -15 -5, -10 15, 0 10 C 10 15, 15 -5, 0 -10"
              fill="url(#gradInner)"
              opacity="0.9"
            />

            {/* LAYER 5: The Spiral (Center Heart) */}
            <g transform="translate(0, -5)">
              {/* Spiral lines */}
              <path
                d="M 2 2 Q 5 5, 0 8 Q -5 5, -2 0 Q 0 -5, 4 -2"
                fill="none"
                stroke="#be123c"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.7"
              />
              <path
                d="M -1 1 Q -4 4, 1 6"
                fill="none"
                stroke="#be123c"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.7"
              />
            </g>
          </motion.g>
        </g>
      </motion.svg>

      {/* Bloom Hint / Pulse */}
      <AnimatePresence>
        {!bloom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, scale: [1, 1.2, 1] }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            <Sparkles className="w-8 h-8 text-rose-300 opacity-60" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
