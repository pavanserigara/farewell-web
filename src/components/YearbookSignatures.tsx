import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Code2, Flower, Heart, Star, Sparkles } from "lucide-react";
import { Signature } from "../types";

interface YearbookSignaturesProps {
  signatures: Signature[];
}

export default function YearbookSignatures({ signatures }: YearbookSignaturesProps) {
  return (
    <section id="yearbook-signatures-board" className="relative py-24 px-4 sm:px-6 bg-white text-zinc-900 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(244,63,94,0.05)_0%,transparent_55%)] pointer-events-none" />

      {/* Decorative programming brackets and coordinates */}
      <div className="absolute bottom-6 right-[10%] opacity-15 pointer-events-none text-pink-600 font-mono text-xl z-0 select-none">
        {"{/* compiled with endless love */}"}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Board Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-3 bg-pink-100/70 border border-pink-200 px-4 py-1 rounded-full select-none animate-heart-pulse">
            <span className="text-xs">💻</span>
            <span className="text-pink-600 font-mono text-[10px] uppercase tracking-[0.2em] font-extrabold">Batch 2023-26 Sign Board</span>
            <span className="text-xs">🌸</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-zinc-850 mb-3 tracking-tight">
            Our Class <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600">Heart Wall</span>
          </h2>
          <p className="text-zinc-650 text-sm font-medium leading-relaxed max-w-xl">
            Sincere parting notes and cozy memories left by our BCA batch mates. Permanently signed with respect for our 5 beautiful department guides!
          </p>
        </div>

        {/* Static sticky stamps board masonry list */}
        <div id="signatures-sticky-board" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          <AnimatePresence>
            {signatures.map((sig, index) => {
              // Create randomized tilt angles for a realistic organic sticky-note board aesthetic
              const rotateAngle = index % 3 === 0 ? -1.5 : index % 3 === 1 ? 1.2 : -0.8;
              return (
                <motion.div
                  key={sig.id}
                  initial={{ opacity: 0, scale: 0.95, rotate: rotateAngle }}
                  animate={{ opacity: 1, scale: 1, rotate: rotateAngle }}
                  transition={{ type: "spring", stiffness: 120, damping: 12 }}
                  whileHover={{
                    scale: 1.05,
                    rotate: 0,
                    zIndex: 10,
                    boxShadow: "0 20px 25px -5px rgba(244,63,94,0.15)"
                  }}
                  className="p-6 rounded-2xl border border-pink-100 bg-white relative text-left group overflow-hidden flex flex-col justify-between shadow-xs transition-shadow duration-300"
                  style={{ minHeight: "190px" }}
                >
                  {/* Absolute Sticker pinned coordinate */}
                  <div className="absolute top-4 right-4 text-3xl animate-pulse select-none filter drop-shadow-[0_2px_4px_rgba(244,63,94,0.1)]">
                    {sig.sticker}
                  </div>

                  {/* Tiny butterfly trail top header */}
                  <div className="flex items-center gap-1 text-[9px] text-pink-400 font-mono tracking-widest uppercase font-extrabold select-none">
                    <Sparkles className="h-3 w-3 text-pink-400" />
                    <span>Memory Stamp</span>
                  </div>

                  <div>
                    {/* Message text bubble content */}
                    <p className="text-zinc-700 font-sans text-sm italic font-medium leading-relaxed select-text mt-3 mb-5 pr-4">
                      "{sig.message}"
                    </p>
                  </div>

                  {/* Stamp bio card info */}
                  <div className="flex items-center gap-2.5 pt-3.5 border-t border-pink-50 overflow-hidden select-none">
                    <div className="p-1 px-1.5 rounded-md bg-pink-50 border border-pink-100 text-[10px] text-pink-600 font-mono uppercase font-bold tracking-wider float-left shrink-0">
                      BCA {sig.sticker}
                    </div>
                    <div className="truncate">
                      <h4 className="text-zinc-800 font-serif text-sm font-bold truncate leading-tight">
                        {sig.name}
                      </h4>
                      <p className="text-[10px] text-pink-500 font-mono tracking-wide mt-0.5 truncate uppercase font-extrabold">
                        {sig.badge}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {signatures.length === 0 && (
          <div className="text-center py-16 border border-dashed border-pink-100 rounded-2xl bg-pink-50/25 mt-10">
            <Award className="h-8 w-8 text-pink-400 mx-auto mb-3 animate-pulse" />
            <p className="text-pink-650 text-sm font-mono uppercase tracking-wide font-bold">The Class Wall is empty.</p>
          </div>
        )}
      </div>
    </section>
  );
}
