import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { GraduationCap, Heart, Code2 } from "lucide-react";

import {
  CONSTANT_LECTURERS,
  CONSTANT_MILESTONES,
  CONSTANT_PHOTOS,
  CONSTANT_SIGNATURES,
  COLLEGE_NAME,
  BATCH_NAME,
  SPECIALTERMS
} from "./constants";

import Preloader from "./components/Preloader";
import Hero from "./components/Hero";
import Storyline from "./components/Storyline";
import PhotoCanvas from "./components/PhotoCanvas";
import MessagesHub from "./components/MessagesHub";
import YearbookSignatures from "./components/YearbookSignatures";
import FloatingCritters from "./components/FloatingCritters";

export default function App() {
  const [isPreloaded, setIsPreloaded] = useState(false);

  const handlePreloaderComplete = () => {
    setIsPreloaded(true);
  };

  return (
    <div id="tribute-root-wrapper" className="min-h-screen bg-pink-50/5 text-zinc-900 font-sans selection:bg-pink-500/10 selection:text-pink-600 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!isPreloaded ? (
          <Preloader onComplete={handlePreloaderComplete} />
        ) : (
          <motion.div
            key="main-app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className="flex flex-col relative w-full"
          >
            {/* Interactive butterflies and hearts particle stream */}
            <FloatingCritters />

            {/* Elegant Global Mesh Gradients background */}
            <div className="absolute top-0 inset-x-0 h-[1000px] bg-[radial-gradient(circle_at_top,rgba(244,63,94,0.08)_0%,transparent_60%)] pointer-events-none select-none z-0" />
            <div className="absolute bottom-0 inset-x-0 h-[1000px] bg-[radial-gradient(circle_at_bottom,rgba(251,113,133,0.05)_0%,transparent_60%)] pointer-events-none select-none z-0" />

            {/* Cinematic Hero Header */}
            <main className="flex-grow">
              <Hero initialAudioEnabled={false} />

              {/* Special emotional banner */}
              <section className="bg-pink-100/30 border-t border-b border-pink-100 py-6 px-4 text-center">
                <div className="max-w-4xl mx-auto flex items-center justify-center gap-2">
                  <span className="text-xl animate-pulse">🦋</span>
                  <p className="text-pink-900 text-xs sm:text-sm font-semibold tracking-wide leading-relaxed">
                    "{SPECIALTERMS}"
                  </p>
                  <span className="text-xl animate-pulse">💖</span>
                </div>
              </section>

              {/* The Storytelling Journey Milestones */}
              <Storyline milestones={CONSTANT_MILESTONES} />

              {/* Polaroid Memory Canvas Grid */}
              <PhotoCanvas photos={CONSTANT_PHOTOS} />

              {/* Tribute Letters stationery Hub */}
              <MessagesHub lecturers={CONSTANT_LECTURERS} />

              {/* Sticky Note Signatures Board */}
              <YearbookSignatures signatures={CONSTANT_SIGNATURES} />
            </main>

            {/* Emotional Polish Elegant Footer */}
            <footer id="tribute-editorial-footer" className="relative border-t border-pink-100 bg-white/90 backdrop-blur-xs py-16 px-6 text-center overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-[1px] bg-gradient-to-r from-transparent via-pink-400/30 to-transparent" />

              <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
                {/* Visual Seal Emblem */}
                <div className="p-3 bg-pink-50 border border-pink-100 rounded-full mb-6 shadow-xs">
                  <GraduationCap className="h-6 w-6 text-pink-500" />
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-zinc-850 font-bold tracking-tight">
                  {COLLEGE_NAME}
                </h3>
                <p className="text-pink-605 font-mono text-xs uppercase tracking-widest mt-2 max-w-md font-extrabold">
                  {BATCH_NAME} • Sayonara Tribute
                </p>

                <p className="text-zinc-600 text-sm max-w-lg mt-4 leading-relaxed italic font-serif">
                  "Every program we compile, every code bracket we write in life, will always have a trace of your teachings. Thank you, our beloved lecturers!"
                </p>

                <div className="flex items-center gap-1 mt-12 text-zinc-400 text-[10px] uppercase font-mono tracking-widest">
                  <Code2 className="h-4.5 w-4.5 text-pink-405" />
                  <span>Interactive Memory Board • Secured Batch Compilation 2026</span>
                </div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
