import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Library, RefreshCw, Layers } from "lucide-react";
import { Course } from "../types/course";
import Sidebar from "../components/dashboard/Sidebar";
import HeroCard from "../components/dashboard/HeroCard";
import CourseCard from "../components/dashboard/CourseCard";
import ActivityCard from "../components/dashboard/ActivityCard";
import StatsCard from "../components/dashboard/StatsCard";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Fetch courses from server-side Express API
  const fetchCourses = async () => {
    setIsLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/courses");
      if (!res.ok) {
        let errMsg = `Failed to fetch: ${res.statusText}`;
        try {
          const errData = await res.json();
          if (errData && errData.error) {
            errMsg = errData.error;
          }
        } catch (_) {}
        throw new Error(errMsg);
      }
      const data = await res.json();
      setCourses(data.courses || []);
      setIsFallback(data.isFallback || false);
      setErrorMsg(data.error || "");
    } catch (err: any) {
      console.error("Vite frontend fetch error:", err);
      // If there is an actual network or DB query failure on the configured connection,
      // empty the courses and flag the error clearly.
      // If it's just missing credentials, show standard empty/mock data and the silver banner.
      setCourses([]);
      setIsFallback(false);
      setErrorMsg(err?.message || "Failed to establish secure link to database.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Framer Motion staggered animation helpers
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15
      }
    },
  };

  return (
    <div className="flex bg-[#050608] text-white min-h-screen relative font-sans overflow-x-hidden selection:bg-cyan-500/30 selection:text-white noise-overlay">
      {/* Dynamic premium ambient backdrop rotating aurora waves */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-25%] left-[-20%] w-[80%] h-[80%] rounded-full bg-cyan-500/[0.04] blur-[150px] animate-aurora-cyan" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] rounded-full bg-indigo-500/[0.05] blur-[140px] animate-aurora-indigo" />
        <div className="absolute top-[30%] right-[-20%] w-[60%] h-[60%] rounded-full bg-purple-500/[0.03] blur-[130px] animate-aurora-purple" />
      </div>
      
      {/* Flexible Sidebar component */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      {/* Main viewport area */}
      <main className="flex-grow flex flex-col relative z-10 p-4 sm:p-6 lg:p-8 pb-24 md:pb-8 w-full max-w-7xl mx-auto overflow-y-auto">
        
        {/* Navigation Tab routing controller */}
        <AnimatePresence mode="wait">
          {activeTab === "dashboard" && (
            <motion.div
              key="dashboard"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="space-y-6"
            >
              {isFallback && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 bg-indigo-950/25 border border-indigo-500/20 rounded-2xl text-[11px] text-indigo-300 font-mono shadow-[0_4px_20px_rgba(99,102,241,0.08)] backdrop-blur-md"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles size={13} className="text-indigo-400 animate-pulse shrink-0" />
                    <span>Using local sandbox database. Connect live Supabase in <code>.env</code> file.</span>
                  </div>
                  <button 
                    onClick={fetchCourses}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0e1017] hover:bg-[#161824] border border-indigo-500/30 transition-all uppercase text-[9px] font-bold tracking-wider cursor-pointer text-cyan-400"
                  >
                    <RefreshCw size={10} />
                    Sync
                  </button>
                </motion.div>
              )}

              {errorMsg && !isFallback && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 bg-red-950/20 border border-red-500/20 rounded-2xl text-[11px] text-red-300 font-mono shadow-[0_4px_20px_rgba(239,68,68,0.08)] backdrop-blur-md"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-red-400 animate-pulse shrink-0 font-bold">⚠️</span>
                    <span>Database Error: {errorMsg}</span>
                  </div>
                  <button 
                    onClick={fetchCourses}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#140d0e] hover:bg-[#1e1113] border border-red-500/30 transition-all uppercase text-[9px] font-bold tracking-wider cursor-pointer text-red-400 font-bold"
                  >
                    <RefreshCw size={10} />
                    Retry Connection
                  </button>
                </motion.div>
              )}

              {/* Bento grid architecture */}
              <div id="bento-grid-dashboard" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Hero Card Span-3 */}
                <motion.div variants={itemVariants} className="col-span-1 md:col-span-2 lg:col-span-3">
                  <HeroCard userName="Alex Mercer" streakDays={14} />
                </motion.div>

                {/* Course section headers */}
                <motion.div 
                  variants={itemVariants} 
                  className="col-span-1 md:col-span-2 lg:col-span-3 flex items-center justify-between mt-2"
                >
                  <div className="flex items-center gap-2">
                    <Library size={16} className="text-cyan-400" />
                    <h2 className="font-sans font-extrabold text-base lg:text-lg text-white tracking-tight">Active Curriculum Paths</h2>
                  </div>
                  <div className="font-mono text-[9px] tracking-widest text-cyan-400 uppercase bg-[#090a0d] px-2.5 py-1 rounded-lg border border-[#1e2029]">
                    {isLoading ? "Fetching..." : `${courses.length} Standard Paths`}
                  </div>
                </motion.div>

                {/* Skeletons or Course Cards */}
                {isLoading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="h-44 rounded-2xl bg-[#0c0d12] border border-white/[0.03] p-5 animate-pulse flex flex-col justify-between"
                    >
                      <div className="w-11 h-11 bg-white/[0.02] rounded-xl" />
                      <div className="space-y-3">
                        <div className="h-4 w-40 bg-white/[0.02] rounded-lg" />
                        <div className="h-1.5 w-full bg-white/[0.02] rounded-full" />
                      </div>
                    </div>
                  ))
                ) : (
                  courses.map((course) => (
                    <motion.div key={course.id} variants={itemVariants}>
                      <CourseCard
                        id={course.id}
                        title={course.title}
                        progress={course.progress}
                        iconName={course.icon_name}
                      />
                    </motion.div>
                  ))
                )}

                {/* Activity graph spans-2 on desktop */}
                <motion.div variants={itemVariants} className="col-span-1 md:col-span-2">
                  <ActivityCard />
                </motion.div>

                {/* Stats Card spans-1 */}
                <motion.div variants={itemVariants} className="col-span-1">
                  <StatsCard totalCourses={courses.length} hoursStudied={142} streakDays={14} />
                </motion.div>

              </div>
            </motion.div>
          )}

          {activeTab === "courses" && (
            <motion.div
              key="courses"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              <div className="p-8 rounded-3xl border border-[#1d1f27] bg-[#0c0d12] relative overflow-hidden noise-overlay premium-border-flash flex flex-col items-center justify-center min-h-[460px] text-center shadow-2xl">
                <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-cyan-500/10 rounded-full blur-[60px]" />
                <Library size={36} className="text-cyan-400 mb-4 animate-bounce drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
                <h2 className="font-sans font-black text-2xl mb-2 tracking-tight text-white">Curriculum Catalog</h2>
                <p className="font-sans text-xs lg:text-[13px] text-gray-400 max-w-sm mb-8 leading-relaxed">Explore elite learning pathways tailored for Frontend Architects and High-End Tech Masters.</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl text-left relative z-10">
                  {courses.map((c) => (
                    <div key={c.id} className="p-4 rounded-2xl border border-white/[0.04] bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300 flex items-center justify-between gap-4">
                      <div>
                        <h4 className="font-sans font-semibold text-xs lg:text-sm text-gray-200">{c.title}</h4>
                        <p className="text-[10px] text-gray-500 font-mono mt-1 uppercase tracking-wider">Status: Ready</p>
                      </div>
                      <span className="text-cyan-400 font-bold font-mono text-xs bg-cyan-950/20 px-2.5 py-1 rounded-lg border border-cyan-500/20">{c.progress}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "progress" && (
            <motion.div
              key="progress"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              <div className="p-8 rounded-3xl border border-[#1d1f27] bg-[#0c0d12] relative overflow-hidden noise-overlay premium-border-flash flex flex-col items-center justify-center min-h-[460px] text-center shadow-2xl">
                <div className="absolute bottom-[-50px] left-[-30px] w-64 h-64 bg-indigo-500/10 rounded-full blur-[60px]" />
                <Layers size={36} className="text-cyan-400 mb-4 animate-pulse drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
                <h2 className="font-sans font-black text-2xl mb-2 tracking-tight text-white">Progress Analytics</h2>
                <p className="font-sans text-xs lg:text-[13px] text-gray-400 max-w-md leading-relaxed">Your curriculum advancement score, performance indexes, and certificate targets are currently calculating in the cloud telemetry pipeline.</p>
                <div className="w-full max-w-xs h-[6px] rounded-full bg-[#111317] overflow-hidden p-[0.5px] border border-white/[0.04] mt-8">
                  <div className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 w-3/4 shadow-[0_0_12px_rgba(34,211,238,0.6)] rounded-full animate-pulse" />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              <div className="p-8 rounded-3xl border border-[#1d1f27] bg-[#0c0d12] max-w-2xl mx-auto space-y-6 relative overflow-hidden noise-overlay premium-border-flash shadow-2xl">
                <div>
                  <h2 className="font-sans font-black text-xl mb-1 tracking-tight text-white">Configuration Panel</h2>
                  <p className="text-[11px] text-gray-500">Fine-tune your local environment and review database settings</p>
                </div>
                
                <div className="space-y-4 pt-4 border-t border-white/[0.06]">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.01] border border-white/[0.04]">
                    <div>
                      <h4 className="text-xs font-bold font-sans text-gray-300">Dark Mode Enforcement</h4>
                      <p className="text-[10px] text-gray-500 mt-1">Enforced theme state matching bento SaaS mood</p>
                    </div>
                    <span className="text-[9px] font-mono font-bold text-cyan-400 uppercase bg-cyan-950/30 border border-cyan-500/20 px-2 py-1 rounded-md">
                      ALWAYS ON
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.01] border border-white/[0.04]">
                    <div>
                      <h4 className="text-xs font-bold font-sans text-gray-300">Active Database Engine</h4>
                      <p className="text-[10px] text-gray-500 mt-1">Primary database driver for courses</p>
                    </div>
                    <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase bg-indigo-950/30 border border-indigo-500/20 px-2 py-1 rounded-md">
                      {isFallback ? "FALLBACK (MEMORY)" : "SUPABASE LIVE"}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl border border-white/[0.04] bg-[#08090c] space-y-2">
                    <span className="text-[9px] font-mono font-bold text-gray-500 uppercase tracking-widest block">Connection Checklist</span>
                    <pre className="font-mono text-[9px] text-[#22d3ee] bg-black/40 p-3 rounded-lg overflow-x-auto whitespace-pre-wrap leading-relaxed border border-white/[0.02]">
{`SUPABASE_URL = ${isFallback ? "Not detected" : "Active connected"}
SUPABASE_ANON_KEY = ${isFallback ? "Not detected" : "Active connected"}
PORT = 3000
NODE_ENV = ${(import.meta as any).env.MODE}`}
                    </pre>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
