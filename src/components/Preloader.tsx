import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, GraduationCap } from "lucide-react";

interface PreloaderProps {
  onComplete: (enableAudio: boolean) => void;
}

const NARRATIVE_SENTENCES = [
  "Every lecture draws to an end...",
  "...but the lessons write themselves into who we become.",
  "To the late-night debugger, the chalk dust, and the endless patience.",
  "This is a sanctuary of our shared years, dedicated to you."
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [index, setIndex] = useState(0);
  const [complete, setComplete] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Cycle storytelling text
  useEffect(() => {
    if (index < NARRATIVE_SENTENCES.length - 1) {
      const timer = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 2400);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setComplete(true);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [index]);

  // Fake simulated sophisticated module loading progress
  useEffect(() => {
    const start = Date.now();
    const duration = 7500; // 7.5 seconds matching text cycle
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min((elapsed / duration) * 100, 100);
      setLoadingProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handleEnter = (withAudio: boolean) => {
    onComplete(withAudio);
  };

  return (
    <motion.div
      id="preloader-overlay"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-pink-50 text-zinc-900 overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Background Ambient Stars/Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.08)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-400/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-400/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Constellations */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none text-pink-300">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <line x1="10%" y1="20%" x2="30%" y2="40%" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="30%" y1="40%" x2="50%" y2="30%" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="50%" y1="30%" x2="70%" y2="60%" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="70%" y1="60%" x2="90%" y2="45%" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="10%" cy="20%" r="3" fill="currentColor" />
          <circle cx="30%" cy="40%" r="4" fill="currentColor" />
          <circle cx="50%" cy="30%" r="3" fill="currentColor" />
          <circle cx="70%" cy="60%" r="4" fill="currentColor" />
          <circle cx="90%" cy="45%" r="3" fill="currentColor" />
        </svg>
      </div>

      <div className="relative max-w-2xl px-6 text-center flex flex-col items-center">
        {/* Animated Icon */}
        <motion.div
          id="preloader-cap-container"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-8 p-4 bg-white/80 rounded-full border border-pink-200/50 shadow-md shadow-pink-150 backdrop-blur-md"
        >
          <GraduationCap className="h-8 w-8 text-pink-500 animate-pulse" />
        </motion.div>

        {/* Narrative Scrolling Lines */}
        <div className="h-32 flex items-center justify-center mb-10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -25, opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-zinc-700 text-xl md:text-2xl font-serif leading-relaxed tracking-wide italic px-4 select-none"
            >
              "{NARRATIVE_SENTENCES[index]}"
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Action Button Reveal vs Loading Progress */}
        <div className="h-28 flex flex-col items-center justify-center w-full">
          {!complete ? (
            <div id="preloader-progress-box" className="w-64 flex flex-col items-center">
              <div className="w-full bg-pink-100/50 h-1 rounded-full overflow-hidden border border-pink-200/20">
                <motion.div
                  className="bg-gradient-to-r from-pink-500 to-rose-400 h-full"
                  animate={{ width: `${loadingProgress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-pink-500 font-bold mt-3 select-none">
                Restoring student memories... {Math.round(loadingProgress)}%
              </span>
            </div>
          ) : (
            <motion.div
              id="preload-welcome-actions"
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col md:flex-row gap-4 items-center justify-center w-full"
            >
              <button
                id="btn-preload-single"
                onClick={() => handleEnter(false)}
                className="group relative flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white font-bold rounded-full cursor-pointer hover:shadow-[0_0_25px_rgba(244,63,94,0.4)] transition-all duration-300 hover:scale-105 active:scale-95 text-sm sm:text-base tracking-wide"
              >
                <span>🌸 Open Milagres BCA Scrapbook 🦋</span>
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-100 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-200"></span>
                </span>
              </button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Outer humble vintage frame lines */}
      <div className="absolute inset-4 border border-pink-200/20 pointer-events-none rounded-lg" />
      <div className="absolute inset-6 border border-pink-200/10 pointer-events-none rounded-md" />
    </motion.div>
  );
}
