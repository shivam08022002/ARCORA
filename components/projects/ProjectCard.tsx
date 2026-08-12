'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/types/project';

interface ProjectCardProps {
  project: Project;
  aspectRatio?: 'standard' | 'tall' | 'wide';
}

export default function ProjectCard({ project, aspectRatio = 'standard' }: ProjectCardProps) {
  const isUnderConstruction = project.status === 'under_construction';

  const aspectClasses = {
    standard: 'aspect-[4/3]',
    tall: 'aspect-[3/4]',
    wide: 'aspect-[16/9]',
  }[aspectRatio];

  const CardContent = (
    <div className="group relative block overflow-hidden">
      {/* Image container */}
      <div className={`relative w-full ${aspectClasses} bg-grey-100 overflow-hidden`}>
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className={`object-cover transition-transform duration-700 ease-out ${
            isUnderConstruction ? 'grayscale opacity-75' : 'group-hover:scale-105'
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Status Tag for Under Construction */}
        {isUnderConstruction && (
          <div className="absolute top-4 left-4 z-10 bg-black text-white text-[10px] uppercase font-medium tracking-[0.2em] px-3 py-1.5">
            Coming Soon
          </div>
        )}
      </div>

      {/* Meta info below image */}
      <div className="pt-4 pb-2">
        <div className="flex items-baseline justify-between gap-4 mb-1">
          <h3 className="font-serif text-xl md:text-2xl text-black group-hover:text-grey-600 transition-colors">
            {project.title}
          </h3>
          <span className="text-xs font-mono text-grey-400 shrink-0">
            {isUnderConstruction ? '2026' : project.details.yearCompleted || '—'}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs text-grey-500 font-light">
          <span>{project.location.city}, {project.location.country}</span>
          <span className="capitalize">{project.category}</span>
        </div>
      </div>
    </div>
  );

  if (isUnderConstruction) {
    return <div className="cursor-default">{CardContent}</div>;
  }

  return <Link href={`/projects/${project.slug}`}>{CardContent}</Link>;
}
