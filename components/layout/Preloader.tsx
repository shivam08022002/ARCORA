'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import './preloader.css';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    // Lock scroll during preloader
    document.body.style.overflow = 'hidden';

    // Animate the logo entrance
    if (logoRef.current) {
      gsap.fromTo(
        logoRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out' }
      );
    }

    // Counter animation: 0 → 100
    const start = performance.now();
    const duration = 2000;

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentCount = Math.floor(eased * 100);
      setCount(currentCount);

      if (progressLineRef.current) {
        progressLineRef.current.style.width = `${currentCount}%`;
      }

      if (progress < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        // Unlock scroll & trigger smooth slide curtain exit
        document.body.style.overflow = '';
        if (containerRef.current) {
          gsap.to(containerRef.current, {
            yPercent: -100,
            duration: 0.8,
            ease: 'power3.inOut',
            onComplete,
          });
        }
      }
    };

    animRef.current = requestAnimationFrame(step);

    return () => {
      document.body.style.overflow = '';
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="pk-loader-root"
    >
      {/* Gold ARCORA Brand Logo */}
      <div ref={logoRef} style={{ position: 'relative', width: 220, height: 64 }}>
        <Image
          src="/site-logo.png"
          alt="ARCORA Architecture"
          fill
          className="object-contain"
          priority
        />
      </div>

      {/* Brand Eyebrow */}
      <span className="pk-loader-eyebrow">ARCHITECTURE STUDIO</span>

      {/* Counter */}
      <div className="pk-loader-counter">
        {count}%
      </div>

      {/* Progress Bar Container */}
      <div className="pk-loader-bar-wrap">
        <div
          ref={progressLineRef}
          className="pk-loader-bar-inner"
          style={{ width: '0%' }}
        />
      </div>
    </div>
  );
}
