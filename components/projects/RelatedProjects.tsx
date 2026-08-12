import { Project } from '@/types/project';
import ProjectCard from './ProjectCard';

interface RelatedProjectsProps {
  projects: Project[];
}

export default function RelatedProjects({ projects }: RelatedProjectsProps) {
  if (!projects || projects.length === 0) return null;

  return (
    <section className="py-24 border-t border-grey-200 mt-24">
      <div className="max-w-[1400px] mx-auto">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-grey-400 mb-4">
          Explore Further
        </p>
        <h3 className="font-serif text-3xl md:text-4xl mb-12">
          Related Projects
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map(p => (
            <ProjectCard key={p.id} project={p} aspectRatio="standard" />
          ))}
        </div>
      </div>
    </section>
  );
}
