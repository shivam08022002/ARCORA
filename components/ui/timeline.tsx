'use client';

import {
  useScroll,
  useTransform,
  motion,
} from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';

export interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref, data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 20%', 'end 80%'],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full section-forest font-sans md:px-10 py-16 border-t border-gold/15"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 lg:px-10">
        <span className="eyebrow text-gold text-xs block mb-2">Architectural Milestones</span>
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-cream max-w-4xl tracking-tight">
          Featured Portfolio Timeline
        </h2>
        <p className="font-sans text-cream/70 text-xs md:text-sm max-w-xl font-light leading-relaxed">
          A chronological journey through landmark architectural creations, from concept elevations to physical structures.
        </p>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-28 md:gap-10"
          >
            {/* Sticky Node Title */}
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-36 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-forest-deep flex items-center justify-center border border-gold/40 shadow-lg">
                <div className="h-3 w-3 rounded-full bg-gold" />
              </div>
              <h3 className="hidden md:block text-2xl md:pl-20 md:text-4xl font-display font-bold text-cream">
                {item.title}
              </h3>
            </div>

            {/* Content Body */}
            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              <h3 className="md:hidden block text-xl mb-4 text-left font-display font-bold text-cream">
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}

        {/* Vertical Beam Progress Line */}
        <div
          style={{
            height: height + 'px',
          }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-gradient-to-b from-transparent via-gold/30 to-transparent [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-gold via-gold/80 to-transparent rounded-full shadow-[0_0_12px_#9C7445]"
          />
        </div>
      </div>
    </div>
  );
};
