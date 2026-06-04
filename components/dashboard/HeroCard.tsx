"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Flame, Star, Sparkles, Trophy } from "lucide-react";

interface HeroCardProps {
  userName?: string;
  streakDays?: number;
}

export default function HeroCard({ userName = "Alex", streakDays = 14 }: HeroCardProps) {
  const [animatedStreak, setAnimatedStreak] = useState(0);

  // Smooth count up animation for streak days
  useEffect(() => {
    let start = 0;
    const end = streakDays;
    if (end === 0) return;
    
    const duration = 1200; // ms
    const increment = end / (duration / 16); // ~60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setAnimatedStreak(end);
      } else {
        setAnimatedStreak(Math.floor(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [streakDays]);

  return (
    <section
      id="hero-bento-tile"
      className="col-span-1 lg:col-span-3 rounded-3xl border border-[#1d1f27] bg-[#0c0d12] p-6 lg:p-8 relative overflow-hidden group shadow-[0_10px_40px_rgba(0,0,0,0.6)] flex flex-col justify-between min-h-[230px] noise-overlay premium-border-flash transition-all duration-300"
    >
      {/* Floating Animated Aurora circles behind the layout */}
      <div className="absolute top-[-50px] right-[-50px] w-80 h-80 rounded-full bg-gradient-to-br from-cyan-500/20 via-indigo-500/10 to-transparent blur-[60px] pointer-events-none group-hover:opacity-100 transition-opacity duration-700 animate-aurora-cyan" />
      <div className="absolute bottom-[-40px] left-[10%] w-72 h-72 rounded-full bg-indigo-600/10 blur-[80px] pointer-events-none animate-aurora-indigo" />

      {/* Hero content top */}
      <div className="relative z-10-item">
        <div className="flex items-center gap-2 px-3 py-1 bg-white/[0.03] border border-white/[0.05] rounded-full w-fit mb-4 backdrop-blur-md">
          <Sparkles className="text-cyan-400 shrink-0 shadow-[0_0_10px_rgba(34,211,238,0.5)] animate-pulse" size={12} />
          <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-cyan-300 font-semibold">
            Frontend Academy • Premium Cohort
          </span>
        </div>
        
        <h1 className="font-sans font-black text-3xl lg:text-5xl tracking-tight text-white mb-2.5 leading-none">
          Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-indigo-300 to-white drop-shadow-[0_2px_10px_rgba(34,211,238,0.15)]">{userName}</span>
        </h1>
        <p className="font-sans text-xs lg:text-[13px] text-gray-400 max-w-lg leading-relaxed">
          You are progressing through your Frontend Architect curriculum at a hyper-efficient pace. Ready to unlock the next system pattern?
        </p>
      </div>

      {/* Hero content bottom (Streak counter) */}
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 mt-6 border-t border-white/[0.06] pt-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-orange-500/20 to-red-600/20 border border-orange-500/35 flex items-center justify-center relative shadow-[0_0_20px_rgba(249,115,22,0.15)] group-hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] transition-shadow duration-300">
            <Flame className="text-orange-500 animate-pulse" size={26} />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-orange-400 animate-ping" />
          </div>
          <div>
            <span className="font-sans font-extrabold text-base lg:text-lg text-white block tracking-tight">
              Daily Learning Streak
            </span>
            <span className="font-sans text-xs text-gray-500 block mt-0.5">
              Keep the streak alive and earn exclusive NFT architect medals.
            </span>
          </div>
        </div>

        <div className="flex flex-col items-end">
          <div className="flex items-baseline gap-1">
            <span className="font-sans font-black text-4xl lg:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-orange-400 via-orange-500 to-red-500 drop-shadow-[0_0_20px_rgba(249,115,22,0.3)] font-black">
              {animatedStreak}
            </span>
            <span className="font-sans font-extrabold text-xs text-orange-400 uppercase tracking-widest">
              days
            </span>
          </div>
          <span className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest block bg-orange-950/20 border border-orange-500/15 rounded-md px-2 py-0.5 mt-1.5 leading-none">
            ⚡ TOP 2% OF ACADEMY
          </span>
        </div>
      </div>
    </section>
  );
}
