import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles } from "lucide-react";
import { soundEngine } from "../utils/audio";

interface CritterParticle {
  id: string;
  x: number;
  y: number;
  emoji: string;
  size: number;
  rotation: number;
  vx: number;
  vy: number;
  alpha: number;
}

export default function FloatingCritters() {
  const [particles, setParticles] = useState<CritterParticle[]>([]);
  const [crittersDisabled, setCrittersDisabled] = useState(false);

  // Auto-generate soft floating butterfly/heart at random intervals
  useEffect(() => {
    if (crittersDisabled) return;

    const spawnInterval = setInterval(() => {
      const emojis = ["🦋", "❤️", "💖", "🌸", "✨", "💝", "🍀", "🎀"];
      const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
      
      const newParticle: CritterParticle = {
        id: `auto_${Date.now()}_${Math.random()}`,
        x: Math.random() * (window.innerWidth || 360),
        y: (window.innerHeight || 600) + 20,
        emoji: randomEmoji,
        size: Math.random() * 16 + 18,
        rotation: Math.random() * 40 - 20,
        vx: Math.random() * 1.5 - 0.75,
        vy: -(Math.random() * 1.5 + 1), // Drift upward
        alpha: 0.95
      };

      setParticles((prev) => [...prev, newParticle].slice(-24)); // clamp to avoid too many elements
    }, 2800);

    return () => clearInterval(spawnInterval);
  }, [crittersDisabled]);

  // Main high-frequency particle physics loop
  useEffect(() => {
    if (particles.length === 0) return;

    const animationFrame = requestAnimationFrame(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            rotation: p.rotation + p.vx * 0.4,
            alpha: p.alpha - 0.006 // fade slowly
          }))
          .filter((p) => p.y > -50 && p.alpha > 0.08)
      );
    });

    return () => cancelAnimationFrame(animationFrame);
  }, [particles]);

  // Handle global tap emission
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      if (crittersDisabled) return;

      // Ignore buttons, forms, and select dropdown clicks to avoid ruining layout interactions
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "INPUT" ||
        target.tagName === "SELECT" ||
        target.tagName === "TEXTAREA" ||
        target.closest("button") ||
        target.closest("form") ||
        target.closest("#btn-volume-toggle")
      ) {
        return;
      }

      // Play soft nostalgic click
      soundEngine.playNostalgicTick();

      const loveEmojis = ["❤️", "🦋", "💖", "✨", "🌸", "🧸", "🎉"];
      const generated: CritterParticle[] = [];

      for (let i = 0; i < 4; i++) {
        generated.push({
          id: `tap_${Date.now()}_${i}_${Math.random()}`,
          x: e.clientX,
          y: e.clientY,
          emoji: loveEmojis[Math.floor(Math.random() * loveEmojis.length)],
          size: Math.random() * 12 + 18,
          rotation: Math.random() * 360,
          vx: (Math.random() - 0.5) * 5,
          vy: -(Math.random() * 3 + 2),
          alpha: 1.0
        });
      }

      setParticles((prev) => [...prev, ...generated].slice(-36));
    };

    window.addEventListener("click", handleGlobalClick);
    return () => window.removeEventListener("click", handleGlobalClick);
  }, [crittersDisabled]);

  return (
    <>
      {/* Side stationary fluttering cute paper-cut butterflies */}
      {!crittersDisabled && (
        <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden select-none">
          {/* Top-Left Butterfly */}
          <div className="absolute top-[22%] left-4 sm:left-12 hidden md:flex scale-90 sm:scale-110 drop-shadow-[0_4px_12px_rgba(244,63,94,0.15)] animate-float-cute">
            <span className="text-3xl inline-block absolute origin-right animate-wing-l">🦋</span>
            <span className="text-3xl inline-block origin-left animate-wing-r">🦋</span>
            <span className="absolute -top-3 -right-3 text-[10px] text-pink-500 animate-pulse font-serif italic">3 Years</span>
          </div>

          {/* Bottom-Right Butterfly */}
          <div className="absolute bottom-[25%] right-4 sm:right-12 hidden md:flex scale-75 sm:scale-105 drop-shadow-[0_4px_12px_rgba(244,63,94,0.15)] animate-float-cute" style={{ animationDelay: "2s" }}>
            <span className="text-3xl inline-block absolute origin-right animate-wing-l">🦋</span>
            <span className="text-3xl inline-block origin-left animate-wing-r">🦋</span>
            <span className="absolute -top-3 left-4 text-[9px] text-rose-500 animate-pulse font-serif italic">6 Semesters</span>
          </div>

          {/* Floaters of pure love */}
          <div className="absolute top-[48%] left-[7%] opacity-20 hidden md:flex flex-col items-center animate-float-cute" style={{ animationDelay: "1s" }}>
            <Heart className="h-6 w-6 text-pink-500 animate-pulse" fill="currentColor" />
            <span className="text-[8px] font-mono tracking-widest text-pink-600 font-bold">LOVE</span>
          </div>

          <div className="absolute top-[68%] right-[8%] opacity-20 hidden md:flex flex-col items-center animate-float-cute" style={{ animationDelay: "3s" }}>
            <span className="text-xl">🌸</span>
            <span className="text-[8px] font-mono tracking-widest text-pink-600 font-bold">MEMORIES</span>
          </div>
        </div>
      )}

      {/* Render Active Particle Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden select-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: p.x,
              top: p.y,
              fontSize: `${p.size}px`,
              opacity: p.alpha,
              transform: `translate(-50%, -50%) rotate(${p.rotation}deg)`
            }}
          >
            {p.emoji}
          </div>
        ))}
      </div>

      {/* Soft Bottom Drawer configuration button - cute & casual */}
      <div className="fixed bottom-4 left-4 z-40">
        <button
          onClick={() => {
            setCrittersDisabled(!crittersDisabled);
            soundEngine.playNostalgicTick();
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider shadow-sm border transition-all cursor-pointer ${
            crittersDisabled
              ? "bg-zinc-100 border-zinc-200 text-zinc-400"
              : "bg-pink-100/90 hover:bg-pink-100 border-pink-200 text-pink-600 font-bold animate-pulse"
          }`}
        >
          <span>{crittersDisabled ? "💤 Butterflies Asleep" : "🦋 Butterflies Awake"}</span>
        </button>
      </div>

      {/* Tap prompt reminder badge on mobile */}
      {!crittersDisabled && (
        <div className="fixed bottom-4 right-4 pointer-events-none select-none z-40 hidden sm:flex items-center gap-1 bg-white/80 border border-pink-100 rounded-full px-2.5 py-1 text-[9px] font-mono text-pink-500 tracking-wider">
          <Sparkles className="h-3 w-3 text-pink-500 animate-spin" />
          <span>Tap anywhere for Heart Sparkles!</span>
        </div>
      )}
    </>
  );
}
