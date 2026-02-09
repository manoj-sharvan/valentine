"use client";

import { motion } from "framer-motion";
import { InstagramPhoto } from "@/lib/instagram";
import { MapPin } from "lucide-react";

import { PhotoCard } from "./PhotoCard";

interface MemorySliderProps {
  photos: InstagramPhoto[];
}

export function MemorySlider({ photos }: MemorySliderProps) {
  return (
    <div className="w-full relative group">
      {/* Scroll container */}
      <motion.ul
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-8 scrollbar-hide px-4 md:px-0"
        whileTap={{ cursor: "grabbing" }}
      >
        {photos.map((photo, index) => (
          <li
            key={photo.id}
            className="flex-shrink-0 w-[80vw] sm:w-[400px] h-[500px] snap-center first:pl-4 last:pr-4"
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl hover:scale-[1.02] transition-transform duration-300 group/card">
              {/* Using a simpler card for slider or just repurpose PhotoCard? PhotoCard is nice. */}
              {/* But PhotoCard expects an InstagramPhoto object directly. */}
              {/* Let's inline a simpler version optimized for slider or wrap PhotoCard */}

              <img
                src={photo.url}
                alt={photo.caption}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white text-xl font-bold mb-1 drop-shadow-md transform translate-y-2 group-hover/card:translate-y-0 transition-transform">
                  {photo.caption}
                </h3>
                <div className="flex items-center justify-between transform translate-y-2 group-hover/card:translate-y-0 transition-transform delay-75">
                  <p className="text-white/70 text-sm font-medium">
                    {photo.date}
                  </p>
                  {photo.location && (
                    <div className="flex items-center gap-1 text-white/70 text-xs">
                      <MapPin size={12} className="text-pink-400" />
                      <span>{photo.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </motion.ul>

      {/* Subtle fade indicators on sides for desktop */}
      <div className="absolute top-0 bottom-0 left-0 w-12 bg-gradient-to-r from-white via-transparent to-transparent pointer-events-none md:hidden" />
      <div className="absolute top-0 bottom-0 right-0 w-12 bg-gradient-to-l from-white via-transparent to-transparent pointer-events-none md:hidden" />
    </div>
  );
}
