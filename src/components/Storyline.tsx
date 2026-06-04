import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Compass, Milestone as MilestoneIcon, Sparkles } from "lucide-react";
import { Milestone } from "../types";

interface StorylineProps {
  milestones: Milestone[];
}

export default function Storyline({ milestones }: StorylineProps) {
  return (
    <section id="storyline-chronicles" className="relative py-24 px-4 sm:px-6 bg-white border-t border-b border-pink-100/60 text-zinc-900 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(244,63,94,0.03)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Editorial Headers */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center select-none">
          <div className="flex items-center gap-2 mb-3 bg-pink-100/60 border border-pink-200 px-4 py-1.5 rounded-full shadow-xs">
            <Compass className="h-4 w-4 text-pink-500 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="text-pink-600 font-mono text-[10px] tracking-[0.25em] uppercase font-bold">Six Semesters Log</span>
            <span className="text-xs">🗺️</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-zinc-850 tracking-tight leading-tight">
            Chronicles of <span className="text-pink-600">Our Classrooms</span>
          </h2>
          <p className="text-zinc-650 text-sm max-w-lg mt-3 font-medium leading-relaxed">
            Our shared journey coordinates from Semester 1 to Semester 6. Relive the academic year shifts, server runs, and core memories with our static timeline.
          </p>
        </div>

        {/* Continuous Timeline Display Track */}
        <div className="relative border-l-2 border-pink-100 ml-4 md:ml-1/2 space-y-12 py-4">
          <AnimatePresence>
            {milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="relative group w-full"
                >
                  {/* Glowing Node Dot */}
                  <div className="absolute -left-[7px] md:left-1/2 md:-translate-x-[7px] top-7 w-3.5 h-3.5 bg-white border-2 border-pink-500 rounded-full group-hover:scale-125 transition-transform duration-300 z-10 shadow-[0_0_8px_rgba(236,72,153,0.3)]" />

                  {/* Positioning Wrapper */}
                  <div className={`pl-8 md:pl-0 w-full md:w-1/2 ${isEven ? "md:pr-12 md:text-right md:ml-auto" : "md:pl-12 md:text-left md:mr-auto md:float-left"}`}>

                    {/* Timeline Date Header Badge */}
                    <div className={`flex items-center gap-2 mb-2.5 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                      <Calendar className="h-3.5 w-3.5 text-pink-400" />
                      <span className="text-pink-600 font-mono text-[10px] tracking-widest uppercase font-extrabold">{milestone.dateStr}</span>
                      <span className="text-pink-200 font-mono text-[10px]">•</span>
                      <span className="text-zinc-500 font-mono text-[10px] tracking-wide font-bold">{milestone.category}</span>
                    </div>

                    {/* Milestone Box Frame */}
                    <div className="p-6 bg-white border border-pink-100 rounded-2xl hover:border-pink-300 hover:bg-[#fffcfd] hover:shadow-md hover:shadow-pink-550/[0.02] transition-all duration-550 text-left relative shadow-xs">
                      <h3 className="text-lg md:text-xl font-serif font-extrabold text-zinc-800 group-hover:text-pink-700 transition-colors mb-3">
                        {milestone.title}
                      </h3>
                      <p className="text-zinc-600 font-sans text-sm leading-relaxed mb-4 font-light long-text">
                        {milestone.description}
                      </p>

                      {milestone.highlightText && (
                        <div className="flex items-center gap-2.5 pt-3.5 border-t border-pink-100/60 select-none">
                          <Sparkles className="h-3 w-3 text-pink-500" />
                          <span className="text-xs italic text-pink-600 font-serif font-bold tracking-wide">{milestone.highlightText}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  {/* Clear float for following element */}
                  <div className="clear-both" />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {milestones.length === 0 && (
          <div className="text-center py-12 border border-dashed border-pink-200 rounded-xl bg-pink-50/20 mt-10">
            <MilestoneIcon className="h-8 w-8 text-pink-400 mx-auto mb-3 animate-bounce" />
            <p className="text-pink-600 text-sm font-mono uppercase tracking-wide font-extrabold">The timeline memories are currently empty.</p>
          </div>
        )}
      </div>
    </section>
  );
}
