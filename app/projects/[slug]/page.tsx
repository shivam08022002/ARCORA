import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getProjectBySlug, getRelatedProjects } from '@/lib/api';
import ChapterNav from '@/components/projects/ChapterNav';
import HighlightsGrid from '@/components/projects/HighlightsGrid';
import ProjectGallery from '@/components/projects/ProjectGallery';
import NearbyPlaces from '@/components/projects/NearbyPlaces';
import ProjectMap from '@/components/projects/ProjectMap';
import ConstructionTracker from '@/components/projects/ConstructionTracker';
import RelatedProjects from '@/components/projects/RelatedProjects';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = getRelatedProjects(slug, 3);
  const isUnderConstruction = project.status === 'under_construction';

  // Chapters definition for nav
  const chapters = [
    { id: 'chapter-overview', label: 'Overview' },
    { id: 'chapter-concept', label: 'Concept & Site' },
    { id: 'chapter-highlights', label: 'Highlights' },
    { id: 'chapter-gallery', label: 'Gallery' },
    { id: 'chapter-specs', label: 'Specifications' },
    { id: 'chapter-location', label: 'Location' },
  ];

  return (
    <div className="relative pt-24 pb-24">
      {/* Floating Sticky Chapter Nav */}
      <ChapterNav chapters={chapters} />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Back Link */}
        <div className="mb-12">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-grey-400 hover:text-black transition-colors"
          >
            ← Back to All Projects
          </Link>
        </div>

        {/* --- CHAPTER 1: OVERVIEW --- */}
        <section id="chapter-overview" className="scroll-mt-32 pb-16">
          <div className="mb-8">
            <span className="text-[10px] font-mono text-grey-400 uppercase tracking-[0.2em]">
              {project.category} • {project.location.city}, {project.location.country}
            </span>
            <h1 className="font-serif text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.03em] mt-3 mb-6">
              {project.title}
            </h1>
            <p className="font-serif italic text-xl md:text-2xl text-grey-600 max-w-2xl">
              {project.subtitle}
            </p>
          </div>

          {/* Full-bleed Hero Media */}
          <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-grey-100 my-8 overflow-hidden">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </div>

          {/* Key Specs Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-b border-grey-200 my-8">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-grey-400">Year</p>
              <p className="font-serif text-lg text-black mt-1">
                {isUnderConstruction ? 'Under Construction' : project.details.yearCompleted || '—'}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-grey-400">Site Area</p>
              <p className="font-serif text-lg text-black mt-1">
                {project.details.siteAreaSqFt.toLocaleString()} sq ft
              </p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-grey-400">Built-Up Area</p>
              <p className="font-serif text-lg text-black mt-1">
                {project.details.builtUpAreaSqFt.toLocaleString()} sq ft
              </p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-grey-400">Principal Architect</p>
              <p className="font-serif text-lg text-black mt-1">
                {project.details.principalArchitect}
              </p>
            </div>
          </div>

          {/* Construction Tracker (If applicable) */}
          {isUnderConstruction && (
            <ConstructionTracker milestones={project.constructionMilestones} />
          )}
        </section>

        {/* --- CHAPTER 2: CONCEPT & SITE --- */}
        <section id="chapter-concept" className="scroll-mt-32 py-16 border-t border-grey-200">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-4">
              <span className="text-xs font-mono text-grey-400">02 /</span>
              <h2 className="font-serif text-3xl md:text-4xl mt-2">
                Concept & Site
              </h2>
            </div>
            <div className="md:col-span-8 space-y-6">
              <p className="font-serif text-xl md:text-2xl text-black leading-snug">
                &ldquo;{project.description.tagline}&rdquo;
              </p>
              <p className="text-sm md:text-base font-light text-grey-600 leading-relaxed">
                {project.description.summary}
              </p>
              <p className="text-sm md:text-base font-light text-grey-500 leading-relaxed">
                {project.description.full}
              </p>
            </div>
          </div>
        </section>

        {/* --- CHAPTER 3: HIGHLIGHTS --- */}
        <section id="chapter-highlights" className="scroll-mt-32 py-16 border-t border-grey-200">
          <div className="mb-12">
            <span className="text-xs font-mono text-grey-400">03 /</span>
            <h2 className="font-serif text-3xl md:text-4xl mt-2">
              Architectural Highlights
            </h2>
          </div>
          <HighlightsGrid highlights={project.highlights} />
        </section>

        {/* --- CHAPTER 4: GALLERY --- */}
        <section id="chapter-gallery" className="scroll-mt-32 py-16 border-t border-grey-200">
          <div className="mb-8">
            <span className="text-xs font-mono text-grey-400">04 /</span>
            <h2 className="font-serif text-3xl md:text-4xl mt-2">
              Media & Drawings Gallery
            </h2>
          </div>
          <ProjectGallery media={project.media} />
        </section>

        {/* --- CHAPTER 5: SPECIFICATIONS --- */}
        <section id="chapter-specs" className="scroll-mt-32 py-16 border-t border-grey-200">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <span className="text-xs font-mono text-grey-400">05 /</span>
              <h2 className="font-serif text-3xl md:text-4xl mt-2">
                Technical Specs
              </h2>
            </div>
            <div className="md:col-span-8">
              <div className="divide-y divide-grey-200 border-t border-b border-grey-200">
                {project.specifications.map((spec, idx) => (
                  <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-xs font-mono uppercase tracking-[0.15em] text-grey-400">
                      {spec.label}
                    </span>
                    <span className="text-sm font-light text-black">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- CHAPTER 6: LOCATION --- */}
        <section id="chapter-location" className="scroll-mt-32 py-16 border-t border-grey-200">
          <div className="mb-8">
            <span className="text-xs font-mono text-grey-400">06 /</span>
            <h2 className="font-serif text-3xl md:text-4xl mt-2">
              Location & Context
            </h2>
          </div>

          <NearbyPlaces
            nearby={project.location.nearbyPlaces}
            address={project.location.address}
            city={project.location.city}
            country={project.location.country}
          />

          <ProjectMap
            coordinates={project.location.coordinates}
            city={project.location.city}
            title={project.title}
          />
        </section>

        {/* Related Projects */}
        <RelatedProjects projects={related} />
      </div>
    </div>
  );
}
