'use client';

import { useEffect, useRef } from 'react';
import './stats.css';

const stats = [
  { value: 12, suffix: '+', label: 'Years of Practice' },
  { value: 24, suffix: '', label: 'Cities Worldwide' },
  { value: 80, suffix: '+', label: 'Completed Projects' },
  { value: 6, suffix: '', label: 'Design Awards' },
];

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          countersRef.current.forEach((el, i) => {
            if (!el) return;
            const target = stats[i].value;
            let current = 0;
            const duration = 1500;
            const start = performance.now();

            const step = (now: number) => {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              current = Math.floor(eased * target);
              el.textContent = current + stats[i].suffix;
              if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="pk-stat-section">
      <div className="pk-stat-container">
        <div className="pk-stat-grid">
          {stats.map((stat, i) => (
            <div key={stat.label} className="pk-stat-item">
              <span
                ref={el => { countersRef.current[i] = el; }}
                className="pk-stat-number"
              >
                0{stat.suffix}
              </span>
              <p className="pk-stat-label">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
