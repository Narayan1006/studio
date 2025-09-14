'use client';

import { useState, useEffect, RefObject } from 'react';

export const useScrollProgress = (targetRef: RefObject<HTMLElement>): number => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const targetElement = targetRef.current;
    if (!targetElement) return;

    const handleScroll = () => {
      const { top, height } = targetElement.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // When the top of the element is at the bottom of the viewport
      const entryPoint = top + height;
      
      // When the bottom of the element is at the top of the viewport
      const exitPoint = top;

      // We want progress from when the top of element hits the middle of the screen
      // to when it leaves the middle of the screen
      const start = top + height - windowHeight/2;
      const end = top - windowHeight/2;
      
      const currentProgress = (0-end) / (start - end);
      
      setProgress(Math.max(0, Math.min(1, currentProgress)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial calculation
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [targetRef]);

  return progress;
};
