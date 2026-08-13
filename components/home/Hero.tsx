'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="hero-brutal">
      <div className="hero-topline"><span>ARCORA / ARCHITECTURE STUDIO</span><span>SF — LIS — 2026</span></div>
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="section-kicker">BUILT FOR THE HUMAN SPIRIT</div>
          <h1>Architecture<br /><span>with a pulse.</span></h1>
          <p>We design places that make everyday life feel more considered — from the first line on paper to the last plant on site.</p>
          <div className="hero-actions">
            <Link href="/work" className="brutal-button">EXPLORE THE WORK ↗</Link>
            <Link href="/about" className="brutal-link">MEET THE STUDIO →</Link>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-stamp">ARCORA<br /><span>12—24</span></div>
          <div className="hero-image-frame">
            <Image src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85" alt="Angular modern residence surrounded by trees" fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div className="hero-caption"><span>01 / FEATURED</span><span>BELGRADE ARBOR RESIDENCE</span></div>
        </div>
      </div>
      <div className="hero-footer"><span>SCROLL TO EXPLORE</span><span className="hero-line" /><span>↓</span></div>
    </section>
  );
}
