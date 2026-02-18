"use client"

import React, { useEffect, useState } from 'react';

export function PageLoader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimatingOut(true);
      setTimeout(() => setIsVisible(false), 900);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed inset-0 z-[10000] bg-charcoal flex flex-col items-center justify-center transition-all duration-[900ms] cubic-bezier(0.7,0,0.3,1) ${isAnimatingOut ? 'opacity-0 -translate-y-full' : 'opacity-100'}`}
    >
      <div className="flex flex-col items-center">
        <h1 className="text-cream text-4xl md:text-5xl font-headline italic tracking-tight mb-4">
          Canvas <span className="text-gold">&</span> Co.
        </h1>
        <div className="w-0 h-[1.5px] bg-gold animate-[loaderLine_1.3s_ease-out_forwards]" style={{ width: isAnimatingOut ? '220px' : '0' }}></div>
      </div>
      
      <style jsx>{`
        @keyframes loaderLine {
          from { width: 0; }
          to { width: 220px; }
        }
      `}</style>
    </div>
  );
}
