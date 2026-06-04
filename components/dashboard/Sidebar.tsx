"use client";

import React from "react";
import { motion } from "motion/react";
import { 
  LayoutDashboard, 
  GraduationCap, 
  TrendingUp, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Menu,
  X
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "courses", label: "Courses", icon: GraduationCap },
  { id: "progress", label: "Progress", icon: TrendingUp },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({
  activeTab,
  setActiveTab,
  isCollapsed,
  setIsCollapsed,
}: SidebarProps) {
  return (
    <>
      {/* DESKTOP & TABLET SIDEBAR (hidden on mobile < 768px) */}
      <aside
        id="desktop-sidebar"
        className={`hidden md:flex flex-col border-r border-[#191b22] bg-[#08090c]/90 backdrop-blur-2xl transition-all duration-300 h-screen sticky top-0 ${
          isCollapsed ? "w-20" : "w-64"
        } relative z-30 noise-overlay`}
      >
        {/* Brand / Logo */}
        <div className="p-6 flex items-center justify-between border-b border-[#181a20] h-20">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all duration-300 transform hover:scale-105">
                N
              </div>
              <span className="font-sans font-extrabold text-xs tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-gray-500 uppercase">
                Next-Gen
              </span>
            </motion.div>
          )}

          {isCollapsed && (
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white mx-auto shadow-[0_0_20px_rgba(34,211,238,0.4)]">
              N
            </div>
          )}

          {/* Toggle Button */}
          <button
            id="sidebar-toggle-btn"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="absolute -right-3 top-24 w-6 h-6 rounded-full bg-[#0d0e12] border border-[#1e2029] flex items-center justify-center text-gray-500 hover:text-cyan-400 transition-all cursor-pointer shadow-xl hidden lg:flex hover:shadow-[0_0_10px_rgba(34,211,238,0.3)] hover:scale-110"
            aria-label="Toggle Sidebar"
          >
            {isCollapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
          </button>
        </div>

        {/* Navigation list */}
        <nav id="desktop-nav" className="flex-1 px-4 py-6 space-y-2.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-sans font-medium transition-all duration-300 cursor-pointer relative ${
                  isActive ? "text-white font-semibold" : "text-gray-400 hover:text-gray-100 hover:bg-white/[0.02]"
                }`}
              >
                {/* Active Highlight (layoutId animation) */}
                {isActive && (
                  <motion.div
                    layoutId="active-nav-highlight"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-indigo-500/5 to-transparent border-l-[3px] border-cyan-400 rounded-xl"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 22,
                    }}
                  />
                )}

                <div className="relative z-10 flex items-center gap-4 w-full">
                  <Icon
                    size={18}
                    className={`transition-all duration-300 shrink-0 ${
                      isActive ? "text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)] scale-110" : "text-gray-400 group-hover:text-gray-200"
                    }`}
                  />
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="truncate text-left text-[13px] tracking-wide"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Footer info (User Profile) */}
        <div id="sidebar-footer" className="p-4 border-t border-[#181a20] flex items-center gap-3 bg-[#06070a]/50">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-600 p-[1.5px] shrink-0 shadow-[0_0_10px_rgba(34,211,238,0.2)]">
            <div className="w-full h-full rounded-full bg-[#08090c] flex items-center justify-center font-bold text-xs text-cyan-300">
              AM
            </div>
          </div>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 min-w-0"
            >
              <h4 className="font-sans font-bold text-[12px] text-white truncate leading-none mb-0.5">Alex Mercer</h4>
              <p className="font-mono text-[9px] text-gray-500 truncate">mercer@alex.design</p>
            </motion.div>
          )}
        </div>
      </aside>

      {/* MOBILE BOTTOM NAVIGATION (visible on mobile < 768px) */}
      <nav
        id="mobile-nav"
        className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#0b0c0e]/90 border-t border-[#1e2025] backdrop-blur-lg flex items-center justify-around px-4 z-40"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`mobile-nav-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center w-16 h-full font-sans transition-colors cursor-pointer relative ${
                isActive ? "text-cyan-400" : "text-gray-500"
              }`}
            >
              <Icon size={20} className={isActive ? "drop-shadow-[0_0_6px_rgba(34,211,238,0.4)]" : ""} />
              <span className="text-[10px] mt-1 font-sans font-medium">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-dot"
                  className="absolute bottom-1 w-1 h-1 rounded-full bg-cyan-400"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                />
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
}
