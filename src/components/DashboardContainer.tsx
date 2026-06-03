'use client';

import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { BentoGrid, BentoItem } from './BentoGrid';
import { HeroTile } from './HeroTile';
import { CourseCard } from './CourseCard';
import { ActivityTile } from './ActivityTile';
import { Course } from '@/lib/supabase';
import { 
  Database, 
  Search, 
  Bell, 
  Sparkles,
  BookOpen,
  BarChart3,
  Settings as SettingsIcon,
  HelpCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

interface DashboardContainerProps {
  initialCourses: Course[];
  supabaseError: string | null;
  isFallback: boolean;
}

export function DashboardContainer({ 
  initialCourses, 
  supabaseError, 
  isFallback 
}: DashboardContainerProps) {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex-1 flex flex-col md:flex-row min-h-screen">
      {/* Collapsible/Responsive Left Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-y-auto px-4 py-6 md:px-8 lg:px-10 md:py-8 pb-20 md:pb-8">
        
        {/* Header bar */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className="text-xl font-bold text-neutral-50 tracking-tight capitalize">
              {activeTab === 'dashboard' ? 'Overview' : activeTab}
            </h2>
            <p className="text-xs text-neutral-500 font-semibold mt-0.5">
              Welcome back to your workspace.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <input 
                type="text" 
                placeholder="Search lectures..." 
                className="w-full bg-neutral-900/60 border border-neutral-850/60 rounded-xl py-2 pl-9 pr-4 text-xs font-semibold text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-violet-500/50 transition-colors"
              />
            </div>

            {/* Notifications */}
            <button className="h-9 w-9 rounded-xl bg-neutral-900/60 border border-neutral-850/60 flex items-center justify-center text-neutral-400 hover:text-neutral-200 transition-colors relative shrink-0">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-violet-500" />
            </button>

            {/* User Profile Avatar */}
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-violet-600 to-fuchsia-600 flex items-center justify-center text-xs font-extrabold text-neutral-50 shadow-lg shadow-violet-500/10 shrink-0 select-none">
              K
            </div>
          </div>
        </header>

        {/* Database Status Alert Banner */}
        {isFallback && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-950/15 border border-amber-900/30 flex items-start sm:items-center gap-3.5 text-amber-300 backdrop-blur-md">
            <Database className="h-5 w-5 shrink-0 mt-0.5 sm:mt-0 text-amber-400" />
            <div className="text-xs font-semibold flex-1 leading-relaxed">
              <span className="font-bold text-amber-200">Local Sandbox Mode:</span> Using mock course data. Configure your Supabase environment variables in <code className="bg-neutral-900/60 border border-neutral-800 px-1.5 py-0.5 rounded text-neutral-300 font-mono text-[10px]">.env.local</code> to fetch live SQL data.
            </div>
          </div>
        )}

        {/* Dynamic content rendering based on selected Tab */}
        <div className="flex-1">
          {activeTab === 'dashboard' && (
            <BentoGrid>
              {/* Hero Tile - spans 2 cols on lg, spans all on smaller */}
              <BentoItem className="lg:col-span-2 md:col-span-2 col-span-1 min-h-[300px]">
                <HeroTile />
              </BentoItem>

              {/* Activity heat map - spans 1 col */}
              <BentoItem className="col-span-1 min-h-[300px]">
                <ActivityTile />
              </BentoItem>

              {/* Dynamic Course Cards fetched from Supabase */}
              {initialCourses.map((course) => (
                <BentoItem key={course.id} className="col-span-1 min-h-[220px]">
                  <CourseCard course={course} />
                </BentoItem>
              ))}
            </BentoGrid>
          )}

          {activeTab === 'courses' && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }}
              className="p-8 rounded-3xl border border-neutral-900 bg-neutral-950/40 backdrop-blur-md"
            >
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="h-6 w-6 text-violet-400" />
                <h3 className="text-lg font-bold text-neutral-100">Course Administration</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {initialCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Stat Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/40 backdrop-blur-md flex flex-col justify-between min-h-[120px]">
                  <span className="text-xs font-bold text-neutral-500">Total Study Time</span>
                  <span className="text-2xl font-black text-neutral-50 mt-2">124 hrs</span>
                  <span className="text-[10px] text-emerald-400 font-bold mt-1">+12% from last week</span>
                </div>
                <div className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/40 backdrop-blur-md flex flex-col justify-between min-h-[120px]">
                  <span className="text-xs font-bold text-neutral-500">Average Performance</span>
                  <span className="text-2xl font-black text-neutral-50 mt-2">87.5%</span>
                  <span className="text-[10px] text-emerald-400 font-bold mt-1">Grade Level: Excellent</span>
                </div>
                <div className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/40 backdrop-blur-md flex flex-col justify-between min-h-[120px]">
                  <span className="text-xs font-bold text-neutral-500">Certificates Earned</span>
                  <span className="text-2xl font-black text-neutral-50 mt-2">2 / 4</span>
                  <span className="text-[10px] text-violet-400 font-bold mt-1">1 course remaining</span>
                </div>
              </div>

              {/* Progress Chart Placeholder */}
              <div className="p-8 rounded-3xl border border-neutral-900 bg-neutral-950/40 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-6">
                  <BarChart3 className="h-5 w-5 text-violet-400" />
                  <h3 className="text-sm font-bold text-neutral-100">Subject Progression</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1.5">
                      <span className="text-neutral-400">Advanced React Patterns</span>
                      <span className="text-violet-400">75%</span>
                    </div>
                    <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
                      <div className="h-full bg-violet-500" style={{ width: '75%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1.5">
                      <span className="text-neutral-400">Framer Motion Masterclass</span>
                      <span className="text-violet-400">40%</span>
                    </div>
                    <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
                      <div className="h-full bg-violet-500" style={{ width: '40%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1.5">
                      <span className="text-neutral-400">Next.js Production Architectures</span>
                      <span className="text-violet-400">90%</span>
                    </div>
                    <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
                      <div className="h-full bg-violet-500" style={{ width: '90%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1.5">
                      <span className="text-neutral-400">Tailwind Responsive Design</span>
                      <span className="text-violet-400">100%</span>
                    </div>
                    <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500" style={{ width: '100%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }}
              className="p-8 rounded-3xl border border-neutral-900 bg-neutral-950/40 backdrop-blur-md max-w-2xl space-y-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <SettingsIcon className="h-5 w-5 text-violet-400" />
                <h3 className="text-sm font-bold text-neutral-100">Profile Settings</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1.5">Full Name</label>
                  <input 
                    type="text" 
                    defaultValue="Krishna" 
                    className="w-full bg-neutral-900/60 border border-neutral-850/60 rounded-xl py-2.5 px-4 text-xs font-semibold text-neutral-200 focus:outline-none focus:border-violet-500/50"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1.5">Email Address</label>
                  <input 
                    type="email" 
                    defaultValue="krishna@example.com" 
                    className="w-full bg-neutral-900/60 border border-neutral-850/60 rounded-xl py-2.5 px-4 text-xs font-semibold text-neutral-200 focus:outline-none focus:border-violet-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1.5">Supabase Endpoint</label>
                  <input 
                    type="text" 
                    readOnly 
                    defaultValue={process.env.NEXT_PUBLIC_SUPABASE_URL || 'Not Configured'} 
                    className="w-full bg-neutral-900/40 border border-neutral-850/40 rounded-xl py-2.5 px-4 text-xs font-semibold text-neutral-500 select-all cursor-not-allowed"
                  />
                </div>

                <div className="pt-4">
                  <button 
                    onClick={() => alert('Settings saved successfully!')}
                    className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-95 text-xs font-bold text-neutral-50 transition-all shadow-md shadow-violet-500/10 cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
