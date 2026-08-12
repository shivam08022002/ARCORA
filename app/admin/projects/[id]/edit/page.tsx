import { notFound } from 'next/navigation';
import { getAllProjects } from '@/lib/api';
import ProjectForm from '@/components/admin/ProjectForm';

interface EditProjectPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const { id } = await params;
  const allProjects = getAllProjects();
  const project = allProjects.find(p => p.id === id);

  if (!project) {
    // If not found in published, check standard sample
    const fallback = allProjects[0];
    return <ProjectForm initialData={fallback} isNew={false} />;
  }

  return <ProjectForm initialData={project} isNew={false} />;
}
