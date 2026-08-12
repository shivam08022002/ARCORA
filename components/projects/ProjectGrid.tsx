import { Project } from '@/types/project';
import ProjectCard from './ProjectCard';

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <div className="py-24 text-center border-t border-b border-grey-200 my-12">
        <p className="font-serif text-2xl text-grey-400 mb-2">No projects found</p>
        <p className="text-sm text-grey-500 font-light">Try adjusting your search or category filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 py-12">
      {projects.map((project, index) => {
        // Asymmetric pattern calculation
        // 0: full column 8 (left)
        // 1: column 4 (right, top offset)
        // 2: column 6
        // 3: column 6
        const cycle = index % 5;
        let colClass = 'md:col-span-6';
        let aspect: 'standard' | 'tall' | 'wide' = 'standard';
        let marginClass = '';

        if (cycle === 0) {
          colClass = 'md:col-span-7';
          aspect = 'wide';
        } else if (cycle === 1) {
          colClass = 'md:col-span-5';
          aspect = 'tall';
          marginClass = 'md:mt-16';
        } else if (cycle === 2) {
          colClass = 'md:col-span-6';
          aspect = 'standard';
        } else if (cycle === 3) {
          colClass = 'md:col-span-6';
          aspect = 'standard';
        } else if (cycle === 4) {
          colClass = 'md:col-span-12';
          aspect = 'wide';
        }

        return (
          <div key={project.id} className={`${colClass} ${marginClass}`}>
            <ProjectCard project={project} aspectRatio={aspect} />
          </div>
        );
      })}
    </div>
  );
}
