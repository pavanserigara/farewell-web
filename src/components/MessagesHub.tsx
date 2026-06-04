import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, GraduationCap, Mail, Terminal, TerminalSquare, ChevronDown, ChevronUp } from "lucide-react";
import { Lecturer } from "../types";

interface MessagesHubProps {
  lecturers: Lecturer[];
}

export default function MessagesHub({ lecturers }: MessagesHubProps) {
  const [selectedId, setSelectedId] = useState<string | null>(lecturers[0]?.id || null);

  const handleToggleLecturer = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="messages-hub" className="relative py-16 px-4 sm:px-6 bg-[#fff6f7]/25 text-zinc-900 overflow-hidden">
      {/* Background ambient glowing shapes */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-pink-300/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-3 bg-pink-100/60 border border-pink-200 px-4 py-1.5 rounded-full shadow-xs select-none">
            <Mail className="h-4 w-4 text-pink-600 animate-pulse" />
            <span className="text-pink-600 font-mono text-[10px] tracking-[0.25em] uppercase font-extrabold">Dear Beloved Teachers</span>
            <span className="text-sm">💌</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-zinc-850 tracking-tight leading-tight">
            Our 3-Year <span className="text-pink-600 italic">Love Letters</span>
          </h2>
          <p className="text-zinc-650 text-xs sm:text-sm mt-3 font-medium leading-relaxed">
            We survived 6 busy semesters, but your classes were our comforting harbor. Every mentor is listed below—tap any teacher's bar to read our sweet batch tribute!
          </p>
        </div>

        {/* Compact, mobile-friendly vertical accordion list */}
        <div id="messages-accordion-stack" className="space-y-4">
          {lecturers.map((lecturer) => {
            const isSelected = lecturer.id === selectedId;
            const isBeginningTeacher = lecturer.id === "sushma_mam" || lecturer.id === "shubhalata_mam";

            return (
              <div
                key={lecturer.id}
                className={`border rounded-2xl bg-white overflow-hidden transition-all duration-300 ${
                  isSelected
                    ? "border-pink-300 shadow-[0_12px_30px_rgba(244,63,94,0.08)] scale-[1.01]"
                    : "border-pink-100/70 hover:border-pink-200 shadow-xs"
                }`}
              >
                {/* Header Toggle Button ("one below another" list) */}
                <button
                  onClick={() => handleToggleLecturer(lecturer.id)}
                  className={`w-full flex items-center justify-between text-left p-4 sm:p-5 cursor-pointer select-none transition-colors ${
                    isSelected ? "bg-pink-50/25" : "hover:bg-pink-50/10"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative shrink-0">
                      <img
                        src={lecturer.avatar}
                        alt={lecturer.name}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-full object-cover border border-pink-100"
                      />
                      <div className="absolute -bottom-1 -right-1 bg-pink-500 text-white text-[9px] w-4.5 h-4.5 flex items-center justify-center rounded-full shadow-xs">
                        {isBeginningTeacher ? "⭐" : "❤️"}
                      </div>
                    </div>

                    <div className="min-w-0">
                      <h4 className={`text-base font-bold font-serif transition-colors leading-tight ${
                        isSelected ? "text-pink-600" : "text-zinc-850"
                      }`}>
                        {lecturer.name}
                      </h4>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-pink-500 mt-1 font-bold truncate">
                        {lecturer.relationship || "Milagres Faculty"}
                      </p>
                    </div>
                  </div>

                  {/* Right hand caret and indicators */}
                  <div className="flex items-center gap-3 pl-2 shrink-0">
                    <span className="hidden sm:inline-block text-[10px] uppercase font-mono tracking-widest text-zinc-400 font-bold">
                      {isSelected ? "TAP TO CLOSE" : "TAP TO READ"}
                    </span>
                    <div className={`p-1.5 rounded-full transition-colors ${
                      isSelected ? "bg-pink-100 text-pink-600" : "bg-zinc-50 text-zinc-400"
                    }`}>
                      {isSelected ? (
                        <ChevronUp className="h-4 w-4 shrink-0" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0" />
                      )}
                    </div>
                  </div>
                </button>

                {/* Expandable Stationery Letter Details */}
                <AnimatePresence initial={false}>
                  {isSelected && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="p-4 sm:p-8 border-t border-pink-100/60 bg-white relative overflow-hidden text-left">
                        {/* Grid overlay for code theme style */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(244,63,94,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(244,63,94,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

                        {/* Stamp Sticker - Cute envelope element */}
                        <div className="absolute top-6 right-6 hidden md:flex flex-col items-center p-2 border border-dashed border-pink-200 rounded-md select-none rotate-6 bg-pink-50/15">
                          <GraduationCap className="h-5 w-5 text-pink-400" />
                          <span className="text-[6px] font-mono tracking-widest text-pink-500 mt-1 uppercase font-extrabold">BCA MILAGRES</span>
                        </div>

                        {/* Lecturer title badge */}
                        <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50/80 border border-rose-100/60 rounded-lg text-[10px] font-mono text-rose-600 font-extrabold uppercase select-none">
                          <TerminalSquare className="h-3 w-3" />
                          <span>{lecturer.title}</span>
                        </div>

                        {/* Interactive classroom code signature quote */}
                        <div className="bg-zinc-900 text-zinc-100 font-mono px-4 py-3.5 rounded-xl mb-5 text-[11px] sm:text-xs shadow-inner select-none relative max-w-2xl">
                          <div className="absolute top-2.5 right-3 flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          </div>
                          <p className="text-pink-300 mb-1.5 font-bold">{`// Favorite classroom quote:`}</p>
                          <p className="text-white italic tracking-wide pl-2 pr-4">{lecturer.quote}</p>
                        </div>

                        {/* Compact readable text body */}
                        <div className="prose max-w-none text-left mb-5">
                          <p className="text-[9px] font-mono uppercase tracking-widest font-extrabold text-pink-500 select-none flex items-center gap-1 mb-2.5">
                            <Terminal className="h-3.5 w-3.5 text-pink-500" />
                            <span>Dear {lecturer.name},</span>
                          </p>
                          <p className="font-serif text-sm sm:text-base text-zinc-700 leading-relaxed italic pl-1 indent-6 whitespace-pre-line">
                            {lecturer.tributeLetter}
                          </p>
                        </div>

                        {/* Stamp seal of validation */}
                        <div className="flex justify-between items-center text-[9px] font-mono text-zinc-400 border-t border-zinc-100 pt-4 mt-2 select-none font-bold">
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3 text-pink-500 animate-heart-pulse inline" />
                            <span>COMPILED WITH PURE RESPECT</span>
                          </span>
                          <span>CLASS OF 2023-26</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
