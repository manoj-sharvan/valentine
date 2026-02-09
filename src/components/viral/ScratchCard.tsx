"use client";
import React, { useRef, useEffect } from "react";

export function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = React.useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    // Set canvas size to match display size for crisp rendering
    const resizeObserver = new ResizeObserver(() => {
      if (!containerRef.current || !canvas) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Set actual canvas size (resolution)
      canvas.width = rect.width;
      canvas.height = rect.height;
      initCard();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Initial Draw
    const initCard = () => {
      const width = canvas.width;
      const height = canvas.height;

      // 1. Premium Gold Gradient Background
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#C69C6D"); // Muted Gold
      gradient.addColorStop(0.25, "#FEEBC8"); // Light Highlight
      gradient.addColorStop(0.5, "#D69E2E"); // Deep Gold
      gradient.addColorStop(0.75, "#FBD38D"); // Soft Gold
      gradient.addColorStop(1, "#975A16"); // Dark Shadow Gold

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Add realistic foil noise/grain
      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        // Add random noise to RGB channels
        const noise = (Math.random() - 0.5) * 20;
        data[i] = Math.min(255, Math.max(0, data[i] + noise));
        data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
        data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
      }
      ctx.putImageData(imageData, 0, 0);

      // 3. Pattern Overlay (Subtle)
      ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
      for (let i = 0; i < 80; i++) {
        ctx.beginPath();
        ctx.arc(
          Math.random() * width,
          Math.random() * height,
          Math.random() * 2 + 1,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }

      // 4. Instructions Text with Shadow
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.3)";
      ctx.shadowBlur = 2;
      ctx.shadowOffsetX = 1;
      ctx.shadowOffsetY = 1;

      ctx.font = "bold 20px 'Courier New', monospace";
      ctx.fillStyle = "#5D4037"; // Dark brown text
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Split text for responsiveness if needed, but single line is fine for this size
      ctx.fillText("SCRATCH ME!", width / 2, height / 2);
      ctx.restore();
    };

    // --- SCRATCH LOGIC ---
    let isDrawing = false;
    let lastPoint = { x: 0, y: 0 };

    const getPos = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;

      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    };

    const start = (e: MouseEvent | TouchEvent) => {
      isDrawing = true;
      lastPoint = getPos(e);
    };

    const move = (e: MouseEvent | TouchEvent) => {
      if (!isDrawing) return;
      e.preventDefault(); // Prevent scrolling on touch

      const currentPoint = getPos(e);
      const dist = Math.hypot(
        currentPoint.x - lastPoint.x,
        currentPoint.y - lastPoint.y,
      );
      const angle = Math.atan2(
        currentPoint.y - lastPoint.y,
        currentPoint.x - lastPoint.x,
      );

      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 40;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Draw smooth line from last point to current
      ctx.beginPath();
      ctx.moveTo(lastPoint.x, lastPoint.y);
      ctx.lineTo(currentPoint.x, currentPoint.y);
      ctx.stroke();

      // OPTIONAL: Add "jitter" circles along path for rougher edge feel
      // for (let i = 0; i < dist; i += 5) {
      //   const x = lastPoint.x + (Math.cos(angle) * i) + (Math.random() - 0.5) * 10;
      //   const y = lastPoint.y + (Math.sin(angle) * i) + (Math.random() - 0.5) * 10;
      //   ctx.beginPath();
      //   ctx.arc(x, y, 15 + Math.random() * 10, 0, Math.PI * 2);
      //   ctx.fill();
      // }

      lastPoint = currentPoint;
    };

    const end = () => {
      isDrawing = false;
      checkReveal();
    };

    const checkReveal = () => {
      // Sample every 10th pixel for performance
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      let transparentPixels = 0;
      const totalPixels = data.length / 4;

      // Correct sampling: stride by 4 (RGBA) * 40 (skip 40 pixels)
      for (let i = 0; i < data.length; i += 160) {
        if (data[i + 3] === 0) {
          transparentPixels++;
        }
      }

      // Estimation adjustment since we skip pixels
      const sampledTotal = totalPixels / 40;

      if (transparentPixels / sampledTotal > 0.45) {
        // 45% cleared
        if (!isRevealed) {
          setIsRevealed(true);
          // Optional: Auto clear the rest smoothly?
          canvas.style.transition = "opacity 1s";
          canvas.style.opacity = "0";
          setTimeout(() => {
            // Disable canvas interaction to click underlying link/content if any
            canvas.style.pointerEvents = "none";
          }, 1000);
        }
      }
    };

    // Event Listeners
    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("touchstart", start, { passive: false });

    window.addEventListener("mousemove", move); // Window for better drag handling
    window.addEventListener("touchmove", move, { passive: false });

    window.addEventListener("mouseup", end);
    window.addEventListener("touchend", end);

    initCard();

    return () => {
      if (containerRef.current) resizeObserver.unobserve(containerRef.current);
      resizeObserver.disconnect();

      canvas.removeEventListener("mousedown", start);
      canvas.removeEventListener("touchstart", start);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("mouseup", end);
      window.removeEventListener("touchend", end);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[200px] aspect-video mx-auto rounded-xl overflow-hidden shadow-sm border border-pink-100 select-none group"
    >
      {/* Underlying Content (Scrapbook Style) */}
      <div className="absolute inset-0 bg-pink-50 flex flex-col items-center justify-center text-center p-4">
        <div className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-lg border border-white/50 shadow-sm rotate-1 transform transition-transform group-hover:rotate-0 duration-500">
          <p className="font-bold text-rose-500 font-heading text-xl md:text-3xl mb-2 animate-pulse">
            You are my Forever ❤️
          </p>
          <div className="h-px w-32 bg-pink-200 mx-auto my-3" />
          <p className="text-gray-500 text-[10px] md:text-xs tracking-[0.3em] uppercase font-bold">
            Valid For: Infinity & Beyond
          </p>
        </div>
      </div>

      {/* Scratch Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-10 cursor-pointer touch-none w-full h-full transition-opacity duration-1000"
      />
    </div>
  );
}
