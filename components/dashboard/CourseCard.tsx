"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { 
  Code, 
  Rocket, 
  FileCode, 
  Layers, 
  BookOpen, 
  ArrowUpRight 
} from "lucide-react";

interface CourseCardProps {
  id: string;
  title: string;
  progress: number;
  iconName: string;
  key?: string;
}

const iconMap: Record<string, React.ComponentType<any>> = {
  Code: Code,
  Rocket: Rocket,
  FileCode: FileCode,
  Layers: Layers,
  BookOpen: BookOpen,
};

export default function CourseCard({ id, title, progress, iconName }: CourseCardProps) {
  const IconComponent = iconMap[iconName] || BookOpen;
  const [animatedProgress, setAnimatedProgress] = useState(0);

  // Animates the progress bar from 0 to full progress on mount/load
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(progress);
    }, 200);
    return () => clearTimeout(timer);
  }, [progress]);

  return (
    <motion.article
      id={`course-card-${id}`}
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 22
      }}
      className="rounded-2xl border border-[#1e212b] bg-[#0c0d12] p-5 relative overflow-hidden group shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300 flex flex-col justify-between min-h-[180px] noise-overlay premium-border-flash"
    >
      {/* Decorative gradient glowing spot inside the card */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-400/20 via-indigo-500/10 to-transparent blur-[35px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-500/5 to-transparent blur-[25px] pointer-events-none" />

      <div className="relative z-10 flex items-start justify-between">
        {/* Dynamic Lucide Icon with gradient base */}
        <div className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#161824] to-[#0a0c10] border border-[#2a2f42] flex items-center justify-center text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-500/30 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] transition-all duration-300">
          <IconComponent size={20} className="group-hover:scale-110 transition-transform duration-300" />
        </div>
        
        {/* Detail Link decoration */}
        <div className="text-gray-600 group-hover:text-cyan-400 transform translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <ArrowUpRight size={16} />
        </div>
      </div>

      <div className="relative z-10 mt-6">
        {/* Title */}
        <h3 className="font-sans font-extrabold text-sm lg:text-[15px] text-gray-200 group-hover:text-white transition-colors duration-300 mb-4 line-clamp-1">
          {title}
        </h3>

        {/* Progress stats & bar container */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-sans">
            <span className="text-gray-500 font-mono tracking-wider uppercase">Path Progress</span>
            <span className="text-cyan-400 font-black font-mono tracking-tight group-hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)] transition-all duration-300">{animatedProgress}%</span>
          </div>
          
          {/* Progress track */}
          <div className="w-full h-[6px] rounded-full bg-[#111317] overflow-hidden p-[0.5px] border border-white/[0.04]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
              initial={{ width: "0%" }}
              animate={{ width: `${animatedProgress}%` }}
              transition={{
                delay: 0.1,
                duration: 1.2,
                ease: "easeOut"
              }}
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
