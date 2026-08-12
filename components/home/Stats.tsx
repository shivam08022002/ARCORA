'use client';

import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 12, suffix: '+', label: 'Years of Practice' },
  { value: 24, suffix: '', label: 'Cities Worldwide' },
  { value: 80, suffix: '+', label: 'Completed Projects' },
  { value: 18, suffix: '', label: 'Design Awards' },
];

function useCountUp(target: number, duration = 2000, shouldStart: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;
    let startTime: number;
    let animFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        animFrame = requestAnimationFrame(animate);
      }
    };

    animFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrame);
  }, [target, duration, shouldStart]);

  return count;
}

function StatItem({ value, suffix, label, shouldAnimate }: {
  value: number; suffix: string; label: string; shouldAnimate: boolean;
}) {
  const count = useCountUp(value, 2000, shouldAnimate);

  return (
    <div className="flex flex-col items-center py-8 md:py-4">
      <span className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] tracking-[-0.03em] leading-none text-[#C5A880]">
        {count}{suffix}
      </span>
      <span className="text-[10px] font-sans font-medium uppercase tracking-[0.2em] text-[#8F9E7B] mt-3">
        {label}
      </span>
    </div>
  );
}

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-t border-b border-[#C5A880]/15 py-6 bg-[#182017]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 divide-x divide-[#C5A880]/15">
        {stats.map(stat => (
          <StatItem key={stat.label} {...stat} shouldAnimate={visible} />
        ))}
      </div>
    </section>
  );
}
