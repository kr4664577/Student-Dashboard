'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Sparkles, 
  Cpu, 
  Layers, 
  HelpCircle,
  ArrowUpRight
} from 'lucide-react';
import { Course } from '@/lib/supabase';

// Map database strings to actual Lucide component imports
const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Code2: Code2,
  Sparkles: Sparkles,
  Cpu: Cpu,
  Layers: Layers,
};

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const IconComponent = ICON_MAP[course.icon_name] || HelpCircle;

  return (
    <motion.article
      whileHover={{ 
        scale: 1.018,
        borderColor: 'rgba(139, 92, 246, 0.4)', // Violet border glow
      }}
      transition={{ 
        type: 'spring', 
        stiffness: 300, 
        damping: 20 
      }}
      className="h-full flex flex-col justify-between p-6 relative overflow-hidden group cursor-pointer bg-neutral-950/40 border border-neutral-900/60 rounded-3xl select-none"
    >
      {/* Background Gradient Mesh (mesh glow behind content) */}
      <div className="absolute inset-0 -z-20 bg-neutral-950" />
      <div 
        className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: 'radial-gradient(circle 120px at 50% 10%, rgba(139, 92, 246, 0.08), transparent)',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff01_1.2px,transparent_1.2px)] [background-size:12px_12px] opacity-30 -z-10" />

      {/* Top Section */}
      <div className="flex justify-between items-start">
        {/* Icon wrapper */}
        <div className="h-10 w-10 rounded-xl bg-neutral-900/80 border border-neutral-800/80 flex items-center justify-center text-violet-400 group-hover:text-violet-350 transition-colors duration-250">
          <IconComponent className="h-5 w-5" />
        </div>

        {/* Go to Course arrow */}
        <div className="h-8 w-8 rounded-lg bg-neutral-950 border border-neutral-900/60 flex items-center justify-center text-neutral-500 group-hover:text-neutral-300 group-hover:bg-neutral-900 transition-all duration-300">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>

      {/* Title & Progress */}
      <div className="mt-8">
        <h3 className="text-md font-bold text-neutral-200 group-hover:text-neutral-50 transition-colors duration-200 tracking-tight leading-snug">
          {course.title}
        </h3>

        {/* Custom Progress Bar */}
        <div className="mt-5 space-y-2">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-neutral-500 group-hover:text-neutral-400 transition-colors duration-200">Progress</span>
            <span className="text-violet-400">{course.progress}%</span>
          </div>

          <div className="h-1.5 w-full bg-neutral-900/80 border border-neutral-900/40 rounded-full overflow-hidden">
            {/* Animate bar width from 0% on initial mount */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${course.progress}%` }}
              transition={{ 
                type: 'spring', 
                stiffness: 80, 
                damping: 15,
                delay: 0.15 
              }}
              className="h-full bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full relative"
            >
              {/* Inner glowing pulse */}
              <div className="absolute inset-0 bg-white/15 animate-[pulse_1.5s_infinite]" />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
