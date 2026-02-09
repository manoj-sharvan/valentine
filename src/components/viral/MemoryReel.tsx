"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  InstagramPhoto,
  instagramPhotos as defaultPhotos,
} from "@/lib/instagram";

interface MemoryReelProps {
  photos?: InstagramPhoto[];
}

export function MemoryReel({ photos = defaultPhotos }: MemoryReelProps) {
  const [index, setIndex] = useState(0);
  const images = photos.map((p) => p.url);

  useEffect(() => {
    if (images.length === 0) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  if (images.length === 0) return null;

  return (
    <div className="relative w-full aspect-[3/4] overflow-hidden rounded-xl shadow-sm border border-pink-100 bg-pink-50/50 transition-all duration-500 flex items-center justify-center">
      <AnimatePresence mode="popLayout">
        <motion.img
          key={index}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5 }}
          src={images[index]}
          alt="Memory"
          className="block w-full h-full object-contain md:object-cover"
        />
      </AnimatePresence>
      <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
        {images.map((_: string, i: number) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i === index ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
