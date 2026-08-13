'use client';

import { MagneticText } from '@/components/ui/morphing-cursor';
import './philosophy.css';

export default function Philosophy() {
  return (
    <section className="pk-phil-section">
      <div className="pk-phil-container">
        <span className="pk-phil-eyebrow">Our Belief</span>
        <h2 className="pk-phil-quote">
          A building should be more beautiful in twenty years than the day it opens.
          We design for{' '}
          <em style={{ fontStyle: 'italic', fontFamily: 'var(--font-serif)', fontWeight: 300, color: '#D4B07B' }}>patina</em>,
          for weathering, for the slow accumulation of life&apos;s evidence on a surface.
        </h2>
        
        <div style={{ margin: '32px 0 16px 0', display: 'flex', justifyContent: 'center' }}>
          <MagneticText text="ARCORA ARCHITECTURE" hoverText="SUSTAINABLE ELEGANCE" />
        </div>

        <div className="pk-phil-footer">
          <span className="pk-phil-line" />
          <p className="pk-phil-principle">
            STUDIO PRINCIPLE
          </p>
          <span className="pk-phil-line" />
        </div>
      </div>
    </section>
  );
}
