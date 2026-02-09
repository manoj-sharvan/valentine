"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Heart, Sparkles, Droplets } from "lucide-react";

export function Rose() {
  const [animationStage, setAnimationStage] = useState(0);
  const [years, setYears] = useState("8.75");

  useEffect(() => {
    const startDate = new Date("2017-04-24");
    const now = new Date();
    const diffInMs = now.getTime() - startDate.getTime();
    const yearsOfLove = (diffInMs / (1000 * 60 * 60 * 24 * 365.25)).toFixed(2);
    setYears(yearsOfLove);

    // Progression of stages (Optimized for faster loading)
    const stageDelays = [
      0, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500,
    ];

    stageDelays.forEach((delay, index) => {
      setTimeout(() => setAnimationStage(index), delay);
    });
  }, []);

  // --- Animation Variants ---

  const spiralVariants: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        delay: i * 0.2,
        duration: 1,
        ease: "easeInOut",
      },
    }),
  };

  const stemVariants: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: "easeInOut",
      },
    },
  };

  const thornVariants: Variants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.3,
        type: "spring",
        stiffness: 260,
        damping: 20,
      },
    }),
  };

  const leafVariants: Variants = {
    hidden: { scale: 0, rotate: 0, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      rotate: i === 0 ? -15 : 15,
      opacity: 1,
      transition: {
        delay: i * 0.3,
        duration: 0.8,
        ease: "backOut",
      },
    }),
  };

  const petalVariants: Variants = {
    hidden: {
      scale: 0,
      opacity: 0,
      rotate: -10,
    },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      rotate: 0,
      transition: {
        scale: {
          delay: i * 0.2,
          duration: 1.2,
          type: "spring",
          stiffness: 60,
          damping: 15,
        },
        opacity: { delay: i * 0.2, duration: 0.5 },
      },
    }),
  };

  const colorTransitionVariants: Variants = {
    hidden: { fillOpacity: 0, stroke: "#3f3f46" },
    visible: {
      fillOpacity: 1,
      stroke: "rgba(0,0,0,0.05)",
      transition: { duration: 1.5, ease: "easeInOut" },
    },
  };

  const highlightVariants: Variants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: [0, 1, 0.5, 1],
      scale: [0, 1, 1.2, 1],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 relative overflow-hidden min-h-[500px] w-full max-w-[400px] mx-auto bg-white rounded-[3rem] border border-rose-100/50 shadow-[0_20px_50px_rgba(251,113,133,0.1)]">
      {/* Dynamic Background */}
      <AnimatePresence>
        {animationStage >= 9 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,241,242,1)_0%,rgba(255,255,255,0)_100%)]"
          />
        )}
      </AnimatePresence>

      {/* Floating Particles */}
      <AnimatePresence>
        {animationStage >= 9 && (
          <div className="absolute inset-0 pointer-events-none z-20">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: (Math.random() - 0.5) * 300,
                  y: 150,
                  opacity: 0,
                  scale: 0,
                }}
                animate={{
                  y: -250,
                  opacity: [0, 0.6, 0],
                  scale: [0, 1, 0],
                  x: (Math.random() - 0.5) * 300 + Math.sin(i) * 40,
                }}
                transition={{
                  duration: 7 + Math.random() * 5,
                  repeat: Infinity,
                  delay: i * 0.4,
                }}
                className="absolute left-1/2 top-1/2 w-1 h-1 bg-amber-300 rounded-full blur-[0.4px]"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-10 w-full flex justify-center">
        <motion.svg
          width="260"
          height="320"
          viewBox="0 0 120 180"
          initial="hidden"
          animate="visible"
          className="overflow-visible"
        >
          <defs>
            <linearGradient
              id="rosePetalGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="50%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#9f1239" />
            </linearGradient>

            <linearGradient id="roseStemGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#15803d" />
              <stop offset="100%" stopColor="#14532d" />
            </linearGradient>

            <filter
              id="softShadow"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
              <feOffset dx="1" dy="2" result="offsetblur" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.15" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. Stem (Grows from Bottom) */}
          {animationStage >= 2 && (
            <motion.path
              d="M60 170 C 60 170, 58 140, 60 110 C 62 80, 60 70, 60 70"
              variants={stemVariants}
              stroke={animationStage >= 8 ? "url(#roseStemGrad)" : "#52525b"}
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          )}

          {/* 2. Thorns (Pop out) */}
          {animationStage >= 3 && (
            <g>
              {[
                { x: 59, y: 150, r: -140 },
                { x: 61, y: 130, r: 40 },
                { x: 58, y: 100, r: -130 },
              ].map((pos, i) => (
                <motion.path
                  key={`thorn-${i}`}
                  custom={i}
                  variants={thornVariants}
                  d={`M${pos.x},${pos.y} L${pos.x - 2.5},${pos.y - 5} L${pos.x + 2.5},${pos.y - 5} Z`}
                  transform={`rotate(${pos.r}, ${pos.x}, ${pos.y})`}
                  fill={animationStage >= 8 ? "#14532d" : "#52525b"}
                />
              ))}
            </g>
          )}

          {/* 3. Leaves (Unfold) */}
          {animationStage >= 4 && (
            <g>
              {/* Left Leaf */}
              <motion.path
                custom={0}
                variants={leafVariants}
                d="M60 140 Q 30 135, 38 110 Q 55 115, 60 135"
                fill={animationStage >= 8 ? "#16a34a" : "none"}
                stroke={animationStage >= 8 ? "#14532d" : "#52525b"}
                strokeWidth="1.2"
                className="origin-[60px_140px]"
              />
              {/* Right Leaf */}
              <motion.path
                custom={1}
                variants={leafVariants}
                d="M60 115 Q 90 110, 82 85 Q 65 90, 60 110"
                fill={animationStage >= 8 ? "#16a34a" : "none"}
                stroke={animationStage >= 8 ? "#14532d" : "#52525b"}
                strokeWidth="1.2"
                className="origin-[60px_115px]"
              />
            </g>
          )}

          {/* 4. Outer Petals (Tiered Bloom) */}
          {animationStage >= 7 && (
            <g
              style={{
                filter: animationStage >= 8 ? "url(#softShadow)" : "none",
              }}
            >
              <motion.path
                custom={8}
                variants={petalVariants}
                d="M60 75 C 20 100, -5 70, 20 40 C 40 15, 80 15, 100 40 C 125 70, 100 100, 60 75"
                fill={animationStage >= 8 ? "url(#rosePetalGrad)" : "none"}
                stroke={animationStage >= 8 ? "none" : "#52525b"}
                strokeWidth="1"
                className="origin-center"
              />
              <motion.path
                custom={7}
                variants={petalVariants}
                d="M60 75 C 10 80, 5 40, 40 30 C 60 25, 90 35, 60 75"
                fill={animationStage >= 8 ? "url(#rosePetalGrad)" : "none"}
                stroke={animationStage >= 8 ? "none" : "#52525b"}
                strokeWidth="1"
                className="origin-center"
              />
            </g>
          )}

          {/* 5. Middle Petals */}
          {animationStage >= 6 && (
            <g>
              <motion.path
                custom={6}
                variants={petalVariants}
                d="M60 72 C 30 85, 25 55, 45 45 C 65 35, 90 55, 60 72"
                fill={animationStage >= 8 ? "url(#rosePetalGrad)" : "none"}
                stroke={animationStage >= 8 ? "none" : "#52525b"}
                strokeWidth="1"
                className="origin-center"
              />
              <motion.path
                custom={5}
                variants={petalVariants}
                d="M60 72 C 90 85, 95 55, 75 45 C 55 35, 30 55, 60 72"
                fill={animationStage >= 8 ? "url(#rosePetalGrad)" : "none"}
                stroke={animationStage >= 8 ? "none" : "#52525b"}
                strokeWidth="1"
                className="origin-center"
              />
            </g>
          )}

          {/* 6. Inner Petals */}
          {animationStage >= 5 && (
            <g>
              <motion.path
                custom={4}
                variants={petalVariants}
                d="M60 70 C 45 85, 35 65, 50 60 C 65 55, 85 75, 60 70"
                fill={animationStage >= 8 ? "url(#rosePetalGrad)" : "none"}
                stroke={animationStage >= 8 ? "none" : "#52525b"}
                strokeWidth="1"
                className="origin-center"
              />
              <motion.path
                custom={3}
                variants={petalVariants}
                d="M60 70 C 75 85, 85 65, 70 60 C 55 55, 35 75, 60 70"
                fill={animationStage >= 8 ? "url(#rosePetalGrad)" : "none"}
                stroke={animationStage >= 8 ? "none" : "#52525b"}
                strokeWidth="1"
                className="origin-center"
              />
            </g>
          )}

          {/* 7. Center Spiral (Foundation) */}
          {animationStage >= 1 && (
            <g transform="translate(60, 68)">
              {[0, 1, 2, 3].map((i) => (
                <motion.path
                  key={`spiral-${i}`}
                  custom={i}
                  variants={spiralVariants}
                  d={`M0,0 Q${4 + i * 2},${-4 - i * 2} ${0},${4 + i * 2} Q${-4 - i * 2},${-4 - i * 2} 0,0`}
                  fill="none"
                  stroke={animationStage >= 8 ? "#881337" : "#52525b"}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  animate={animationStage >= 9 ? { rotate: 360 } : {}}
                  transition={{
                    rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                  }}
                />
              ))}
            </g>
          )}

          {/* 8. Highlights (Sparkles) */}
          {animationStage >= 8 && (
            <g>
              {[
                { cx: 70, cy: 50 },
                { cx: 45, cy: 60 },
                { cx: 60, cy: 40 },
              ].map((pos, i) => (
                <motion.circle
                  key={`sparkle-${i}`}
                  variants={highlightVariants}
                  cx={pos.cx}
                  cy={pos.cy}
                  r="1.4"
                  fill="white"
                  className="blur-[0.6px]"
                />
              ))}
            </g>
          )}
        </motion.svg>

        {/* Floating Hearts Polish */}
        <div className="absolute inset-0 pointer-events-none">
          <AnimatePresence>
            {animationStage >= 7 && (
              <motion.div
                initial={{ opacity: 0, scale: 0, y: 50 }}
                animate={{
                  opacity: [0, 0.4, 0],
                  scale: [0.5, 1.5, 1],
                  y: -180,
                  x: [0, 30, -30, 0],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2"
              >
                <Heart className="text-rose-400 fill-rose-300/20" size={40} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Narrative Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-6 text-center z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 border border-rose-100 mb-4 shadow-sm">
          <div className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-rose-500">
            {animationStage < 9
              ? `Growth Phase ${animationStage}/9`
              : "Immortal Bloom"}
          </span>
        </div>

        <h2 className="text-2xl font-serif text-zinc-800 tracking-tight mb-2">
          Growing{" "}
          <span className="text-rose-600 font-bold italic relative">
            Forever
            <motion.div
              className="absolute -bottom-1 left-0 w-full h-0.5 bg-rose-200"
              initial={{ width: 0 }}
              animate={animationStage >= 8 ? { width: "100%" } : {}}
              transition={{ duration: 1.5 }}
            />
          </span>
        </h2>

        <p className="text-zinc-500 text-xs font-medium leading-relaxed max-w-[240px] mx-auto opacity-80">
          Celebrating{" "}
          <span className="text-rose-600 font-bold">{years} years</span> of a
          love that blooms brighter with every passing second.
        </p>

        {/* Interactive Feel Icons */}
        <div className="mt-6 flex items-center justify-center gap-6">
          <motion.div
            whileHover={{ scale: 1.2, rotate: 10 }}
            className="p-2.5 rounded-2xl bg-white shadow-lg shadow-rose-100/50 border border-rose-50 cursor-pointer"
          >
            <Sparkles size={18} className="text-rose-400" />
          </motion.div>
          <div className="h-px w-10 bg-gradient-to-r from-transparent via-rose-100 to-transparent" />
          <motion.div
            whileHover={{ scale: 1.2, rotate: -10 }}
            className="p-2.5 rounded-2xl bg-white shadow-lg shadow-rose-100/50 border border-rose-50 cursor-pointer"
          >
            <Droplets size={18} className="text-rose-400" />
          </motion.div>
        </div>
      </motion.div>

      {/* Progress Track (Elegant) */}
      <div className="absolute bottom-0 left-0 w-full h-1.5 bg-zinc-50/80">
        <motion.div
          className="h-full bg-gradient-to-r from-rose-200 via-rose-400 to-rose-600"
          initial={{ width: "0%" }}
          animate={{ width: `${(animationStage / 9) * 100}%` }}
          transition={{ duration: 0.8, ease: "circOut" }}
        />
      </div>
    </div>
  );
}
