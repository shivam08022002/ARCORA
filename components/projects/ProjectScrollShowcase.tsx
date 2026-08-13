'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types/project';
import { ArrowRight, MapPin } from 'lucide-react';
import { animate, stagger } from 'animejs';
import './related-projects.css';

// 1. Interactive Circular-Reveal Project Card
export function MinimalProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const isUnderConstruction = project.status === 'under_construction';

  const handleTouchStart = (e: React.TouchEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const touch = e.touches[0];
    const rect = card.getBoundingClientRect();
    const x = ((touch.clientX - rect.left) / rect.width) * 100;
    const y = ((touch.clientY - rect.top) / rect.height) * 100;

    card.style.setProperty('--reveal-x', `${String(x)}%`);
    card.style.setProperty('--reveal-y', `${String(y)}%`);
    setActive(true);
  };

  const handleMouseEnter = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    card.style.setProperty('--reveal-x', `${String(x)}%`);
    card.style.setProperty('--reveal-y', `${String(y)}%`);
    setActive(true);
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onTouchStart={handleTouchStart}
      onMouseLeave={() => setActive(false)}
      className="anime-card group relative block w-full h-full bg-[#141A12] rounded-[28px] overflow-hidden border border-gold/30 hover:border-gold transition-colors duration-700 shadow-2xl flex flex-col justify-between"
    >
      {/* Image Section */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest-deep">
        {/* Background: Grayscale Image */}
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className="object-cover grayscale brightness-90 opacity-90 transition-all duration-1000 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Foreground: Color Image (Clipped by circle on hover) */}
        <div
          className="absolute inset-0 w-full h-full transition-all duration-1000 ease-out"
          style={{
            clipPath: `circle(${
              active ? '150%' : '0%'
            } at var(--reveal-x, 50%) var(--reveal-y, 50%))`,
            transition: 'clip-path 2.5s cubic-bezier(0.15, 0.85, 0.35, 1)',
          }}
        >
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        {/* Status Tag */}
        {isUnderConstruction && (
          <span className="absolute top-4 left-4 z-30 bg-[#141A12]/90 text-gold text-[9px] font-sans font-semibold uppercase tracking-[0.2em] px-3.5 py-1 rounded-full border border-gold/40 shadow-md">
            Coming Soon
          </span>
        )}

        {/* Hover Action Button */}
        <div
          className={`absolute bottom-5 left-1/2 -translate-x-1/2 transition-all duration-700 cubic-bezier(0.4, 0, 0.2, 1) z-30 w-fit ${
            active
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
          }`}
        >
          <Link
            href={isUnderConstruction ? '#' : `/projects/${project.slug}`}
            className="pill-cta py-2.5 px-6 text-[10px] bg-[#141A12]/90 backdrop-blur-md border border-gold text-cream hover:bg-gold hover:text-cream shadow-2xl"
            data-magnetic
          >
            {isUnderConstruction ? 'Coming Soon' : 'View Project →'}
          </Link>
        </div>
      </div>

      {/* Typography Section (Standard CSS) */}
      <div className="pk-rel-card-details">
        <div className="pk-rel-card-meta">
          <div className="pk-rel-card-top">
            <span className="pk-rel-card-loc">
              {project.location.city}, {project.location.country}
            </span>
            <span className="pk-rel-card-year">
              {isUnderConstruction ? '2026' : project.details.yearCompleted || '—'}
            </span>
          </div>

          <h4 className="pk-rel-card-title">
            {project.title}
          </h4>

          <p className="pk-rel-card-desc">
            “{project.description.tagline}”
          </p>
        </div>

        <div className="pk-rel-card-bottom">
          <span className="pk-rel-card-cat">{project.category}</span>
          <span className="pk-rel-card-area">{project.details.builtUpAreaSqFt.toLocaleString()} sq ft</span>
        </div>
      </div>

      {/* Architectural Corner Accents */}
      <div className="absolute top-0 left-0 w-6 h-[1px] bg-gold/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute top-0 left-0 w-[1px] h-6 bg-gold/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute top-0 right-0 w-6 h-[1px] bg-gold/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute top-0 right-0 w-[1px] h-6 bg-gold/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
}

