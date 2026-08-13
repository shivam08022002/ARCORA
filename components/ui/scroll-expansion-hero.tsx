'use client';

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { ArrowDown, Layers } from 'lucide-react';

interface ScrollExpansionHeroProps {
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
}

export function ScrollExpansionHero({
  title,
  subtitle,
  description,
  imageSrc,
}: ScrollExpansionHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const frame = imageFrameRef.current;
    if (!container || !frame) return;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      let progress = 0;
      if (rect.top <= 0) {
        const totalScrollableDistance = rect.height - windowHeight;
        if (totalScrollableDistance > 0) {
          progress = Math.abs(rect.top) / totalScrollableDistance;
        }
      }

      progress = Math.min(Math.max(progress, 0), 1);

      // Width expands from 60% to 100%
      const currentWidth = 60 + progress * 40;
      // Border radius shrinks from 32px to 0px
      const currentRadius = 32 * (1 - progress);

      frame.style.width = `${currentWidth}%`;
      frame.style.borderRadius = `${currentRadius}px`;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[200vh] w-full section-forest border-t border-gold/15"
    >
      <div className="sticky top-0 left-0 w-full h-screen flex flex-col justify-between p-6 sm:p-12 md:p-16 overflow-hidden">
        {/* Header Content */}
        <div className="max-w-3xl space-y-4 relative z-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-deep/90 border border-gold/40">
            <Layers size={14} className="text-gold" />
            <span className="eyebrow text-gold text-xs">{subtitle}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-cream tracking-tight leading-[1.05]">
            {title}
          </h2>

          <p className="font-sans text-xs sm:text-sm md:text-base font-light text-cream/80 leading-relaxed max-w-xl">
            {description}
          </p>
        </div>

        {/* Scroll expanding image container */}
        <div className="relative z-10 w-full flex justify-center items-center flex-1 my-4">
          <div
            ref={imageFrameRef}
            className="relative h-[45vh] max-h-[500px] overflow-hidden border border-gold/30 shadow-2xl transition-all duration-75 ease-out will-change-[width,border-radius]"
            style={{ width: '60%', borderRadius: '32px' }}
          >
            <Image
              src={imageSrc}
              alt={title}
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141A12]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-cream font-sans text-xs">
              <span className="eyebrow text-gold">Scroll down to view our cards</span>
            </div>
          </div>
        </div>

        {/* Cue */}
        <div className="flex items-center gap-3 relative z-20">
          <ArrowDown size={16} className="text-gold animate-bounce" />
          <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-cream/60">
            Scroll to reveal discipline cards
          </span>
        </div>
      </div>
    </div>
  );
}
