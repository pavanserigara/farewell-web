import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, ZoomIn, X, Terminal, Code2, Heart, Cpu } from "lucide-react";
import { MemoryPhoto } from "../types";

const CUTE_FRAMES = [
  {
    bg: "border-[14px] border-[#ffe4e6] bg-white ring-8 ring-pink-100/50 rounded-2xl shadow-md border-solid",
    deco: "🌸",
    decoClass: "absolute -top-4 -left-4 text-3xl animate-float-cute z-30 select-none",
    tape: "bg-red-400/30"
  },
  {
    bg: "border-[14px] border-[#fef3c7] bg-[#fdfaf2] ring-8 ring-amber-100/50 rounded-xl shadow-md border-solid border-amber-700/5",
    deco: "🦋",
    decoClass: "absolute -bottom-4 -right-4 text-3xl z-30 select-none animate-bounce",
    tape: "bg-amber-400/40"
  },
  {
    bg: "border-[14px] border-red-50 bg-white ring-8 ring-red-100/30 rounded-3xl shadow-lg border-dashed",
    deco: "💖",
    decoClass: "absolute -top-5 right-5 text-3xl animate-pulse z-30 select-none",
    tape: "bg-red-300/30"
  },
  {
    bg: "border-[14px] border-violet-100 bg-white ring-8 ring-violet-50/40 rounded-xl shadow-md border-double",
    deco: "✨",
    decoClass: "absolute -top-3 -right-3 text-3xl animate-pulse z-30 select-none",
    tape: "bg-violet-400/30"
  },
  {
    bg: "border-[14px] border-blue-50 bg-white ring-8 ring-blue-100/40 rounded-2xl shadow-lg border-solid",
    deco: "🧸",
    decoClass: "absolute -bottom-4 left-4 text-3xl z-30 select-none animate-float-cute",
    tape: "bg-blue-300/30"
  },
  {
    bg: "border-[16px] border-[#fdf2f8] bg-[#fffbfd] ring-8 ring-pink-150 rounded-sm shadow-xl border-solid",
    deco: "💝",
    decoClass: "absolute -top-4 -right-4 text-3xl animate-pulse z-30 select-none",
    tape: "bg-pink-400/30"
  }
];

interface PhotoCanvasProps {
  photos: MemoryPhoto[];
}

