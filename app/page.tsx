import React, { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { Course } from "@/types/course";
import Sidebar from "@/components/dashboard/Sidebar";
import HeroCard from "@/components/dashboard/HeroCard";
import CourseCard from "@/components/dashboard/CourseCard";
import ActivityCard from "@/components/dashboard/ActivityCard";
import StatsCard from "@/components/dashboard/StatsCard";

// Mock static seed data to guarantee fallback support in case DB isn't prepared yet
const DEFAULT_COURSES: Course[] = [
  {
    id: "fbab702f-b461-460d-a7f4-d2e8b2611eaf",
    title: "Advanced React Patterns",
    progress: 75,
    icon_name: "Code"
  },
  {
    id: "9c3c13fc-d050-4824-a7fc-2eecda291f0a",
    title: "Next.js Mastery",
    progress: 60,
    icon_name: "Rocket"
  },
  {
    id: "6e07d0f9-2c06-48cd-bfd2-1beee3b4e98f",
    title: "TypeScript Pro",
    progress: 90,
    icon_name: "FileCode"
  },
  {
    id: "a77bfbe7-d35b-4395-8bc2-a9bdf1df1b31",
    title: "System Design",
    progress: 40,
    icon_name: "Layers"
  }
];

export const revalidate = 0; // Fetch on-demand every time

// Next.js Server Component that fetches course data from Supabase
async function CoursesList() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Database query failed:", error);
    throw new Error(`Supabase query failed: ${error.message} (Code: ${error.code})`);
  }

  // If there are no courses found, throw a descriptive error or show the fallback if not configured
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  if ((!data || data.length === 0) && supabaseUrl) {
    throw new Error("Connected to Supabase, but the 'courses' table is empty. Please insert course records.");
  }

  const coursesList: Course[] = (data && data.length > 0) 
    ? data.map((row: any) => ({
        id: row.id,
        title: row.title,
        progress: Number(row.progress ?? 0),
        icon_name: row.icon_name || "BookOpen",
        created_at: row.created_at
      }))
    : DEFAULT_COURSES;

  return (
    <>
      {coursesList.map((course) => (
        <CourseCard
          key={course.id}
          id={course.id}
          title={course.title}
          progress={course.progress}
          iconName={course.icon_name}
        />
      ))}

      {/* Activity Tile */}
      <ActivityCard />

      {/* Studies Stats Tile */}
      <StatsCard totalCourses={coursesList.length} hoursStudied={142} streakDays={14} />
    </>
  );
}

// Skeletons matching the precise card design
function CourseSkeleton() {
  return (
    <div className="h-44 rounded-2xl bg-[#0c0d12] border border-white/[0.03] p-5 animate-pulse flex flex-col justify-between">
      <div className="w-11 h-11 bg-white/[0.02] rounded-xl" />
      <div className="space-y-3">
        <div className="h-4 w-40 bg-white/[0.02] rounded-lg" />
        <div className="h-1.5 w-full bg-white/[0.02] rounded-full" />
      </div>
    </div>
  );
}

function GridSkeleton() {
  return (
    <>
      <CourseSkeleton />
      <CourseSkeleton />
      <CourseSkeleton />
      <CourseSkeleton />
      <div className="col-span-1 lg:col-span-2 h-[300px] rounded-3xl bg-[#0c0d12] border border-white/[0.03] animate-pulse" />
      <div className="h-[300px] rounded-3xl bg-[#0c0d12] border border-white/[0.03] animate-pulse" />
    </>
  );
}

export default async function DashboardPage() {
  // Gracefully verify if credentials are setup. Double guard in prompt scope.
  const hasSupabaseCreds = !!(process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL);

  return (
    <div className="min-h-screen bg-[#07080a] text-white font-sans flex flex-col md:flex-row relative">
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-indigo-950/10 via-transparent to-transparent pointer-events-none" />

      {/* Main Next.js App Component Shell wrapper */}
      <main className="flex-1 flex flex-col md:flex-row overflow-x-hidden min-h-screen relative z-10 pb-20 md:pb-0">
        
        {/* Next.js client wrapper inside app structure */}
        <div className="flex-1 p-4 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {!hasSupabaseCreds && (
            <div className="p-3 bg-amber-950/20 border border-amber-500/20 rounded-xl flex items-center justify-between text-xs text-amber-300 font-mono">
              <span>⚠️ Configuration Required: Connect live Supabase in your environment variables. Loaded sandbox fallback database.</span>
            </div>
          )}

          {/* Primary Bento Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Hero Card Tile */}
            <HeroCard userName="Alex Mercer" streakDays={14} />

            {/* Courses Segment Headers */}
            <div className="col-span-1 lg:col-span-3 flex items-center justify-between mt-2">
              <div>
                <h2 className="font-sans font-bold text-lg text-white">Active Core Courses</h2>
                <p className="font-sans text-xs text-gray-400">Track and finish your assigned course load from your live database</p>
              </div>
              <div className="text-xs text-cyan-400 font-mono tracking-widest uppercase">
                {hasSupabaseCreds ? "Supabase Live Mode" : "Local Sandbox Active"}
              </div>
            </div>

            {/* Suspense Segment representing live streaming database content */}
            <Suspense fallback={<GridSkeleton />}>
              <CoursesList />
            </Suspense>

          </div>
        </div>
      </main>
    </div>
  );
}
