"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Use SVG paths for cleaner, non-emoji look (Premium)
const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

interface Particle {
  id: number;
  x: number;
  size: number;
  duration: number;
}

export function ParticleBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate static set to avoid constant re-renders/jitters
    const count = 15;
    const newParticles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 20 + 10, // 10px to 30px
      duration: Math.random() * 20 + 10, // 10s to 30s slow float
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: "110vh", opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.3, 0], // Subtle opacity
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10,
          }}
          style={{
            left: `${p.x}vw`,
          }}
          className="absolute text-pink-200/40" // Very subtle pink
        >
          <svg
            width={p.size}
            height={p.size}
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d={HEART_PATH} />
          </svg>
        </motion.div>
      ))}

      {/* Add subtle gradient orbs for depth */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-100/30 blur-[100px] rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-pink-100/30 blur-[120px] rounded-full translate-x-1/3 translate-y-1/3" />
    </div>
  );
}
