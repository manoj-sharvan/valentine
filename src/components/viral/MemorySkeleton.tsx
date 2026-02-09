"use client";

import { motion } from "framer-motion";

export function SkeletonCard() {
  return (
    <div className="relative rounded-xl overflow-hidden shadow-lg bg-white/20 backdrop-blur-sm aspect-[4/5] animate-pulse border border-white/30">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100/20 to-purple-100/20" />
      <div className="absolute bottom-0 left-0 right-0 p-5 space-y-3">
        <div className="h-4 w-2/3 bg-white/30 rounded" />
        <div className="h-3 w-1/2 bg-white/20 rounded" />
        <div className="flex justify-between pt-2 border-t border-white/10">
          <div className="h-2 w-1/4 bg-white/10 rounded" />
          <div className="h-2 w-1/4 bg-white/10 rounded" />
        </div>
      </div>
    </div>
  );
}

export function MemorySkeleton() {
  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(6)].map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
