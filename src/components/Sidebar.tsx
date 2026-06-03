'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  BookOpen, 
  BarChart3, 
  Settings, 
  Menu,
  ChevronLeft,
  ChevronRight,
  GraduationCap
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'courses', label: 'My Courses', icon: BookOpen },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      {/* Desktop / Tablet Sidebar */}
      <nav 
        className={`hidden md:flex flex-col border-r border-neutral-900/60 bg-neutral-950/40 backdrop-blur-md sticky top-0 h-screen transition-all duration-300 ${
          isCollapsed ? 'w-20' : 'w-20 lg:w-64'
        } p-4 justify-between select-none z-40`}
      >
        <div className="flex flex-col gap-8">
          {/* Logo Section */}
          <div className="flex items-center gap-3 px-2 h-12">
            <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-tr from-violet-600 to-fuchsia-600 shadow-lg shadow-violet-500/20 text-neutral-50 shrink-0">
              <GraduationCap className="h-6 w-6" />
            </div>
            {!isCollapsed && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="font-bold text-neutral-50 tracking-tight hidden lg:inline text-lg"
              >
                Next<span className="text-violet-400">Gen</span>
              </motion.span>
            )}
          </div>

          {/* Navigation links */}
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-3 px-3 py-3 rounded-xl transition-colors duration-200 group text-sm font-medium ${
                    isActive 
                      ? 'text-neutral-50' 
                      : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  {/* Active background indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="active-bubble-desktop"
                      className="absolute inset-0 bg-neutral-900 border border-neutral-800/80 rounded-xl -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}

                  <Icon className={`h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-105 ${isActive ? 'text-violet-400' : ''}`} />

                  {/* Label (Hidden if collapsed or on tablet screen size) */}
                  {!isCollapsed && (
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.15 }}
                      className="hidden lg:inline whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}

                  {/* Tooltip for collapsed states */}
                  {(isCollapsed || (typeof window !== 'undefined' && window.innerWidth < 1024)) && (
                    <div className="absolute left-16 bg-neutral-900 border border-neutral-800 text-neutral-100 text-xs px-2.5 py-1.5 rounded-lg opacity-0 pointer-events-none translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap z-50 shadow-xl lg:hidden">
                      {item.label}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Collapse toggle (hidden on tablet screen layout to force collapsed state, only shown on lg screens) */}
        <div className="hidden lg:flex justify-end border-t border-neutral-900/60 pt-4">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="flex items-center justify-center p-2 rounded-lg bg-neutral-900/40 hover:bg-neutral-900 border border-neutral-800/40 text-neutral-400 hover:text-neutral-200 transition-colors"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Bar */}
      <nav 
        className="fixed bottom-0 left-0 right-0 z-50 bg-neutral-950/80 backdrop-blur-lg border-t border-neutral-900/80 p-2 flex justify-around items-center md:hidden pb-safe-bottom"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center gap-1 py-1.5 px-3 rounded-xl transition-all duration-200 text-[10px] font-semibold ${
                isActive ? 'text-violet-400' : 'text-neutral-400'
              }`}
            >
              {/* Active bubble for mobile */}
              {isActive && (
                <motion.div
                  layoutId="active-bubble-mobile"
                  className="absolute inset-0 bg-neutral-900/80 border border-neutral-800/60 rounded-xl -z-10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
