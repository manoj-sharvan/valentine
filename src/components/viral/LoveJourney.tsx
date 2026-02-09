"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MapPin, Calendar, Share2, RotateCcw } from "lucide-react";
import Image from "next/image";
import { type InstagramPhoto } from "@/lib/instagram";
import { cn } from "@/lib/cn";

interface LoveJourneyProps {
  initialPhotos: InstagramPhoto[];
}

export default function LoveJourney({ initialPhotos }: LoveJourneyProps) {
  const [likes, setLikes] = useState<Record<string, boolean>>({});
  const carouselRef = useRef<HTMLDivElement>(null);

  const toggleLike = (id: string) => {
    setLikes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleShare = (photo: InstagramPhoto) => {
    if (navigator.share) {
      navigator
        .share({
          title: "Our Memory",
          text: photo.caption,
          url: window.location.href,
        })
        .catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied!");
    }
  };

  return (
    <section className="relative w-full py-6 md:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-6 md:mb-12">
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent mb-3 font-heading">
            Our Love Story
          </h2>
          <p className="text-muted-foreground text-sm md:text-lg">
            Swipe through our favorite chapters 📖
          </p>
        </div>

        {/* MOBILE: Swipe Carousel (default) / DESKTOP: Timeline Grid */}
        <div
          ref={carouselRef}
          className={cn(
            "flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-4 pb-6",
            "md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible md:snap-none md:gap-8",
          )}
        >
          {initialPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="min-w-[85vw] md:min-w-0 snap-center"
            >
              <div className="group relative rounded-xl overflow-hidden bg-pink-50/50 shadow-sm border border-pink-100 hover:shadow-md transition-all duration-500 aspect-[3/4] flex items-center justify-center">
                {/* Photo */}
                <Image
                  src={photo.url}
                  alt={photo.caption}
                  fill
                  className="object-contain md:object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />

                {/* Floating Pills (Date & Location) */}
                <div className="absolute top-4 inset-x-4 z-20 flex justify-between pointer-events-none">
                  <div className="bg-white/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/50 flex items-center gap-1.5 shadow-sm">
                    <Calendar size={12} className="text-pink-600" />
                    <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-800">
                      {photo.date}
                    </span>
                  </div>
                  {photo.location && (
                    <div className="bg-white/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/50 flex items-center gap-1.5 shadow-sm">
                      <MapPin size={12} className="text-pink-600" />
                      <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-800">
                        {photo.location}
                      </span>
                    </div>
                  )}
                </div>

                {/* Bottom Overlay (Caption & Likes) */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 md:p-6 pt-12 z-10">
                  {/* Caption */}
                  <p className="text-white text-sm md:text-base font-semibold leading-relaxed line-clamp-2 mb-4">
                    {photo.caption}
                  </p>

                  {/* Interactions */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4">
                      <button
                        onClick={() => toggleLike(photo.id)}
                        className="group/btn relative"
                      >
                        <Heart
                          size={22}
                          className={cn(
                            "transition-all duration-300",
                            likes[photo.id]
                              ? "fill-rose-500 text-rose-500 scale-125"
                              : "text-white/80 hover:text-white",
                          )}
                        />
                        <AnimatePresence>
                          {likes[photo.id] && (
                            <motion.span
                              initial={{ opacity: 0, scale: 0.5, y: 0 }}
                              animate={{ opacity: 1, scale: 1.5, y: -40 }}
                              exit={{ opacity: 0 }}
                              className="absolute inset-0 pointer-events-none text-rose-500 text-xl"
                            >
                              ❤️
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                      <button
                        onClick={() => handleShare(photo)}
                        className="text-white/80 hover:text-white transition-colors"
                      >
                        <Share2 size={22} />
                      </button>
                    </div>
                    <div className="text-white/60 text-[10px] uppercase font-bold tracking-tighter">
                      {index + 1} / {initialPhotos.length}
                    </div>
                  </div>
                </div>

                {/* Decorative Pink Glow */}
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart size={48} className="text-white/10 rotate-12" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Navigation */}
        <div className="mt-6 flex justify-center md:hidden">
          <div className="flex gap-2">
            {initialPhotos.map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-pink-200" />
            ))}
          </div>
        </div>
      </div>

      {/* Background elements */}
      <div className="absolute top-0 left-0 -translate-x-1/2 translate-y-1/2 w-64 h-64 bg-pink-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-100/20 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
