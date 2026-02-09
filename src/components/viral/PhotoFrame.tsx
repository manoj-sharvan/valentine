"use client";
import { useState, useRef } from "react";
import { Upload, Camera, Trash2, Heart, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/cn";

export function PhotoFrame() {
  const [image, setImage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImage(ev.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-sm mx-auto">
      <div
        onClick={() => !image && inputRef.current?.click()}
        className={cn(
          "relative w-full aspect-[4/5] md:aspect-square mb-6 group transition-all duration-500",
          !image && "cursor-pointer active:scale-95",
        )}
      >
        {/* Modern Layered Depth */}
        <div className="absolute inset-0 bg-pink-50 rounded-2xl rotate-2 opacity-40 group-hover:rotate-3 transition-transform duration-500" />
        <div className="absolute inset-0 bg-white rounded-2xl shadow-sm border border-pink-100 overflow-hidden flex items-center justify-center p-2">
          <div className="relative w-full h-full bg-zinc-50 rounded-xl overflow-hidden flex items-center justify-center border border-dashed border-pink-200">
            <AnimatePresence mode="wait">
              {image ? (
                <motion.div
                  key="image"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  <img
                    src={image}
                    alt="Memory"
                    className="max-h-full max-w-full object-contain"
                  />
                  {/* Subject-Focused Glow */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center text-center p-6"
                >
                  <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-pink-100 transition-all duration-300">
                    <Camera className="w-7 h-7 text-pink-500" />
                  </div>
                  <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-widest mb-2 font-heading">
                    Frame Our Love
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed px-4">
                    Every queen deserves a frame for her favorite smile.
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-[10px] font-bold text-pink-400 uppercase tracking-tight">
                    <Sparkles size={12} />
                    <span>Click to Upload</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Floating Heart Decorations (Only when image exists) */}
        {image && (
          <div className="absolute -top-3 -right-3 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center border border-pink-100 animate-float">
            <Heart size={18} className="text-pink-500 fill-pink-500" />
          </div>
        )}
      </div>

      <AnimatePresence>
        {image && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex items-center gap-3 w-full"
          >
            <button
              onClick={() => setImage(null)}
              className="flex-1 btn-secondary py-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider"
            >
              <Trash2 size={16} />
              Reset
            </button>
            <button
              onClick={() => inputRef.current?.click()}
              className="flex-[2] btn-primary py-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider shadow-pink-100"
            >
              <Camera size={16} />
              Change Photo
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleUpload}
        className="hidden"
      />
    </div>
  );
}
