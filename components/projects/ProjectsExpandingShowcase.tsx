'use client';

import React from 'react';
import Link from 'next/link';
import { ExpandingCards, CardItem } from '@/components/ui/expanding-cards';
import { Project } from '@/types/project';
import { Building2, Home, TreePine, Landmark, Layers, Compass, Castle } from 'lucide-react';
import './projects-expanding-showcase.css';

const projectIcons = [
  <Home key="1" size={20} />,
  <Building2 key="2" size={20} />,
  <TreePine key="3" size={20} />,
  <Landmark key="4" size={20} />,
  <Layers key="5" size={20} />,
  <Compass key="6" size={20} />,
  <Castle key="7" size={20} />,
];

export default function ProjectsExpandingShowcase({ projects }: { projects: Project[] }) {
  const cardItems: CardItem[] = projects.slice(0, 7).map((project, idx) => ({
    id: project.id,
    title: project.title,
    description: `${project.location.city}, ${project.location.country} — ${project.subtitle}`,
    imgSrc: project.coverImage,
    icon: projectIcons[idx % projectIcons.length],
    linkHref: project.status === 'under_construction' ? '#' : `/projects/${project.slug}`,
    category: project.category,
    year: project.details.yearCompleted || '2026',
  }));

  return (
    <section id="projects" className="pk-showcase-section">
      <div className="pk-showcase-container">
        {/* Header */}
        <div className="pk-showcase-header">
          <div className="pk-showcase-title-block">
            <span className="pk-showcase-eyebrow">Featured Portfolio</span>
            <h2 className="pk-showcase-title">
              Selected Works <span className="pk-showcase-count">({cardItems.length})</span>
            </h2>
            <p className="pk-showcase-subtitle">
              Click any card to explore the project in depth.
            </p>
          </div>
          <Link
            href="/work"
            className="pk-showcase-archive-btn"
            data-magnetic
          >
            <span>Full Archive →</span>
          </Link>
        </div>

        {/* Cards */}
        <ExpandingCards items={cardItems} defaultActiveIndex={0} />
      </div>
    </section>
  );
}
