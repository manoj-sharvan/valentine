"use client";
import { useState, useRef } from "react";
import { Upload } from "lucide-react";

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
    <div className="flex flex-col items-center group">
      <div
        onClick={() => inputRef.current?.click()}
        className="relative w-full max-w-[260px] aspect-square cursor-pointer transition-transform duration-500 hover:scale-[1.02]"
      >
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-gradient-to-tr from-rose-200 to-pink-200 rounded-xl rotate-3 opacity-40 group-hover:rotate-6 transition-transform" />
        <div className="absolute inset-0 bg-zinc-50 rounded-xl shadow-sm overflow-hidden flex items-center justify-center border-4 border-white">
          {image ? (
            <img
              src={image}
              alt="Us"
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center text-rose-300 gap-2">
              <Upload size={32} />
              <span className="text-sm font-medium uppercase tracking-widest text-center px-4">
                Choose a Photo
              </span>
            </div>
          )}
        </div>
      </div>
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
