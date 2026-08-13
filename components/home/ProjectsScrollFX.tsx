'use client';

import React from 'react';
import Link from 'next/link';
import { FullScreenScrollFX } from '@/components/ui/full-screen-scroll-fx';
import { getAllProjects } from '@/lib/api';

export default function ProjectsScrollFX() {
  const projects = getAllProjects().slice(0, 6);

  const sections = projects.map((p) => ({
    id: p.slug,
    leftLabel: p.location.city,
    title: p.title,
    rightLabel: p.category,
    background: p.coverImage,
  }));

  return (
    <section className="relative">
      <FullScreenScrollFX
        sections={sections}
        header={
          <div className="space-y-2">
            <span className="eyebrow text-gold text-xs block tracking-[0.25em]">PORTFOLIO SHOWCASE</span>
            <span className="font-display font-bold text-cream text-3xl md:text-5xl">SELECTED WORKS</span>
          </div>
        }
        footer={
          <div className="pt-4">
            <Link
              href="/work"
              className="pill-cta py-3 px-8 text-xs inline-block"
              data-magnetic
            >
              EXPLORE ALL PROJECTS →
            </Link>
          </div>
        }
        showProgress={true}
        durations={{ change: 0.7, snap: 800 }}
      />
    </section>
  );
}
