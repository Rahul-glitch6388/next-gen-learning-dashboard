import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { createClient } from "@supabase/supabase-js";

// Load environment variables
dotenv.config();

// Standard base courses seed
const SEED_COURSES = [
  {
    id: "fbab702f-b461-460d-a7f4-d2e8b2611eaf",
    title: "Advanced React Patterns",
    progress: 75,
    icon_name: "Code",
    created_at: new Date().toISOString()
  },
  {
    id: "9c3c13fc-d050-4824-a7fc-2eecda291f0a",
    title: "Next.js Mastery",
    progress: 60,
    icon_name: "Rocket",
    created_at: new Date().toISOString()
  },
  {
    id: "6e07d0f9-2c06-48cd-bfd2-1beee3b4e98f",
    title: "TypeScript Pro",
    progress: 90,
    icon_name: "FileCode",
    created_at: new Date().toISOString()
  },
  {
    id: "a77bfbe7-d35b-4395-8bc2-a9bdf1df1b31",
    title: "System Design",
    progress: 40,
    icon_name: "Layers",
    created_at: new Date().toISOString()
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Setup optional live Supabase linkage
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

  let supabase: any = null;
  if (supabaseUrl && supabaseAnonKey) {
    try {
      supabase = createClient(supabaseUrl, supabaseAnonKey);
      console.log("Supabase Client initialized successfully for live API proxying.");
    } catch (e) {
      console.error("Failed to initialize Supabase client client-side:", e);
    }
  } else {
    console.warn("No Supabase Credentials found. Operating in premium local mock sandbox mode.");
  }

  // API course endpoint - retrieves from Supabase if configured, otherwise returns seed fallbacks
  app.get("/api/courses", async (req, res) => {
    if (!supabase) {
      return res.json({
        courses: SEED_COURSES,
        isFallback: true,
        error: "Supabase credentials missing. Local fallback active."
      });
    }

    try {
      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) {
        throw error;
      }

      // If the query worked but returned nothing, we can treat it as empty or fallback
      if (data && data.length > 0) {
        return res.json({
          courses: data,
          isFallback: false
        });
      } else {
        return res.status(404).json({
          courses: [],
          isFallback: false,
          error: "Connected to Supabase, but the 'courses' table contains no records. Please populate it."
        });
      }
    } catch (err: any) {
      console.error("Supabase live query failed:", err.message);
      return res.status(500).json({
        courses: [],
        isFallback: false,
        error: `Database request failed: ${err.message || "Unknown error occurred"}`
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Vite middleware integration for live browser developer flows
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express developer server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
