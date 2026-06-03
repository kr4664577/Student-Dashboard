# Next-Gen Learning Dashboard

A high-fidelity student learning dashboard prototype. Built with Next.js (App Router), Tailwind CSS, Framer Motion, and Supabase.

## Architecture & Technical Decisions

- **Framework**: Next.js (App Router) for optimization, server layout caching, and robust route structures.
- **Database/BaaS**: Supabase (PostgreSQL) for live course retrieval.
- **Styling**: Tailwind CSS for responsive grid layouts.
- **Animations**: Framer Motion for staggered entrances, interactive spring-based card hover triggers, and layout-preserving highlights.

## Server / Client Component Split

To maximize performance and keep the project architecture secure, the component tree is split at the container boundary:
- **Server Components (RSC)**: `src/app/page.tsx` fetches the courses list directly from the Supabase database. Database queries run securely on the server without exposing anon credentials or private parameters to the client.
- **Client Components (RCC)**: `DashboardContainer.tsx` receives the server-fetched course data and manages active tab states, sidebar collapse toggles, and Framer Motion layouts. Interactive components (`Sidebar.tsx`, `CourseCard.tsx`, `ActivityTile.tsx`) are marked with `"use client"` to handle spring physics, tooltips, and state-driven style shifts.

## Interaction Details

1. **Staggered Page Entrance**: Bento cards translate up slightly (GPU-accelerated `translateY`) and fade in sequentially on page load, avoiding layout repaints.
2. **Spring Physics**: Hover cards utilize natural spring animations (`type: "spring"`, `stiffness: 300`, `damping: 20`) for a responsive, tactile feedback cycle.
3. **Responsive Navigation Layout**:
   - **Desktop (>1024px)**: Full sticky left sidebar layout with expanding labels and toggle buttons.
   - **Tablet (768px-1024px)**: Sidebar shrinks to icon-only view automatically. Bento layout shifts to a 2-column format.
   - **Mobile (<768px)**: Sidebar transitions to a floating bottom navigation bar. Bento grid stacks into a single vertical scroll stream.

## Setup Instructions

1. **Clone the repository and install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Create a `.env.local` file in the root directory (refer to `.env.example`):
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

3. **Initialize Database Tables**:
   Execute the query found in `schema.sql` inside the Supabase SQL editor to create the `courses` table and seed mock entries.

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```

## Development Challenges & Resolutions

- **Preventing Layout Shifts**: Designed custom loader skeletons matching bento cell sizes exactly to avoid Layout Shifts (CLS) during transition periods.
- **Database Connection Failures**: If environment variables are missing or a query times out, the system degrades gracefully. It triggers a sandbox mode featuring local mock data and displays a warning banner to developers, keeping the dashboard functional.
