"use client"

import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface TransitionContextType {
  isTransitioning: boolean;
  startTransition: (callback: () => void) => void;
}

const TransitionContext = createContext<TransitionContextType | undefined>(undefined);

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // On route change, we might want to trigger the exit animation if we came from a programmatic transition
    // but Next handles the render. Here we just ensure we reset.
    setIsExiting(true);
    const timer = setTimeout(() => {
      setIsExiting(false);
      setIsTransitioning(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [pathname]);

  const startTransition = (callback: () => void) => {
    setIsTransitioning(true);
    setTimeout(() => {
      callback();
    }, 400);
  };

  return (
    <TransitionContext.Provider value={{ isTransitioning, startTransition }}>
      <div className={`page-transition-overlay ${isTransitioning ? 'active' : ''} ${isExiting ? 'exit' : ''}`} />
      <div className={`transition-all duration-700 ease-out ${isExiting ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
        {children}
      </div>
    </TransitionContext.Provider>
  );
}

export const useTransition = () => {
  const context = useContext(TransitionContext);
  if (!context) throw new Error('useTransition must be used within TransitionProvider');
  return context;
};