// 2. Scroll-Driven Color Reveal Project Hero
export function ProjectScrollHero({ project, reversed = false }: { project: Project; reversed?: boolean }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isUnderConstruction = project.status === 'under_construction';

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const mask = section.querySelector<HTMLElement>('.color-mask');

      let progress = 0;

      if (window.innerWidth < 768) {
        const elementTop = rect.top;
        const startReveal = windowHeight;
        const endReveal = windowHeight * 0.25;
        const totalDistance = startReveal - endReveal;
        const currentDistance = startReveal - elementTop;
        progress = currentDistance / totalDistance;
      } else {
        if (rect.top <= 0) {
          const totalScrollableDistance = rect.height - windowHeight;
          if (totalScrollableDistance > 0) {
            progress = Math.abs(rect.top) / totalScrollableDistance;
          }
        }
      }

      progress = Math.min(Math.max(progress, 0), 1);

      if (mask) {
        if (window.innerWidth < 768) {
          mask.style.clipPath = `inset(0 ${100 - progress * 100}% 0 0)`;
        } else {
          mask.style.clipPath = `inset(0 0 ${100 - progress * 100}% 0)`;
        }
      }

      const revealSteps = section.querySelectorAll('.reveal-step');
      revealSteps.forEach((step) => {
        const startProgress = parseFloat(step.getAttribute('data-progress') || '0');
        if (progress > startProgress) {
          step.classList.add('active');
        } else {
          step.classList.remove('active');
        }
      });
    };

    handleScroll();
    window.addEventListener('resize', handleScroll);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="scroll-section relative h-auto md:h-[220vh] w-full group section-forest border-b border-gold/15"
    >
      <div className="relative md:sticky md:top-0 md:left-0 w-full h-auto md:h-screen overflow-hidden">
        <div className="w-full h-auto md:h-full grid grid-cols-1 md:grid-cols-2">
          {/* Images Side */}
          <div
            className={`relative w-full flex items-center justify-center p-4 md:p-12 ${
              reversed ? 'md:order-2' : ''
            }`}
          >
            <div className="relative w-full aspect-[4/5] md:aspect-[4/3] max-w-[650px] overflow-hidden rounded-[32px] border border-gold/40 shadow-2xl bg-forest-deep">
              {/* Background: Grayscale Image */}
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  className="object-cover grayscale brightness-90 contrast-110"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Foreground: Color Image (Clipped by clipPath on scroll) */}
              <div
                className="color-mask absolute inset-0 w-full h-full will-change-[clip-path]"
                style={{ clipPath: 'inset(0 0 100% 0)' }}
              >
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Status Badge */}
              {isUnderConstruction && (
                <div className="absolute top-6 left-6 z-20 bg-forest-deep/90 text-gold text-[10px] font-sans font-semibold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border border-gold/40 shadow-lg">
                  Under Construction
                </div>
              )}
            </div>
          </div>

          {/* Content Side */}
          <div
            className={`flex items-center justify-center py-8 px-6 md:p-16 relative z-20 ${
              reversed ? 'md:order-1' : ''
            }`}
          >
            <div className="max-w-md w-full flex flex-col gap-6 md:gap-8">
              {/* Step 1: Category & Title */}
              <div
                className="reveal-step transition-all duration-1000 ease-out opacity-0 translate-y-10 [&.active]:opacity-100 [&.active]:translate-y-0"
                data-progress="0.15"
              >
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={12} className="text-gold" />
                  <span className="eyebrow text-gold text-[10px]">
                    {project.location.city}, {project.location.country} · {project.category}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-cream">
                  {project.title}
                </h2>
              </div>

              {/* Step 2: Tagline & Summary */}
              <div
                className="reveal-step transition-all duration-1000 ease-out opacity-0 translate-y-10 [&.active]:opacity-100 [&.active]:translate-y-0"
                data-progress="0.35"
              >
                <p className="font-serif italic text-lg text-gold mb-3 font-light">
                  “{project.description.tagline}”
                </p>
                <p className="font-sans text-xs md:text-sm font-light leading-relaxed text-cream/80 pt-4 border-t border-gold/20">
                  {project.description.summary}
                </p>
              </div>

              {/* Step 3: Key Specs */}
              <div
                className="reveal-step grid grid-cols-2 gap-4 transition-all duration-1000 ease-out opacity-0 translate-y-10 [&.active]:opacity-100 [&.active]:translate-y-0"
                data-progress="0.55"
              >
                <div className="p-4 rounded-2xl bg-[#141A12]/80 border border-gold/20 shadow-md">
                  <span className="eyebrow text-[9px] text-gold">Year Completed</span>
                  <p className="font-display text-base font-bold text-cream mt-1">
                    {isUnderConstruction ? '2026 (Est)' : project.details.yearCompleted || '—'}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#141A12]/80 border border-gold/20 shadow-md">
                  <span className="eyebrow text-[9px] text-gold">Built Area</span>
                  <p className="font-display text-base font-bold text-cream mt-1">
                    {project.details.builtUpAreaSqFt.toLocaleString()} sq ft
                  </p>
                </div>
              </div>

              {/* Step 4: Action Link */}
              <div
                className="reveal-step pt-4 transition-all duration-1000 ease-out opacity-0 translate-y-10 [&.active]:opacity-100 [&.active]:translate-y-0"
                data-progress="0.75"
              >
                {isUnderConstruction ? (
                  <span className="pill-cta py-3.5 px-8 text-xs inline-flex items-center gap-2 opacity-50 cursor-not-allowed">
                    Project Under Construction
                  </span>
                ) : (
                  <Link
                    href={`/projects/${project.slug}`}
                    className="pill-cta py-3.5 px-8 text-xs inline-flex items-center gap-2 bg-gold text-cream hover:bg-gold-bright border-gold shadow-lg"
                    data-magnetic
                  >
                    <span>EXPLORE PROJECT CHAPTERS</span>
                    <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. Staggered Overview Showcase
export function ProjectOverviewGrid({ projects }: { projects: Project[] }) {
  const collectionRef = useRef<HTMLDivElement>(null);
  const animeTriggered = useRef(false);

  useEffect(() => {
    if (!collectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animeTriggered.current) {
          if (!collectionRef.current) return;
          animeTriggered.current = true;

          animate(collectionRef.current.querySelectorAll('.anime-card'), {
            translateY: [-50, 0],
            opacity: [0, 1],
            delay: stagger(120),
            duration: 900,
            easing: 'easeOutElastic(1, .6)',
          });
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(collectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={collectionRef} className="section-cream py-24 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between border-b border-ink/10 pb-6 mb-12">
          <div>
            <span className="eyebrow text-gold text-xs block mb-1">Architectural Portfolio</span>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-ink">Selected Works Overview</h3>
          </div>
          <Link href="/work" className="text-xs font-sans font-semibold uppercase text-gold tracking-widest link-draw" data-magnetic>
            View Full Archive →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <MinimalProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
