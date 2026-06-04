import React, { useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Sparkles, MessageSquare, ChevronDown } from "lucide-react";

interface HeroProps {
  initialAudioEnabled: boolean;
}

export default function Hero({ initialAudioEnabled }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Canvas floating memory dust of chalk particles and glowing stars
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || 600;
    };

    window.addEventListener("resize", handleResize);

    // Elegant amber and cream chalk particle definitions
    const particleCount = 45;
    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
      pulseDirection: number;
    }> = [];

    const colors = [
      "rgba(244, 63, 94, 0.25)",   // Rose
      "rgba(236, 72, 153, 0.20)",   // Pink
      "rgba(251, 113, 133, 0.20)",  // Light Rose
      "rgba(253, 242, 248, 0.25)"   // Pink White
    ];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: -Math.random() * 0.4 - 0.1, // Floating upwards slowly like light heat/dust/dreams
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.4 + 0.3,
        pulseDirection: Math.random() > 0.5 ? 0.005 : -0.005
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 4;
        ctx.fill();

        // Update Position
        p.x += p.speedX;
        p.y += p.speedY;

        // Pulse Alpha
        p.alpha += p.pulseDirection;
        if (p.alpha > 0.85 || p.alpha < 0.25) {
          p.pulseDirection = -p.pulseDirection;
        }

        // Bound resets (loop floating from top/bottom/sides)
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10 || p.x > width + 10) {
          p.x = Math.random() * width;
        }
      });

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section
      id="hero-perspective"
      className="relative min-h-[92vh] flex flex-col justify-between items-center px-4 sm:px-6 py-8 sm:py-16 text-zinc-900 overflow-hidden bg-white"
    >
      {/* Background Canvas particle mesh */}
      <div className="absolute inset-0 z-0 opacity-80 select-none pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Golden/pink spotlight vignette */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] aspect-square bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.06)_0%,transparent_65%)] pointer-events-none z-0" />

      {/* Responsive Header Badges in normal flow to prevent overlapping */}
      <div className="w-full px-4 flex flex-col sm:flex-row gap-2.5 sm:gap-3 items-center justify-between z-20 pointer-events-none select-none max-w-6xl mx-auto mb-6 sm:mb-0 relative">
        <div className="flex items-center gap-2 bg-white/95 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-pink-100 shadow-xs">
          <span className="text-sm">🏫</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-pink-600 font-bold">Milagres Kallianpur</span>
        </div>
        <div className="flex items-center gap-2 bg-pink-50/95 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-pink-200 shadow-xs">
          <span className="text-xs">💻</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600 font-extrabold">{`{ batch: "2023-26" }`}</span>
          <span className="text-xs">💖</span>
        </div>
      </div>

      {/* Hero Core Content - dynamically centered between header and bottom */}
      <div className="relative z-10 max-w-4xl text-center flex flex-col items-center my-auto py-2 sm:py-6">
        {/* Cinematic Subtitle */}
        <motion.div
          id="hero-tagline-container"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2 }}
          className="mb-5 sm:mb-6 flex items-center justify-center gap-2 bg-pink-100/60 border border-pink-200 px-4 py-1.5 rounded-full shadow-sm animate-heart-pulse"
        >
          <span className="text-sm">🦋</span>
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.25em] font-mono text-pink-600 font-bold text-center">
            A Scrapbook of Complete Love & Thanks
          </span>
          <span className="text-sm">💖</span>
        </motion.div>

        {/* Cinematic Display Headline */}
        <motion.h1
          id="hero-headline"
          initial={{ opacity: 0, filter: "blur(4px)", y: 25 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-5xl lg:text-7xl font-serif leading-[1.15] sm:leading-[1.125] text-zinc-800 font-extrabold tracking-tight max-w-3xl mb-6 sm:mb-8"
        >
          <span className="text-pink-500 animate-pulse inline-block mr-2 scale-75 sm:scale-100">🦋</span>
          Our Milagres <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-500 to-rose-400">BCA Journey</span> of Complete Love.
          <span className="text-rose-500 animate-heart-pulse inline-block ml-2 scale-75 sm:scale-100">❤️</span>
        </motion.h1>

        {/* Emotionally grounding summary block */}
        <motion.p
          id="hero-editorial-desc"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.7 }}
          className="text-pink-950 font-sans text-xs sm:text-lg leading-relaxed max-w-2xl long-text mb-8 sm:mb-12 font-medium"
        >
          Dedicated to our 5 beloved advisors of **Milagres College Kallianpur (Batch 2023-26)**: HOD Sushma Mam, Shubhalata Mam, Shravana Mam, Aditi Mam, and Shemon Mam. Across 3 wonderful years and 6 semesters, you mentored our code, compiled our dreams, and gave us wings. Here is our interactive memory wall!
        </motion.p>

        {/* Decorative Compass Lines and Scroll Indicator */}
        <motion.div
          id="hero-scroll-prompt"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1.2 }}
          className="flex flex-col items-center gap-3 sm:gap-4 select-none cursor-pointer"
          onClick={() => {
            document.getElementById("storyline-chronicles")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <div className="w-[1px] h-8 sm:h-12 bg-gradient-to-b from-pink-400/50 to-transparent animate-pulse" />
          <div className="flex items-center gap-1.5 text-zinc-400 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.3em] hover:text-pink-600 transition-colors">
            <span>Scroll to Enter the Journey</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce text-pink-500/60" />
          </div>
        </motion.div>
      </div>

      {/* Corner Vintage Grid lines */}
      <div className="absolute top-12 left-12 w-20 h-20 border-t border-l border-pink-100 rounded-tl-md pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-20 h-20 border-b border-r border-pink-100 rounded-br-md pointer-events-none" />
    </section>
  );
}
