"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Instagram, MapPin, Calendar } from "lucide-react";
import Image from "next/image";
import { InstagramPhoto } from "@/lib/instagram";

interface PhotoCardProps {
  photo: InstagramPhoto;
  index: number;
}

export function PhotoCard({ photo, index }: PhotoCardProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(photo.likes);
  const [showBigHeart, setShowBigHeart] = useState(false);

  const toggleLike = () => {
    if (liked) {
      setLiked(false);
      setLikeCount((prev) => prev - 1);
    } else {
      setLiked(true);
      setLikeCount((prev) => prev + 1);
      // Optional: show big heart on button click? user usually expects just the button to light up
      // But typically Instagram only does big heart on double tap.
    }
  };

  const lastTapRef = useRef<number>(0);

  const handleTap = () => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;

    if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
      if (!liked) {
        setLiked(true);
        setLikeCount((prev) => prev + 1);
      }
      setShowBigHeart(true);
      setTimeout(() => setShowBigHeart(false), 800);
    }
    lastTapRef.current = now;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
      onTap={handleTap}
      className="group relative rounded-xl overflow-hidden shadow-sm border border-pink-100 bg-pink-50/50 aspect-[3/4] cursor-pointer flex items-center justify-center select-none"
    >
      <Image
        src={photo.url}
        alt={photo.caption}
        fill
        className="object-contain md:object-cover transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        placeholder="blur"
        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="
      />

      {/* Big Heart Animation (Instagram Style) */}
      <AnimatePresence>
        {showBigHeart && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{
              duration: 0.5,
              type: "spring",
              stiffness: 200,
              damping: 20,
            }}
            className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
          >
            <Heart className="w-24 h-24 text-white fill-white drop-shadow-xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Pills */}
      <div className="absolute top-3 inset-x-3 z-20 flex justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="bg-white/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/50 flex items-center gap-1 shadow-sm">
          <Calendar size={10} className="text-pink-500" />
          <span className="text-[9px] uppercase font-bold tracking-wider text-neutral-800">
            {photo.date}
          </span>
        </div>
        {photo.location && (
          <div className="bg-white/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/50 flex items-center gap-1 shadow-sm">
            <MapPin size={10} className="text-pink-500" />
            <span className="text-[9px] uppercase font-bold tracking-wider text-neutral-800">
              {photo.location}
            </span>
          </div>
        )}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 z-10">
        <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex items-center gap-1.5 text-white/90 text-[9px] uppercase tracking-wider font-bold mb-1.5">
            <Instagram size={10} className="text-pink-400" />
            <span>Memory</span>
          </div>

          <p className="text-white font-semibold text-sm line-clamp-2 mb-2">
            {photo.caption}
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-white/10">
            <span className="text-white/70 text-[10px] font-medium uppercase tracking-tight">
              {likeCount} Likes
            </span>
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={(e) => {
                e.stopPropagation();
                toggleLike();
              }}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center transition-colors"
            >
              <Heart
                size={14}
                className={liked ? "text-rose-500 fill-rose-500" : "text-white"}
              />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}
