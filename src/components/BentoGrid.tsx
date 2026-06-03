'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 120,
      damping: 18,
    },
  },
};

interface BentoGridProps {
  children: React.ReactNode;
}

export function BentoGrid({ children }: BentoGridProps) {
  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl mx-auto pb-24 md:pb-6"
    >
      {children}
    </motion.main>
  );
}

interface BentoItemProps {
  children: React.ReactNode;
  className?: string;
}

export function BentoItem({ children, className = '' }: BentoItemProps) {
  return (
    <motion.section
      variants={itemVariants}
      className={`relative rounded-3xl border border-neutral-900 bg-neutral-950/40 backdrop-blur-md overflow-hidden transition-colors duration-300 ${className}`}
    >
      {children}
    </motion.section>
  );
}
