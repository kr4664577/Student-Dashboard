'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Flame, ShieldAlert } from 'lucide-react';

interface ContributionDay {
  count: number;
  date: string;
}

export function ActivityTile() {
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const [gridData, setGridData] = useState<any[]>(() => {
    const columns = 24;
    const totalCells = 7 * columns;
    return Array.from({ length: totalCells }).map(() => ({
      level: 0,
      count: 0,
      date: '',
    }));
  });

  useEffect(() => {
    const columns = 24;
    const totalCells = 7 * columns;
    
    const data = Array.from({ length: totalCells }).map((_, idx) => {
      const date = new Date();
      date.setDate(date.getDate() - (totalCells - 1 - idx));
      
      let level = 0;
      const rand = Math.random();
      if (idx % 7 === 0 || idx % 11 === 0) {
        level = rand > 0.4 ? (rand > 0.8 ? 3 : 2) : 1;
      } else if (idx > totalCells - 30) {
        level = rand > 0.3 ? (rand > 0.75 ? 3 : 2) : 1;
      } else {
        level = rand > 0.7 ? (rand > 0.9 ? 3 : 2) : 1;
      }
      
      const countMins = level === 3 ? 90 + Math.floor(rand * 60) : 
                        level === 2 ? 45 + Math.floor(rand * 30) :
                        level === 1 ? 15 + Math.floor(rand * 15) : 0;

      return {
        level,
        count: countMins,
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      };
    });
    setGridData(data);
  }, []);

  const getLevelColor = (level: number) => {
    switch (level) {
      case 3:
        return 'bg-violet-500 border-violet-400 shadow-md shadow-violet-500/10';
      case 2:
        return 'bg-violet-750/80 border-violet-700/50';
      case 1:
        return 'bg-violet-950/90 border-violet-900/30';
      default:
        return 'bg-neutral-900/60 border-neutral-850/40 hover:bg-neutral-850';
    }
  };

  const handleMouseEnter = (day: ContributionDay, e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const parentRect = e.currentTarget.parentElement?.parentElement?.getBoundingClientRect();
    if (parentRect) {
      setTooltipPosition({
        x: rect.left - parentRect.left + rect.width / 2,
        y: rect.top - parentRect.top - 40,
      });
    }
    setHoveredDay(day);
  };

  return (
    <article className="p-6 sm:p-8 h-full flex flex-col justify-between select-none relative overflow-hidden group">
      {/* Subtle Background gradient */}
      <div className="absolute -top-10 -left-10 w-48 h-48 bg-fuchsia-600/5 rounded-full blur-[60px] pointer-events-none" />

      {/* Grid Grain Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none opacity-30" />

      {/* Tooltip Overlay */}
      <AnimatePresence>
        {hoveredDay && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 5 }}
            transition={{ duration: 0.15 }}
            style={{
              position: 'absolute',
              left: tooltipPosition.x,
              top: tooltipPosition.y,
              transform: 'translateX(-50%)',
            }}
            className="z-30 pointer-events-none bg-neutral-900 border border-neutral-800 text-neutral-100 px-3 py-1.5 rounded-lg shadow-xl text-xs font-semibold text-center whitespace-nowrap"
          >
            <div className="text-violet-400 font-bold">{hoveredDay.count > 0 ? `${hoveredDay.count} mins` : 'No study time'}</div>
            <div className="text-[10px] text-neutral-500 font-medium">{hoveredDay.date}</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Title / Meta */}
      <div className="z-10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-violet-400">
            <Activity className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-neutral-200 tracking-tight">Consistency Map</h2>
            <p className="text-[10px] text-neutral-500 font-semibold">Daily study duration</p>
          </div>
        </div>

        <div className="flex items-center gap-1 text-[11px] font-bold text-neutral-400 bg-neutral-900/60 border border-neutral-800/60 px-2.5 py-1 rounded-lg">
          <span>Heatmap</span>
        </div>
      </div>

      {/* Grid Container */}
      <div className="z-10 mt-6 relative overflow-x-auto no-scrollbar -mx-4 px-4">
        <div className="grid grid-flow-col grid-rows-7 gap-1.5 justify-between min-w-[440px]">
          {gridData.map((day, idx) => (
            <motion.div
              key={idx}
              className={`w-3.5 h-3.5 rounded-sm border cursor-crosshair transition-colors duration-150 ${getLevelColor(
                day.level
              )}`}
              whileHover={{ scale: 1.25, zIndex: 10 }}
              onMouseEnter={(e) => handleMouseEnter(day, e)}
              onMouseLeave={() => setHoveredDay(null)}
            />
          ))}
        </div>
      </div>

      {/* Footer Legend */}
      <div className="z-10 mt-6 flex items-center justify-between text-[10px] font-semibold text-neutral-500 border-t border-neutral-900/60 pt-4">
        <span>24 weeks ago</span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          <div className="w-2.5 h-2.5 bg-neutral-900/60 border border-neutral-800/40 rounded-sm" />
          <div className="w-2.5 h-2.5 bg-violet-950/90 border-violet-900/30 rounded-sm" />
          <div className="w-2.5 h-2.5 bg-violet-750/80 border-violet-700/50 rounded-sm" />
          <div className="w-2.5 h-2.5 bg-violet-500 border-violet-400 rounded-sm" />
          <span>More</span>
        </div>
        <span>Today</span>
      </div>
    </article>
  );
}
