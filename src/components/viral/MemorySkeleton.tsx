"use client";

import { motion } from "framer-motion";

export function SkeletonCard() {
  return (
    <div className="relative rounded-xl overflow-hidden shadow-sm bg-zinc-50 aspect-[3/4] animate-pulse border border-pink-100">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-rose-50 opacity-40" />
      <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
        <div className="h-3.5 w-2/3 bg-pink-100/50 rounded" />
        <div className="h-2.5 w-1/2 bg-pink-100/30 rounded" />
        <div className="flex justify-between pt-2 border-t border-pink-100/20">
          <div className="h-2 w-1/5 bg-pink-100/20 rounded" />
          <div className="h-2 w-1/5 bg-pink-100/20 rounded" />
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
