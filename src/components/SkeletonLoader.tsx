import React from 'react';

export function SkeletonLoader() {
  return (
    <div className="w-full min-h-screen bg-neutral-950 text-neutral-400 flex flex-col md:flex-row">
      {/* Sidebar Skeleton */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-neutral-900 bg-neutral-950 p-6 flex flex-row md:flex-col gap-6 items-center md:items-start animate-pulse">
        <div className="h-8 w-32 bg-neutral-900 rounded-lg"></div>
        <div className="flex-1 flex flex-row md:flex-col gap-4 w-full justify-around md:justify-start">
          <div className="h-10 w-10 md:w-full md:h-12 bg-neutral-900 rounded-xl"></div>
          <div className="h-10 w-10 md:w-full md:h-12 bg-neutral-900 rounded-xl"></div>
          <div className="h-10 w-10 md:w-full md:h-12 bg-neutral-900 rounded-xl"></div>
          <div className="h-10 w-10 md:w-full md:h-12 bg-neutral-900 rounded-xl"></div>
        </div>
      </aside>

      {/* Main Grid Skeleton */}
      <main className="flex-1 p-6 md:p-10 space-y-6 animate-pulse">
        {/* Top Header Skeleton */}
        <div className="flex justify-between items-center">
          <div className="h-8 w-48 bg-neutral-900 rounded-lg"></div>
          <div className="h-10 w-10 bg-neutral-900 rounded-full"></div>
        </div>

        {/* Bento Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Hero Tile Skeleton (large, spans 2 cols on lg) */}
          <div className="lg:col-span-2 h-64 bg-neutral-900/50 border border-neutral-900 rounded-3xl p-8 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-6 w-32 bg-neutral-900 rounded-lg"></div>
              <div className="h-10 w-64 bg-neutral-900 rounded-lg"></div>
            </div>
            <div className="h-12 w-full bg-neutral-900 rounded-xl"></div>
          </div>

          {/* Activity Tile Skeleton (medium, spans 1 col on lg) */}
          <div className="h-64 bg-neutral-900/50 border border-neutral-900 rounded-3xl p-8 flex flex-col justify-between">
            <div className="h-6 w-40 bg-neutral-900 rounded-lg"></div>
            <div className="flex-1 flex items-end justify-between gap-2 mt-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="w-full bg-neutral-900 rounded-md"
                  style={{ height: `${(i % 3 + 1) * 20}%` }}
                ></div>
              ))}
            </div>
          </div>

          {/* Course Skeletons (spans 1 col each) */}
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-48 bg-neutral-900/50 border border-neutral-900 rounded-3xl p-6 flex flex-col justify-between"
            >
              <div className="flex justify-between items-start">
                <div className="h-10 w-10 bg-neutral-900 rounded-xl"></div>
                <div className="h-6 w-16 bg-neutral-900 rounded-lg"></div>
              </div>
              <div className="space-y-4">
                <div className="h-6 w-48 bg-neutral-900 rounded-lg"></div>
                <div className="h-2 w-full bg-neutral-900 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
