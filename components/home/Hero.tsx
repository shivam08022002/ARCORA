'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { useContact } from '@/context/ContactContext';
import { MagneticText } from '@/components/ui/morphing-cursor';
import './hero.css';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineArtRef = useRef<SVGSVGElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { openContact } = useContact();

  useEffect(() => {
    const tl = gsap.timeline({ delay: 2 });

    tl.to(videoRef.current, {
      opacity: 1,
      duration: 1.8,
      ease: 'power2.inOut',
    }, 0);

    tl.to(lineArtRef.current, {
      opacity: 0,
      duration: 1.4,
      ease: 'power2.in',
    }, 0.4);

    tl.to(overlayRef.current, {
      opacity: 1,
      duration: 1.4,
      ease: 'power2.in',
    }, 0.6);

    if (contentRef.current) {
      const els = contentRef.current.querySelectorAll('.hero-animate');
      tl.fromTo(els,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out' },
        1.2
      );
    }

    gsap.to(videoRef.current, {
      scale: 1.08,
      duration: 22,
      ease: 'none',
      repeat: -1,
      yoyo: true,
    });
  }, []);

  return (
    <section ref={sectionRef} className="pk-hero-section">
      {/* Layer 1: Line-art architectural elevation */}
      <svg
        ref={lineArtRef}
        className="absolute inset-0 w-full h-full z-[1]"
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <line x1="0" y1="680" x2="1440" y2="680" stroke="#D4B07B" strokeWidth="0.5" opacity="0.4"/>
        <rect x="320" y="340" width="800" height="340" fill="none" stroke="#D4B07B" strokeWidth="1" opacity="0.5"/>
        <line x1="280" y1="340" x2="720" y2="200" stroke="#D4B07B" strokeWidth="0.8" opacity="0.6"/>
        <line x1="720" y1="200" x2="1160" y2="340" stroke="#D4B07B" strokeWidth="0.8" opacity="0.6"/>
        {[400, 520, 640, 760, 880, 1000].map((x, i) => (
          <rect key={i} x={x} y="400" width="40" height="180" fill="none" stroke="#D4B07B" strokeWidth="0.6" opacity="0.4"/>
        ))}
        <rect x="680" y="500" width="80" height="180" fill="none" stroke="#D4B07B" strokeWidth="0.8" opacity="0.5"/>
        <line x1="320" y1="720" x2="1120" y2="720" stroke="#bcbcbc" strokeWidth="0.4" strokeDasharray="4 4"/>
        <text x="720" y="740" textAnchor="middle" fill="#bcbcbc" fontSize="10" fontFamily="Inter, sans-serif" opacity="0.6">24.00m</text>
        {[200, 1280].map((x, i) => (
          <g key={`tree-${i}`}>
            <line x1={x} y1="580" x2={x} y2="680" stroke="#D4B07B" strokeWidth="0.6" opacity="0.35"/>
            <circle cx={x} cy="560" r="30" fill="none" stroke="#D4B07B" strokeWidth="0.6" opacity="0.3"/>
            <circle cx={x} cy="540" r="20" fill="none" stroke="#D4B07B" strokeWidth="0.5" opacity="0.25"/>
          </g>
        ))}
        <text x="260" y="500" fill="#D4B07B" fontSize="9" fontFamily="Inter, sans-serif" opacity="0.5" transform="rotate(-90, 260, 500)">ELEVATION — SOUTH</text>
      </svg>

      {/* Layer 2: Background video */}
      <div className="pk-hero-video-wrap">
        <video
          ref={videoRef}
          autoPlay muted loop playsInline preload="auto"
          className="pk-hero-video"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Layer 3: Gradient Overlay */}
      <div ref={overlayRef} className="pk-hero-overlay" />

      {/* Layer 4: Content */}
      <div ref={contentRef} className="pk-hero-content">
        <div className="pk-hero-text-block">
          {/* Badge */}
          <div className="hero-animate pk-hero-badge">
            <svg width="14" height="14" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="10" r="4" fill="#D4B07B"/>
              <circle cx="12" cy="16" r="3.5" fill="#D4B07B" opacity="0.7"/>
              <circle cx="28" cy="16" r="3.5" fill="#D4B07B" opacity="0.7"/>
              <rect x="19" y="24" width="2" height="12" rx="1" fill="#D4B07B" opacity="0.6"/>
            </svg>
            <span className="eyebrow" style={{ color: '#D4B07B', fontSize: 11 }}>ARCORA Architecture Studio</span>
          </div>

          <h1 className="pk-hero-title hero-animate">
            Architecture defined by place,{' '}
            <em style={{ fontStyle: 'italic', fontFamily: 'var(--font-serif)', fontWeight: 300, color: '#D4B07B' }}>material honesty</em>, and the patience of time.
          </h1>

          <div className="hero-animate" style={{ margin: '16px 0 24px 0' }}>
            <MagneticText text="ARCORA ARCHITECTURE" hoverText="PASSIVE ELEGANCE" />
          </div>

          <div className="pk-hero-actions hero-animate">
            <Link
              href="#projects"
              className="pk-hero-cta"
              data-magnetic
            >
              <span>Explore 7 Featured Projects</span>
              <ArrowRight size={14} />
            </Link>
            <button
              onClick={openContact}
              className="pk-hero-secondary-link"
              data-magnetic
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              Inquire About a Project →
            </button>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="pk-hero-scroll-cue hero-animate">
          <div className="pk-hero-scroll-bar">
            <div className="pk-hero-scroll-bar-inner" />
          </div>
          <span className="pk-hero-scroll-text">
            Scroll to explore
          </span>
        </div>
      </div>
    </section>
  );
}
