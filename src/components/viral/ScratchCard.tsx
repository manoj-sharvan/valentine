"use client";
import React, { useRef, useEffect } from "react";

export function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Premium Gold Gradient
    const gradient = ctx.createLinearGradient(
      0,
      0,
      canvas.width,
      canvas.height,
    );
    gradient.addColorStop(0, "#BF953F");
    gradient.addColorStop(0.3, "#FCF6BA");
    gradient.addColorStop(0.6, "#B38728");
    gradient.addColorStop(1, "#FBF5B7");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Pattern overlay
    ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
    for (let i = 0; i < 50; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        2,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }

    // Add text instructions
    ctx.font = "bold 16px Inter, sans-serif";
    ctx.fillStyle = "#634415"; // Dark gold
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("RUB TO REVEAL!", canvas.width / 2, canvas.height / 2);

    let isDrawing = false;

    const getPos = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;

      let clientX, clientY;

      if ("touches" in e) {
        clientX = (e as TouchEvent).touches[0].clientX;
        clientY = (e as TouchEvent).touches[0].clientY;
      } else {
        clientX = (e as MouseEvent).clientX;
        clientY = (e as MouseEvent).clientY;
      }

      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY,
      };
    };

    const scratch = (e: MouseEvent | TouchEvent) => {
      if (!isDrawing) return;
      e.preventDefault();

      const { x, y } = getPos(e);

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 25, 0, Math.PI * 2);
      ctx.fill();
    };

    const start = () => {
      isDrawing = true;
    };
    const end = () => {
      isDrawing = false;
    };

    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("touchstart", start, { passive: false });
    canvas.addEventListener("mousemove", scratch);
    canvas.addEventListener("touchmove", scratch, { passive: false });
    canvas.addEventListener("mouseup", end);
    canvas.addEventListener("touchend", end);

    return () => {
      canvas.removeEventListener("mousedown", start);
      canvas.removeEventListener("touchstart", start);
      canvas.removeEventListener("mousemove", scratch);
      canvas.removeEventListener("touchmove", scratch);
      canvas.removeEventListener("mouseup", end);
      canvas.removeEventListener("touchend", end);
    };
  }, []);

  return (
    <div className="relative w-full max-w-xs h-40 mx-auto rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow select-none">
      {/* Underlying Content */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-100 to-pink-50 flex flex-col items-center justify-center text-center p-4 border-2 border-rose-200">
        <p className="font-bold text-rose-500 font-display text-2xl mb-1">
          Forever & Always
        </p>
        <p className="text-gray-500 text-xs tracking-widest uppercase">
          Valid Until: Eternity
        </p>
      </div>

      {/* Scratch Layer */}
      <canvas
        ref={canvasRef}
        width={320}
        height={160}
        className="absolute inset-0 z-10 cursor-pointer touch-none w-full h-full"
      />
    </div>
  );
}
