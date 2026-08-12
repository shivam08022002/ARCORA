'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { getFeaturedProjects } from '@/lib/api';
import { padIndex } from '@/lib/utils';
import Image from 'next/image';
import gsap from 'gsap';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
];

export default function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const projects = getFeaturedProjects(5);
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (previewRef.current && hoveredImage) {
        gsap.to(previewRef.current, {
          x: e.clientX + 20,
          y: e.clientY - 100,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    };

    if (isOpen) {
      window.addEventListener('mousemove', handleMouseMove);
    }
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isOpen, hoveredImage]);

  // Keyboard trap
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      ref={overlayRef}
      className={`menu-overlay overflow-y-auto transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isOpen
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!isOpen}
      role="dialog"
      aria-label="Navigation menu"
    >
      <div className="flex flex-col lg:flex-row w-full min-h-full max-w-[1400px] mx-auto pt-24 pb-12 px-6">
        {/* Navigation links */}
        <div className="flex-1 flex flex-col justify-center">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="menu-overlay-link group"
              style={{
                transform: isOpen ? 'translateY(0)' : 'translateY(40px)',
                opacity: isOpen ? 1 : 0,
                transition: `transform 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) ${i * 0.05}s, opacity 0.6s ease ${i * 0.05}s`,
              }}
            >
              <span className="text-grey-500 text-base md:text-xl mr-6 font-mono font-light">({padIndex(i)})</span>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Selected projects sidebar */}
        <div className="hidden lg:flex flex-col justify-end w-[360px] pl-12 border-l border-grey-800">
          <p className="text-[10px] font-mono font-medium uppercase tracking-[0.2em] text-grey-500 mb-6">
            Selected Work Preview
          </p>
          {projects.map((project, i) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              onClick={onClose}
              className="group flex items-baseline gap-3 py-3.5 border-t border-grey-800 text-grey-400 hover:text-white transition-colors duration-300"
              onMouseEnter={() => setHoveredImage(project.coverImage)}
              onMouseLeave={() => setHoveredImage(null)}
            >
              <span className="text-[10px] font-mono text-grey-600">
                ({padIndex(i)})
              </span>
              <span className="text-sm font-sans font-light group-hover:translate-x-1 transition-transform">
                {project.title}
              </span>
              <span className="text-[10px] font-mono text-grey-600 ml-auto">
                {project.location.city}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Floating hover preview image */}
      <div
        ref={previewRef}
        className={`hidden lg:block fixed pointer-events-none z-[120] transition-opacity duration-300 ${
          hoveredImage ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
        style={{
          top: 0,
          left: 0,
          width: 320,
          height: 210,
        }}
      >
        {hoveredImage && (
          <div className="relative w-full h-full border border-white/20 bg-black overflow-hidden shadow-2xl">
            <Image
              src={hoveredImage}
              alt=""
              fill
              className="object-cover"
              sizes="320px"
            />
          </div>
        )}
      </div>
    </div>
  );
}
