'use client';

import { Project } from '@/types/project';
import { MinimalProjectCard } from './ProjectScrollShowcase';

interface ProjectCardProps {
  project: Project;
  aspectRatio?: 'standard' | 'tall' | 'wide';
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return <MinimalProjectCard project={project} />;
}
