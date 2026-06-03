'use client';

import React, { useEffect } from 'react';
import { ShieldAlert, RefreshCw } from 'lucide-react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Unhandled runtime error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="h-16 w-16 rounded-2xl bg-red-950/20 border border-red-900/30 flex items-center justify-center text-red-500 mb-6 shadow-xl shadow-red-500/5">
        <ShieldAlert className="h-8 w-8 animate-pulse" />
      </div>

      <h2 className="text-xl font-extrabold text-neutral-50 tracking-tight">System Exception Detected</h2>
      <p className="text-neutral-400 text-xs max-w-sm mt-3 font-semibold leading-relaxed">
        The dashboard application encountered an unexpected runtime boundary error.
        <span className="block text-red-400 font-mono text-[10px] mt-2 p-2 bg-neutral-900/60 border border-neutral-850/60 rounded-xl overflow-x-auto text-left">
          {error.message || 'Unknown exception boundary triggered.'}
        </span>
      </p>

      <button
        onClick={() => reset()}
        className="mt-8 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-750 font-semibold text-xs text-neutral-50 shadow-lg shadow-violet-500/10 hover:shadow-violet-500/20 active:scale-95 transition-all duration-200"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        <span>Re-initialize Dashboard</span>
      </button>
    </div>
  );
}
