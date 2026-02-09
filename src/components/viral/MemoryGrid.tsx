"use client";

import { motion } from "framer-motion";
import { InstagramPhoto } from "@/lib/instagram";
import { PhotoCard } from "./PhotoCard";

import { MemorySkeleton } from "./MemorySkeleton";

interface MemoryGridProps {
  photos: InstagramPhoto[];
  isLoading: boolean;
}

export function MemoryGrid({ photos, isLoading }: MemoryGridProps) {
  if (isLoading) {
    return <MemorySkeleton />;
  }

  if (photos.length === 0) {
    return (
      <div className="text-center py-8 bg-white/50 backdrop-blur-sm rounded-3xl border-2 border-dashed border-pink-200">
        <p className="text-muted-foreground">No memories found yet. ❤️</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo, index) => (
        <PhotoCard key={photo.id} photo={photo} index={index} />
      ))}
    </div>
  );
}
