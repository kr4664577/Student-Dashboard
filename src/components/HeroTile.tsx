'use client';

import React from 'react';
import { Flame, Trophy, Calendar, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export function HeroTile() {
  // Weekly streak data
  const weekDays = [
    { label: 'M', active: true },
    { label: 'T', active: true },
    { label: 'W', active: true },
    { label: 'T', active: false },
    { label: 'F', active: false },
    { label: 'S', active: false },
    { label: 'S', active: false },
  ];

  return (
    <article className="h-full flex flex-col justify-between p-6 sm:p-8 relative overflow-hidden group select-none">
      {/* Background Gradient Glowing Blob */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-violet-600/15 transition-colors duration-300" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-fuchsia-600/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Grid Grain Texture Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-40" />

      {/* Top Header Card Info */}
      <div className="z-10 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-950/40 border border-violet-900/40 text-violet-400 text-xs font-semibold mb-4 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Learning Path Active</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-neutral-50 tracking-tight leading-tight">
            Welcome back, <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">Krishna</span>
          </h1>
          <p className="text-neutral-400 text-sm mt-2 max-w-md font-medium leading-relaxed">
            You are making incredible progress this week. Continue your streak and complete today&apos;s lectures to reach your goal.
          </p>
        </div>

        {/* Floating Streak Badge */}
        <div className="flex items-center gap-3 bg-neutral-900/60 border border-neutral-800/80 rounded-2xl p-4 shrink-0 backdrop-blur-md">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-orange-500/20 blur-md animate-pulse" />
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
              }}
              transition={{ 
                duration: 2.5, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
              className="flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 text-neutral-50 relative"
            >
              <Flame className="h-6 w-6 fill-amber-200/20" />
            </motion.div>
          </div>
          <div>
            <div className="text-2xl font-black text-neutral-50 tracking-tight">5 Days</div>
            <div className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Active Streak</div>
          </div>
        </div>
      </div>

      {/* Week Progress Graph */}
      <div className="z-10 mt-8 pt-6 border-t border-neutral-900/60">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-violet-400" />
            <span className="text-xs font-semibold text-neutral-300">Weekly Activity Tracker</span>
          </div>
          <div className="text-[11px] text-neutral-400 font-medium">
            3/7 Days Completed • <span className="text-violet-400 font-semibold">120 mins total</span>
          </div>
        </div>

        {/* Days visualization */}
        <div className="grid grid-cols-7 gap-2.5">
          {weekDays.map((day, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2">
              <div 
                className={`w-full aspect-[4/3] rounded-lg border transition-all duration-300 relative flex items-center justify-center ${
                  day.active 
                    ? 'bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 border-violet-500/40 text-violet-400 shadow-md shadow-violet-500/5' 
                    : 'bg-neutral-900/40 border-neutral-850/50 text-neutral-600'
                }`}
              >
                {day.active && (
                  <div className="absolute h-1.5 w-1.5 rounded-full bg-violet-400 top-1.5 right-1.5 animate-pulse" />
                )}
                <span className="text-xs font-bold">{day.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
