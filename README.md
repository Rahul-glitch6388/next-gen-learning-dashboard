# Next-Gen Learning Dashboard 🚀

This is a complete, production-ready **Next-Gen Learning Dashboard** built as a high-fidelity prototype for the Frontend Internship assignment. 

It is designed with a dark, futuristic SaaS aesthetic matching interfaces from Linear, Vercel, and Stripe, showcasing custom-crafted Bento Grid tiles, butter-smooth Framer Motion layout animations, and real-time database connection syncing to **Supabase**.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: Next.js 15 (App Router-compatible) & React 19 / Vite SPA
- **Database**: Supabase PostgreSQL Cluster (real-time courses synchronization)
- **Styling**: Tailwind CSS (Dark-mode first, glassmorphism, glowing borders)
- **Animations**: Framer Motion (Staggered load entrances, spring-loaded hover card glow, and `layoutId` sidebar movement)
- **Icons**: Lucide React

---

## 📂 Folder Structure

The structural layout has been crafted clean and modular:

```text
├── app/                      # Next.js App Router root
│   ├── page.tsx              # Server Component (fetching securely from Supabase)
│   ├── loading.tsx           # Skeleton Pulsing Bento Loader
│   └── error.tsx             # Graceful Database Connection Alert & Retry UI
├── components/
│   └── dashboard/
│       ├── Sidebar.tsx       # Collapsible Sidebar/Bottom Navigation with layoutId indicator
│       ├── HeroCard.tsx      # Welcome tile with daily learning streak & count-up metric
│       ├── CourseCard.tsx    # Course grid cards with progress growth loaders & spring on hover
│       ├── ActivityCard.tsx  # GitHub-style learning contribution spectrum grid
│       └── StatsCard.tsx     # Consolidated study metrics dashboard
├── lib/
│   └── supabase/
│       └── server.ts         # Secure Next.js 15 Server Client (via @supabase/ssr)
├── types/
│   └── course.ts             # TypeScript Shared Models & Database Schemas
├── server.ts                 # Full-stack developer server proxy (Vite + Express)
├── package.json              # Directing start/build commands and libraries list
└── README.md                 # Complete system documentation
```

---

## 🚀 Installation & Standard Running

Follow these simple steps to install dependencies and run the development servers:

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Local Environment
Create a `.env` file in your root folder and add your Supabase credentials:
```env
SUPABASE_URL="https://your-supabase-project.supabase.co"
SUPABASE_ANON_KEY="your-anon-key-here"

NEXT_PUBLIC_SUPABASE_URL="https://your-supabase-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key-here"
```

### 3. Run Development Server
```bash
npm run dev
```

---

## 🗄️ Supabase Seed Set up

To set up your Postgres database on Supabase, execute the following SQL in your **Supabase Query Editor**:

### SQL Table Schema Creation
```sql
-- Create courses table
create table public.courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  icon_name text not null default 'BookOpen',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Turn on row level security (RLS)
alter table public.courses enable row level security;

-- Establish select read access policy for anonymous/public clients
create policy "Allow public read access"
on public.courses
for select
using (true);
```

### Optional Seed Data SQL Query
```sql
insert into public.courses (title, progress, icon_name)
values 
  ('Advanced React Patterns', 75, 'Code'),
  ('Next.js Mastery', 60, 'Rocket'),
  ('TypeScript Pro', 90, 'FileCode'),
  ('System Design', 40, 'Layers');
```

---

## ☁️ Vercel Deployment

Deploying the Next.js App Router application to Vercel is streamlined:

1. Push your updated code to a public/private **GitHub Repository**.
2. Visit [Vercel Dashboard](https://vercel.com) and click **Add New Project**.
3. Select your GitHub repository.
4. Expand the **Environment Variables** section and configure:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Click **Deploy**. Vercel will automatically compile the Server Components and deploy securely!

---

## 📦 Recommended Production NPM Packages

To scale this application further for comprehensive analytics or advanced interactivity:
1. `clsx` & `tailwind-merge` — Resolving class name conflicts smoothly.
2. `recharts` / `d3` — Incorporating rich charts in a bento tile.
3. `@radix-ui/react-tooltip` — Adding accessible tooltips to activity cells.
