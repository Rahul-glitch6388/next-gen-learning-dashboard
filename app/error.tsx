"use client";

import React, { useEffect } from "react";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error secure monitoring service
    console.error("Database connection failure or page error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#07080a] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background radial soft cyan-glow */}
      <div className="absolute w-[500px] h-[500px] bg-red-950/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-md w-full bg-[#0c0d10] border border-red-500/20 rounded-3xl p-8 text-center shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/35 flex items-center justify-center mx-auto text-red-500 mb-6 shadow-[0_0_15px_rgba(239,68,68,0.15)] animate-pulse">
          <AlertTriangle size={32} />
        </div>

        <h1 className="font-sans font-extrabold text-2xl tracking-tight text-white mb-2">
          Database Connection Failed
        </h1>
        <p className="font-sans text-sm text-gray-400 mb-6 leading-relaxed">
          We encountered an issue establishing a secure hook to the Supabase PostgreSQL cluster. Please check your network connection, verify that database credentials are correct, or try again.
        </p>

        {/* Diagnostic error box */}
        <div className="bg-[#121319] border border-[#1e2025] rounded-xl p-3.5 mb-8 text-left font-mono text-xs text-red-400/90 max-h-24 overflow-y-auto">
          <p className="font-semibold text-[10px] text-gray-500 uppercase tracking-widest mb-1 select-none">Error message:</p>
          <p className="break-all">{error?.message || "An unexpected system anomaly has occurred."}</p>
        </div>

        {/* Actions button row */}
        <div className="flex flex-col sm:flex-row items-center gap-3 justify-center">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 font-sans font-semibold text-sm transition-all duration-300 shadow-[0_0_15px_rgba(249,115,22,0.2)] cursor-pointer"
          >
            <RotateCcw size={16} />
            Reset Session
          </button>
          
          <button
            onClick={() => window.location.reload()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#16181d] hover:bg-[#1e2129] border border-[#232731] font-sans font-semibold text-sm text-gray-300 hover:text-white transition-all duration-300 cursor-pointer"
          >
            <Home size={16} />
            Reload App
          </button>
        </div>
      </div>
    </div>
  );
}
