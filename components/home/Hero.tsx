'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';

export default function Hero() {
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);

  // Parallax 3D tilt effect on hover over cards
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>, cardRef: React.RefObject<HTMLDivElement | null>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(cardRef.current, {
      rotateY: x * 0.04,
      rotateX: -y * 0.04,
      transformPerspective: 1000,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  const handleCardMouseLeave = (cardRef: React.RefObject<HTMLDivElement | null>) => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.8,
      ease: 'power3.out',
    });
  };

  return (
    <section className="relative min-h-screen pt-36 pb-20 px-6 md:px-12 bg-[#141A13] text-[#F2F0E6] overflow-hidden flex flex-col justify-between">
      {/* Background Soft Atmospheric Lighting */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#222E21] rounded-full blur-[140px] pointer-events-none opacity-50" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#1E281D] rounded-full blur-[120px] pointer-events-none opacity-60" />

      {/* Decorative Gold Flourish Line */}
      <svg
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[300px] pointer-events-none opacity-40 z-0"
        viewBox="0 0 800 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 50 250 C 250 50, 550 50, 750 200"
          stroke="url(#goldGradient)"
          strokeWidth="1.5"
          fill="none"
        />
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C5A880" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#C5A880" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#C5A880" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main Grid Content */}
      <div className="max-w-[1400px] mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
        {/* Left Column: Editorial Headline & Actions */}
        <div className="lg:col-span-6 space-y-8">
          {/* Subtitle Tag */}
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#C5A880]" />
            <span className="text-[11px] font-sans font-medium uppercase tracking-[0.25em] text-[#8F9E7B]">
              ARCORA ARCHITECTURE STUDIO
            </span>
          </div>

          {/* Large Serif Headline - Belgrade Arbor Inspired */}
          <h1 className="font-serif text-[clamp(2.2rem,4.5vw,4.2rem)] leading-[1.18] tracking-[-0.02em] text-[#F2F0E6]">
            The visual identity of ARCORA is defined by an elegant facade inspired by the form of a tree canopy, a symbol of growth, balance, and longevity.
          </h1>

          {/* Actions & Buttons */}
          <div className="flex flex-wrap items-center gap-6 pt-4">
            <Link
              href="/work"
              className="btn-gold-pill group py-3 px-6 text-xs flex items-center gap-3"
              data-cursor-text="EXPLORE"
            >
              <span>EXPLORE IN 3D</span>
              {/* 3D Cube Icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#C5A880] group-hover:text-[#141A13] transition-colors">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>

            <Link
              href="/about"
              className="text-xs font-sans uppercase tracking-[0.2em] text-[#8F9E7B] hover:text-[#C5A880] transition-colors link-draw"
            >
              Studio Philosophy →
            </Link>
          </div>
        </div>

        {/* Right Column: Asymmetric Organic Curved Image Cards */}
        <div className="lg:col-span-6 relative flex flex-col sm:flex-row items-center justify-end gap-6">
          {/* Smaller Bottom Floating Card */}
          <div
            ref={card1Ref}
            onMouseMove={(e) => handleCardMouseMove(e, card1Ref)}
            onMouseLeave={() => handleCardMouseLeave(card1Ref)}
            className="w-full sm:w-[240px] aspect-[3/4] relative bg-[#1B231A] border border-[#C5A880]/20 rounded-[2.5rem] overflow-hidden shadow-2xl self-end -mb-8 z-20 transition-all duration-300 hover:border-[#C5A880]/50"
            data-cursor-text="VIEW"
          >
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85"
              alt="Architectural details"
              fill
              className="object-cover transition-transform duration-700 hover:scale-110"
              sizes="300px"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-5 text-white">
              <span className="text-[9px] font-mono uppercase tracking-widest text-[#C5A880]">INTERIOR CANOPY</span>
              <p className="font-serif text-sm">Serene Pavilion</p>
            </div>
          </div>

          {/* Main Large Asymmetric Curved Card */}
          <div
            ref={card2Ref}
            onMouseMove={(e) => handleCardMouseMove(e, card2Ref)}
            onMouseLeave={() => handleCardMouseLeave(card2Ref)}
            className="w-full sm:w-[380px] aspect-[3/4] relative bg-[#1B231A] border border-[#C5A880]/30 rounded-[3rem] overflow-hidden shadow-2xl z-10 transition-all duration-300 hover:border-[#C5A880]/60"
            data-cursor-text="VIEW"
          >
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85"
              alt="Belgrade Arbor inspired main facade"
              fill
              className="object-cover transition-transform duration-700 hover:scale-110"
              sizes="400px"
              priority
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 text-white">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A880]">FEATURED STRUCTURE</span>
              <h3 className="font-serif text-2xl text-[#F2F0E6]">Belgrade Arbor Residence</h3>
              <p className="text-xs font-light text-[#A3A89E] mt-1">Kyoto, Japan • 2026</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Progress Bar & Scroll Cue */}
      <div className="max-w-[1400px] mx-auto w-full relative z-10 flex items-center justify-between pt-12 border-t border-[#C5A880]/15">
        <div className="flex items-center gap-4">
          <div className="w-24 h-[2px] bg-[#2A3628] relative overflow-hidden">
            <div className="h-full bg-[#C5A880] w-1/3 animate-pulse" />
          </div>
          <span className="text-[10px] font-mono text-[#8F9E7B]">01</span>
        </div>

        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#8F9E7B]">
          <span>SCROLL TO EXPLORE</span>
          <span className="text-[#C5A880]">↓</span>
        </div>
      </div>
    </section>
  );
}
