'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/types/project';
import { padIndex } from '@/lib/utils';
import gsap from 'gsap';

export default function FeaturedProjectIndex({ projects }: { projects: Project[] }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tappedIndex, setTappedIndex] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const isTouchRef = useRef(false);

  useEffect(() => {
    const handleTouchStart = () => { isTouchRef.current = true; };
    window.addEventListener('touchstart', handleTouchStart, { once: true });
    return () => window.removeEventListener('touchstart', handleTouchStart);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isTouchRef.current || !previewRef.current) return;
    // Smooth GSAP follow cursor
    gsap.to(previewRef.current, {
      x: e.clientX + 25,
      y: e.clientY - 120,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handleTap = (index: number) => {
    if (!isTouchRef.current) return;
    setTappedIndex(prev => prev === index ? null : index);
  };

  return (
    <section className="py-24 md:py-36 px-6 md:px-10 relative">
      <div className="max-w-[1400px] mx-auto">
        {/* Section header */}
        <div className="flex items-end justify-between mb-16 border-b border-grey-200 pb-8">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-grey-400 mb-4">
              Selected Work Index
            </p>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-[-0.02em]">
              Featured Projects
            </h2>
          </div>
          <Link
            href="/work"
            className="hidden md:inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-grey-500 hover:text-black transition-colors group"
          >
            <span>View All ({projects.length})</span>
            <span className="w-8 h-[1px] bg-grey-300 relative overflow-hidden">
              <span className="absolute inset-0 bg-black -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            </span>
          </Link>
        </div>

        {/* Project index list */}
        <div
          className="relative"
          onMouseMove={handleMouseMove}
        >
          {projects.map((project, i) => (
            <div key={project.slug}>
              <Link
                href={project.status === 'under_construction' ? '#' : `/projects/${project.slug}`}
                className={`group flex items-center py-6 md:py-8 border-b border-grey-200 transition-colors duration-300 ${
                  project.status === 'under_construction'
                    ? 'cursor-default opacity-60'
                    : 'hover:bg-grey-100/60'
                }`}
                onMouseEnter={() => {
                  if (!isTouchRef.current) setHoveredIndex(i);
                }}
                onMouseLeave={() => {
                  if (!isTouchRef.current) setHoveredIndex(null);
                }}
                onClick={(e) => {
                  if (project.status === 'under_construction') {
                    e.preventDefault();
                  }
                  handleTap(i);
                }}
              >
                {/* Number */}
                <span className="text-xs font-mono tracking-[0.15em] text-grey-400 w-14 shrink-0">
                  ({padIndex(i)})
                </span>

                {/* Title */}
                <span className="font-serif text-xl md:text-3xl lg:text-4xl tracking-[-0.02em] flex-1 group-hover:translate-x-3 transition-transform duration-500 text-black">
                  {project.title}
                </span>

                {/* City */}
                <span className="hidden md:block text-xs font-medium uppercase tracking-[0.15em] text-grey-400 mr-8">
                  {project.location.city}
                </span>

                {/* Category */}
                <span className="hidden lg:block text-xs text-grey-400 mr-8 capitalize font-mono">
                  {project.category}
                </span>

                {/* Year / Status */}
                <span className="text-xs text-grey-400 shrink-0 font-mono">
                  {project.status === 'under_construction'
                    ? 'Coming Soon'
                    : project.details.yearCompleted || '—'
                  }
                </span>
              </Link>

              {/* Mobile tap-to-reveal thumbnail */}
              {tappedIndex === i && (
                <div className="md:hidden px-14 py-4 bg-grey-100">
                  <div className="relative w-full aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 320px"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile view-all link */}
        <div className="mt-8 md:hidden">
          <Link
            href="/work"
            className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-grey-500"
          >
            View All Projects →
          </Link>
        </div>
      </div>

      {/* Floating hover preview element (GSAP driven) */}
      <div
        ref={previewRef}
        className={`hidden md:block fixed pointer-events-none z-50 transition-opacity duration-300 ${
          hoveredIndex !== null ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
        style={{
          top: 0,
          left: 0,
          width: 340,
          height: 230,
        }}
      >
        {hoveredIndex !== null && projects[hoveredIndex] && (
          <div className="relative w-full h-full border border-black/20 shadow-2xl bg-black overflow-hidden">
            <Image
              src={projects[hoveredIndex].coverImage}
              alt=""
              fill
              className="object-cover"
              sizes="340px"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
              <p className="text-xs font-serif">{projects[hoveredIndex].title}</p>
              <p className="text-[9px] font-mono uppercase text-white/70">{projects[hoveredIndex].location.city}, {projects[hoveredIndex].location.country}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
