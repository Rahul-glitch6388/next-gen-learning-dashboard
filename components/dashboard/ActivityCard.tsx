"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Calendar, HelpCircle } from "lucide-react";
import { ActivityDay } from "../../types/course";

// Generate clean mock learning activity data for the last 15 weeks (15 columns x 7 days = 105 cells)
// Days of week: Mon, Tue, Wed, Thu, Fri, Sat, Sun
const DAYS_OF_WEEK = ["Mon", "Wed", "Fri"];

const generateMockActivity = (): ActivityDay[] => {
  const data: ActivityDay[] = [];
  const baseDate = new Date();
  baseDate.setDate(baseDate.getDate() - 105);

  const intensities = [0, 0, 0, 1, 1, 1, 2, 2, 3, 3, 4]; // weights

  for (let i = 0; i < 112; i++) {
    const dateCopy = new Date(baseDate);
    dateCopy.setDate(baseDate.getDate() + i);
    const dateStr = dateCopy.toISOString().split("T")[0];
    // deterministic but pseudo-random weights based on dates
    const index = (dateCopy.getDate() * (dateCopy.getMonth() + 1)) % intensities.length;
    data.push({
      date: dateStr,
      count: intensities[index],
    });
  }
  return data;
};

export default function ActivityCard() {
  const [activityData] = useState<ActivityDay[]>(generateMockActivity());
  const [hoveredCell, setHoveredCell] = useState<{ date: string; level: number } | null>(null);

  // Map intensity count to tailwind glow colors
  // Level 0: empty
  // Level 1: light cyan/blue
  // Level 2: medium
  // Level 3: glowing indigo
  // Level 4: brilliant cyan/indigo gradient
  const getCellColor = (level: number) => {
    switch (level) {
      case 1:
        return "bg-cyan-950/50 border border-cyan-500/20";
      case 2:
        return "bg-cyan-800/60 border border-cyan-400/30";
      case 3:
        return "bg-indigo-650/80 border border-indigo-400/40 shadow-[0_0_10px_rgba(99,102,241,0.25)]";
      case 4:
        return "bg-gradient-to-tr from-cyan-400 to-indigo-500 border border-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.5)]";
      case 0:
      default:
        return "bg-[#0f1115] border border-white/[0.04] hover:border-gray-500/30";
    }
  };

  const getIntensityLabel = (level: number) => {
    switch (level) {
      case 1: return "1 hr studied";
      case 2: return "2-3 hrs studied";
      case 3: return "4-5 hrs studied";
      case 4: return "🔥 6+ hrs total flow state";
      case 0:
      default: return "No learning sessions";
    }
  };

  // Group our 112 days into 16 weeks (columns)
  const columns: ActivityDay[][] = [];
  for (let i = 0; i < activityData.length; i += 7) {
    columns.push(activityData.slice(i, i + 7));
  }

  return (
    <motion.section
      id="activity-bento-tile"
      whileHover={{ scale: 1.01 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 22
      }}
      className="col-span-1 lg:col-span-2 rounded-3xl border border-[#1e212b] bg-[#0c0d12] p-6 relative overflow-hidden group shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex flex-col justify-between min-h-[300px] noise-overlay premium-border-flash"
    >
      {/* Decorative background gradients */}
      <div className="absolute top-[-50px] right-[-50px] w-64 h-64 rounded-full bg-cyan-500/5 blur-[50px] pointer-events-none group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-[-50px] left-[-30px] w-64 h-64 rounded-full bg-indigo-500/5 blur-[50px] pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400/10 to-indigo-400/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.15)]">
            <Calendar size={16} />
          </div>
          <div>
            <h2 className="font-sans font-extrabold text-sm lg:text-base text-white tracking-tight">Daily Learning Activity</h2>
            <p className="font-sans text-[11px] text-gray-500">Your consistent progress spectrum</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1.5 bg-[#12141a] px-2.5 py-1 rounded-lg border border-white/[0.04]">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[8px] text-cyan-400 font-bold uppercase tracking-[0.1em]">LIVE RECORDERS</span>
        </div>
      </div>

      {/* Interactive Tooltip status */}
      <div className="relative z-10 h-8 flex items-center justify-start py-1">
        {hoveredCell ? (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-mono text-cyan-400 flex items-center gap-2 font-semibold"
          >
            <span className="inline-block w-2.5 h-2.5 rounded-sm bg-gradient-to-tr from-cyan-400 to-indigo-500 shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
            <span>{hoveredCell.date}: </span>
            <span className="font-sans text-gray-200">{getIntensityLabel(hoveredCell.level)}</span>
          </motion.div>
        ) : (
          <span className="text-xs font-mono text-gray-500 block">
            Hover over cells to review activity blocks
          </span>
        )}
      </div>

      {/* Grid Container */}
      <div id="activity-graph-container" className="relative z-10 flex-1 flex items-center overflow-x-auto py-2 scrollbar-none">
        <div className="flex gap-1.5 min-w-max mx-auto lg:mx-0">
          
          {/* Day Labels */}
          <div className="flex flex-col justify-between text-[10px] font-mono text-gray-600 pr-2 pt-1 pb-1 select-none">
            <span>M</span>
            <span>W</span>
            <span>F</span>
          </div>

          {/* Weeks Columns */}
          {columns.map((week, wIndex) => (
            <div key={wIndex} className="flex flex-col gap-1.5">
              {week.map((day, dIndex) => (
                <motion.div
                  key={dIndex}
                  className={`w-3.5 h-3.5 rounded-sm cursor-pointer transition-all duration-150 relative shrink-0 ${getCellColor(day.count)}`}
                  whileHover={{ scale: 1.3, zIndex: 10, borderColor: "rgba(34,211,238,0.9)" }}
                  onMouseEnter={() => setHoveredCell({ date: day.date, level: day.count })}
                  onMouseLeave={() => setHoveredCell(null)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Graph Legend Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/[0.06] pt-4 mt-2">
        <span className="font-sans text-[10px] text-gray-500">105-day study spectrum</span>
        <div className="flex items-center gap-1.5">
          <span className="font-sans text-[10px] text-gray-500 mr-1 select-none">Less</span>
          <div className="w-2.5 h-2.5 rounded-sm bg-[#0f1115] border border-white/[0.04]" />
          <div className="w-2.5 h-2.5 rounded-sm bg-cyan-950/50 border border-cyan-500/20" />
          <div className="w-2.5 h-2.5 rounded-sm bg-cyan-800/60 border border-cyan-400/30" />
          <div className="w-2.5 h-2.5 rounded-sm bg-indigo-650/80 border border-indigo-450/40" />
          <div className="w-2.5 h-2.5 rounded-sm bg-gradient-to-tr from-cyan-400 to-indigo-500 border border-cyan-300" />
          <span className="font-sans text-[10px] text-gray-500 ml-1 select-none">More</span>
        </div>
      </div>
    </motion.section>
  );
}
