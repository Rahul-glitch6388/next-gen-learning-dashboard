import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#07080a] text-white p-6 lg:p-10 flex gap-6">
      {/* Sidebar Skeleton (desktop) */}
      <div className="hidden md:flex flex-col w-64 border-r border-[#1e2025] h-screen space-y-6 pr-6">
        <div className="h-10 w-32 bg-[#12141c] rounded-xl animate-pulse" />
        <div className="space-y-4 pt-10">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-12 w-full bg-[#12141c] rounded-xl animate-pulse" />
          ))}
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="flex-1 space-y-6">
        {/* Hero Tile Skeleton */}
        <div className="h-56 w-full rounded-3xl bg-[#12141c] border border-[#1e2025] p-8 animate-pulse flex flex-col justify-between">
          <div className="space-y-3">
            <div className="h-5 w-40 bg-[#1e202a] rounded-lg" />
            <div className="h-10 w-72 bg-[#1e202a] rounded-lg" />
            <div className="h-4 w-96 bg-[#1e202a] rounded-lg" />
          </div>
          <div className="h-16 w-full bg-[#1e202a] rounded-2xl" />
        </div>

        {/* Bento Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Custom Courses Skeletons */}
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-44 rounded-2xl bg-[#12141c] border border-[#1e2025] p-5 animate-pulse flex flex-col justify-between">
              <div className="w-12 h-12 bg-[#1e202a] rounded-xl" />
              <div className="space-y-3">
                <div className="h-4 w-40 bg-[#1e202a] rounded-lg" />
                <div className="h-2 w-full bg-[#1e202a] rounded-full" />
              </div>
            </div>
          ))}

          {/* Activity Matrix Skeleton */}
          <div className="col-span-1 lg:col-span-2 h-72 rounded-3xl bg-[#12141c] border border-[#1e2025] p-6 animate-pulse flex flex-col justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#1e202a] rounded-xl" />
              <div className="space-y-2">
                <div className="h-4 w-32 bg-[#1e202a] rounded-lg" />
                <div className="h-3 w-48 bg-[#1e202a] rounded-lg" />
              </div>
            </div>
            <div className="h-32 w-full bg-[#1e202a] rounded-xl" />
          </div>

          {/* Stats Skeleton */}
          <div className="h-72 rounded-3xl bg-[#12141c] border border-[#1e2025] p-5 animate-pulse flex flex-col justify-between">
            <div className="h-5 w-32 bg-[#1e202a] rounded-lg" />
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-12 w-full bg-[#1e202a] rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
