'use client';

import { useState, useEffect, useRef } from 'react';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [hiding, setHiding] = useState(false);
  const animFrameRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const duration = 1400; // Snappier 1.4s duration

  useEffect(() => {
    startTimeRef.current = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // Fast ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * 100);
      setCount(value);

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          setHiding(true);
          setTimeout(onComplete, 500);
        }, 200);
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [onComplete]);

  return (
    <div
      className={`preloader transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        hiding ? 'opacity-0 -translate-y-full pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="text-center">
        <div className="preloader-counter tabular-nums font-serif text-[clamp(4rem,15vw,12rem)] tracking-tight">
          {count}
        </div>
        <div className="w-48 h-[1px] bg-grey-800 mx-auto mt-8 overflow-hidden relative">
          <div
            className="h-full bg-white transition-all duration-75"
            style={{ width: `${count}%` }}
          />
        </div>
        <p className="text-[10px] font-mono text-grey-500 uppercase tracking-[0.3em] mt-6">
          ARCORA STUDIO • 2026
        </p>
      </div>
    </div>
  );
}
