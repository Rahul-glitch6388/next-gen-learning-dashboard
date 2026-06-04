"use client";

import React from "react";
import { motion } from "motion/react";
import { 
  FolderGit2, 
  Hourglass, 
  TrendingUp, 
  ArrowUpRight,
  FlameKindling
} from "lucide-react";

interface StatsCardProps {
  totalCourses?: number;
  hoursStudied?: number;
  streakDays?: number;
}

export default function StatsCard({
  totalCourses = 4,
  hoursStudied = 142,
  streakDays = 14,
}: StatsCardProps) {
  const statItems = [
    {
      id: "total-courses",
      label: "Active Courses",
      value: totalCourses,
      suffix: "courses",
      icon: FolderGit2,
      color: "from-cyan-500/20 to-indigo-500/20 border-cyan-500/30",
      iconColor: "text-cyan-400",
      change: "+2 this month",
    },
    {
      id: "hours-studied",
      label: "Hours Studied",
      value: hoursStudied,
      suffix: "hrs",
      icon: Hourglass,
      color: "from-indigo-500/20 to-purple-500/20 border-indigo-500/30",
      iconColor: "text-indigo-400",
      change: "+12.4h vs last week",
    },
    {
      id: "streak",
      label: "Streak Records",
      value: streakDays,
      suffix: "days",
      icon: FlameKindling,
      color: "from-orange-500/20 to-red-600/20 border-orange-500/30",
      iconColor: "text-orange-400",
      change: "Continuous peak",
    },
  ];

  return (
    <motion.section
      id="stats-bento-tile"
      whileHover={{ scale: 1.02 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 22
      }}
      className="col-span-1 rounded-3xl border border-[#1e212b] bg-[#0c0d12] p-5 relative overflow-hidden group shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex flex-col justify-between min-h-[300px] noise-overlay premium-border-flash"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-500/5 blur-[40px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-0 w-36 h-36 bg-cyan-500/5 blur-[40px] pointer-events-none rounded-full" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-4 pb-3 border-b border-white/[0.06]">
        <div>
          <h2 className="font-sans font-extrabold text-sm lg:text-base text-white tracking-tight">Study Analytics</h2>
          <p className="font-sans text-[11px] text-gray-500">Core study metrics & progress rates</p>
        </div>
        <TrendingUp className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]" size={16} />
      </div>

      {/* Stats List */}
      <div id="stats-entries-container" className="relative z-10 flex-grow flex flex-col justify-around gap-4">
        {statItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              id={`stat-row-${item.id}`}
              className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors duration-300 group/item"
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${item.color} border flex items-center justify-center shrink-0`}>
                  <Icon className={`${item.iconColor} group-hover/item:scale-110 transition-transform duration-300`} size={16} />
                </div>
                <div>
                  <span className="font-sans text-[10px] font-bold text-gray-500 uppercase tracking-widest block leading-none">
                    {item.label}
                  </span>
                  <span className="font-mono text-[9px] text-gray-400 block mt-1.5 leading-none">
                    {item.change}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="font-sans font-black text-base lg:text-lg text-white block">
                  {item.value} <span className="text-[10px] font-normal text-gray-500 capitalize">{item.suffix}</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
