"use client";

import { motion } from "framer-motion";
import { Heart, Instagram, MapPin, Calendar } from "lucide-react";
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        {/* Heart Bounce */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 scale-0 group-hover:scale-110">
          <Heart className="w-12 h-12 text-white/40 fill-white" />
        </div>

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
              {photo.likes} Likes
            </span>
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <Heart size={10} className="text-white fill-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}
