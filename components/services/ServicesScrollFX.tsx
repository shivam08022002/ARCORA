'use client';

import React from 'react';
import Link from 'next/link';
import { FullScreenScrollFX } from '@/components/ui/full-screen-scroll-fx';
import { ArrowRight } from 'lucide-react';

const servicesData = [
  {
    id: 'arch-design',
    leftLabel: '01 / PRACTICE',
    title: 'Architectural Design',
    rightLabel: 'Full Scope',
    background: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
  },
  {
    id: 'interior-craft',
    leftLabel: '02 / PRACTICE',
    title: 'Interior Craft',
    rightLabel: 'Joinery & FF&E',
    background: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85',
  },
  {
    id: 'landscape-urbanism',
    leftLabel: '03 / PRACTICE',
    title: 'Landscape & Urbanism',
    rightLabel: 'Ecology',
    background: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1800&q=85',
  },
  {
    id: 'consulting',
    leftLabel: '04 / PRACTICE',
    title: 'Consulting & Feasibility',
    rightLabel: 'Zero Carbon',
    background: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85',
  },
];

export default function ServicesScrollFX() {
  return (
    <section id="services" className="relative border-b border-gold/15 w-full">
      <FullScreenScrollFX
        sections={servicesData}
        header={
          <div className="space-y-2 text-center md:text-left">
            <span className="eyebrow text-gold text-xs block tracking-[0.25em]">OUR DISCIPLINES</span>
            <span className="font-display font-bold text-cream text-3xl md:text-5xl">CAPABILITIES & SCOPE</span>
          </div>
        }
        footer={
          <div className="pt-4 flex justify-center md:justify-start">
            <Link
              href="#contact"
              className="pill-cta py-3.5 px-8 text-xs inline-flex items-center gap-2 bg-gold text-[#0D110C] hover:bg-gold-bright border-gold shadow-xl"
              data-magnetic
            >
              <span>INQUIRE ABOUT A COMMISSION</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        }
        showProgress={true}
        durations={{ change: 0.7, snap: 800 }}
      />
    </section>
  );
}
