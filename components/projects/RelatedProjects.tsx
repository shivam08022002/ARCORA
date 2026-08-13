'use client';

import { Project } from '@/types/project';
import ProjectCard from './ProjectCard';
import Link from 'next/link';
import './related-projects.css';

interface RelatedProjectsProps {
  projects: Project[];
}

export default function RelatedProjects({ projects }: RelatedProjectsProps) {
  if (!projects || projects.length === 0) return null;

  return (
    <section className="pk-rel-section">
      <div className="pk-rel-header">
        <div>
          <span className="pk-rel-eyebrow">PORTFOLIO ARCHIVE</span>
          <h2 className="pk-rel-title">
            Explore Other Works <span style={{ opacity: 0.6, fontWeight: 300, fontSize: '0.85em' }}>({projects.length})</span>
          </h2>
        </div>
        <Link
          href="/work"
          className="pk-showcase-archive-btn"
          data-magnetic
        >
          <span>View Full Archive →</span>
        </Link>
      </div>

      {/* Grid of ALL remaining projects */}
      <div className="pk-rel-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} aspectRatio="standard" />
        ))}
      </div>
    </section>
  );
}
