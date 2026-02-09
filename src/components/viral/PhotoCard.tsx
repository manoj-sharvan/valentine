"use client";

import { motion } from "framer-motion";
import { Heart, Instagram, MapPin } from "lucide-react";
import Image from "next/image";
import { InstagramPhoto } from "@/lib/instagram";

interface PhotoCardProps {
  photo: InstagramPhoto;
  index: number;
}

export function PhotoCard({ photo, index }: PhotoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="group relative rounded-xl overflow-hidden shadow-sm border border-pink-100 bg-pink-50/50 aspect-[3/4] cursor-pointer flex items-center justify-center"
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

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
        {/* Heart Bounce */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 scale-0 group-hover:scale-125">
          <Heart className="w-16 h-16 text-white/50 fill-white animate-pulse" />
        </div>

        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex items-center gap-1.5 text-white/90 text-[10px] uppercase tracking-wider font-bold mb-2">
            <Instagram size={12} className="text-pink-400" />
            <span>Memories</span>
          </div>

          <p className="text-white font-semibold text-base line-clamp-2 mb-2">
            {photo.caption}
          </p>

          <div className="flex flex-col gap-1.5">
            {photo.location && (
              <div className="flex items-center gap-1.5 text-white/90 text-xs">
                <MapPin size={12} className="text-pink-400" />
                <span className="font-medium">{photo.location}</span>
              </div>
            )}

            <div className="flex items-center justify-between mt-1 pt-2 border-t border-white/10">
              <span className="text-white/70 text-xs font-light">
                {photo.date}
              </span>
              <span className="text-white/70 text-xs font-light">
                {photo.likes} likes
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}