export default function PhotoCanvas({ photos }: PhotoCanvasProps) {
  const [activeLightbox, setActiveLightbox] = useState<MemoryPhoto | null>(null);

  const handleOpenPhoto = (photo: MemoryPhoto) => {
    setActiveLightbox(photo);
  };

  const handleCloseLightbox = () => {
    setActiveLightbox(null);
  };

  return (
    <section id="photo-canvas-section" className="relative py-24 px-4 sm:px-6 bg-pink-50/20 text-zinc-900 overflow-hidden">
      {/* Background soft coding syntax decoration */}
      <div className="absolute top-10 left-10 opacity-[0.05] pointer-events-none text-pink-700 font-mono text-xs select-none">
        <pre>{`class MilagresBCA {
  constructor() {
    this.semesters = 6;
    this.love = "Infinity";
  }
}`}</pre>
      </div>

      <div className="absolute bottom-10 right-10 opacity-[0.05] pointer-events-none text-pink-700 font-mono text-xs select-none">
        <pre>{`// Compiled successfully
const teachers = ["Sushma", "Shubhalata", "Shravana", "Aditi", "Shemon"];
teachers.forEach(teacher => sayThankYou(teacher));`}</pre>
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(244,63,94,0.06)_0%,transparent_55%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Editorial Text Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-3 bg-pink-100/60 border border-pink-200 px-4 py-1.5 rounded-full shadow-xs">
            <Code2 className="h-4 w-4 text-pink-600 animate-pulse" />
            <span className="text-pink-600 font-mono text-[10px] tracking-[0.2em] uppercase font-bold">
              BCA Class Album • The "Thank You" Hall of Frame
            </span>
            <Code2 className="h-4 w-4 text-pink-600 animate-pulse" />
          </div>

          <h2 className="text-3xl md:text-5xl font-serif font-bold text-zinc-850 tracking-tight leading-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-500 to-rose-400">Memory Frames</span>
          </h2>

          <p className="text-zinc-600 text-sm max-w-xl mt-3 font-medium leading-relaxed">
            Beautiful moments representing our 6 happy chemistry semesters at Milagres. Pure snapshots with cozy frames—tap any frame to zoom in on our nostalgic class dairy records!
          </p>
        </div>

        {/* The Polaroid Grid / Cascade Layout - Static display only */}
        <div id="polaroid-collage-container" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-14 pt-4">
          <AnimatePresence initial={false}>
            {photos.map((photo, index) => {
              const frame = CUTE_FRAMES[index % CUTE_FRAMES.length];
              return (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: photo.rotate || 0,
                  }}
                  whileHover={{
                    scale: 1.05,
                    rotate: 0,
                    zIndex: 10,
                    y: -10,
                    boxShadow: "0 25px 50px -12px rgba(244,63,94,0.2)"
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                  onClick={() => handleOpenPhoto(photo)}
                  className={`relative ${frame.bg} text-zinc-900 p-4 pb-14 cursor-pointer select-none origin-center transform-gpu duration-300 flex flex-col justify-between`}
                  style={{ minHeight: "310px" }}
                >
                  {/* Whimsical corners sticker */}
                  <div className={frame.decoClass}>{frame.deco}</div>

                  <div className="relative group/tag overflow-hidden bg-pink-50/5 rounded-sm mb-4 aspect-[4/3] flex items-center justify-center border border-zinc-100">
                    {/* Dynamic Tape strip on top */}
                    <div className={`absolute -top-1.5 left-1/2 -translate-x-1/2 w-24 h-6 ${frame.tape} backdrop-blur-[1px] rotate-1 shadow-xs border-x border-pink-500/10 z-20 pointer-events-none`} />

                    <img
                      src={photo.url}
                      alt={photo.caption || "BCA memory"}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover select-none pointer-events-none group-hover/tag:scale-105 transition-transform duration-500"
                    />

                    {/* Quick zoom icon overlays */}
                    <div className="absolute inset-0 bg-pink-900/10 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="p-2.5 rounded-full bg-white/95 text-pink-600 shadow-md">
                        <ZoomIn className="h-4.5 w-4.5" />
                      </div>
                    </div>
                  </div>

                  {/* Aesthetic minimalist writing bottom area (no text/dates to keep it clean and focused purely on pictures as requested) */}
                  <div className="text-center pt-2 flex flex-col items-center justify-center select-none opacity-40">
                    <div className="flex items-center gap-1.5 text-zinc-400 font-mono text-[10px] tracking-widest uppercase font-extrabold">
                      <Terminal className="h-3 w-3 text-pink-500" />
                      <span>{`{ mem_0${index + 1} }`}</span>
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-1" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Friendly instructional notice */}
        <div className="flex justify-center items-center gap-2 mt-16 text-zinc-400 text-[10px] font-mono uppercase tracking-[0.2em] select-none pointer-events-none">
          <Heart className="h-3.5 w-3.5 text-pink-500 animate-pulse animate-heart-pulse" />
          <span>Interactive Album: Click snapshots to view detailed story logs</span>
        </div>
      </div>

      {/* Lightbox details modal showing on click */}
      <AnimatePresence>
        {activeLightbox && (
          <motion.div
            id="polaroid-lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              id="polaroid-lightbox-card"
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full bg-white text-zinc-900 p-5 pb-8 rounded-2xl shadow-2xl cursor-default flex flex-col border border-pink-100"
            >
              <button
                onClick={handleCloseLightbox}
                className="absolute top-4 right-4 p-2 rounded-full bg-pink-50 hover:bg-pink-100 text-pink-700 hover:text-pink-900 cursor-pointer transition-colors z-30"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="rounded-xl overflow-hidden bg-pink-50/10 shadow-inner mb-6 relative select-none border border-zinc-100 mt-4">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-pink-400/20 backdrop-blur-[2px] shadow-sm pointer-events-none rounded-b-md" />
                <img
                  src={activeLightbox.url}
                  alt={activeLightbox.caption}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[50vh] object-contain mx-auto"
                />
              </div>

              <div className="text-left px-2">
                <div className="flex items-center gap-2 mb-2">
                  <Cpu className="h-4 w-4 text-pink-500 animate-spin" />
                  <span className="text-pink-600 font-mono text-xs uppercase tracking-widest font-extrabold">
                    MILAGRES BCA MEMORY
                  </span>
                </div>

                <p className="text-zinc-850 font-serif text-lg leading-relaxed italic mb-4">
                  "{activeLightbox.caption}"
                </p>

                <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400 border-t border-pink-50 pt-3 select-none font-semibold">
                  <span>CLASS Scrapbook 2023-26</span>
                  <span>TAP BACK TO RETURN</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
