'use client';

import { use } from 'react';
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
import { ArrowLeft, MapPin, ArrowRight } from 'lucide-react';
import { useContact } from '@/context/ContactContext';
import './project-detail.css';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = use(params);
  const project = getProjectBySlug(slug);
  const { openContact } = useContact();

  if (!project) {
    notFound();
  }

  const related = getRelatedProjects(slug);
  const isUnderConstruction = project.status === 'under_construction';

  const chapters = [
    { id: 'chapter-overview', label: 'Overview' },
    { id: 'chapter-concept', label: 'Concept & Site' },
    { id: 'chapter-highlights', label: 'Highlights' },
    { id: 'chapter-gallery', label: 'Gallery' },
    { id: 'chapter-specs', label: 'Specifications' },
    { id: 'chapter-location', label: 'Location' },
  ];

  return (
    <div className="pk-pdt-page">
      {/* Floating Sticky Chapter Nav */}
      <ChapterNav chapters={chapters} />

      {/* Floating Inquire Button */}
      <button
        onClick={openContact}
        className="pk-pdt-sticky-cta"
      >
        <span>Inquire About Project</span>
        <ArrowRight size={14} />
      </button>

      {/* --- CHAPTER 1: OVERVIEW (Cream) --- */}
      <section id="chapter-overview" className="pk-pdt-section-cream scroll-mt-24">
        <div className="pk-pdt-container">
          {/* Back Link */}
          <div>
            <Link
              href="/work"
              className="pk-pdt-back-link"
              data-magnetic
            >
              <ArrowLeft size={13} />
              <span>Back to All Projects</span>
            </Link>
          </div>

          <div className="pk-pdt-hero-header">
            <div className="pk-pdt-badge-row">
              <MapPin size={14} style={{ color: '#D4B07B' }} />
              <span className="pk-pdt-eyebrow">
                01 / OVERVIEW · {project.category} · {project.location.city}, {project.location.country}
              </span>
            </div>
            <h1 className="pk-pdt-title">
              {project.title}
            </h1>
            <p className="pk-pdt-subtitle">
              “{project.subtitle}”
            </p>
          </div>

          {/* Hero Media */}
          <div className="pk-pdt-hero-frame">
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
          <div className="pk-pdt-specs-bar">
            <div className="pk-pdt-spec-item">
              <span className="pk-pdt-spec-label">Completion Year</span>
              <span className="pk-pdt-spec-val">
                {isUnderConstruction ? 'Under Construction' : project.details.yearCompleted || '—'}
              </span>
            </div>
            <div className="pk-pdt-spec-item">
              <span className="pk-pdt-spec-label">Site Area</span>
              <span className="pk-pdt-spec-val">
                {project.details.siteAreaSqFt.toLocaleString()} sq ft
              </span>
            </div>
            <div className="pk-pdt-spec-item">
              <span className="pk-pdt-spec-label">Built-Up Area</span>
              <span className="pk-pdt-spec-val">
                {project.details.builtUpAreaSqFt.toLocaleString()} sq ft
              </span>
            </div>
            <div className="pk-pdt-spec-item">
              <span className="pk-pdt-spec-label">Principal Architect</span>
              <span className="pk-pdt-spec-val">
                {project.details.principalArchitect}
              </span>
            </div>
          </div>

          {/* Construction Tracker */}
          {isUnderConstruction && (
            <ConstructionTracker milestones={project.constructionMilestones} />
          )}
        </div>
      </section>

      {/* --- CHAPTER 2: CONCEPT & SITE (Forest) --- */}
      <section id="chapter-concept" className="pk-pdt-section-forest scroll-mt-24">
        <div className="pk-pdt-container">
          <div className="pk-pdt-concept-grid">
            <div>
              <span className="pk-pdt-eyebrow">02 / CHAPTER</span>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-cream mt-1">
                Concept &amp; Site Strategy
              </h2>
            </div>
            <div>
              <p className="pk-pdt-concept-tagline">
                “{project.description.tagline}”
              </p>
              <p className="pk-pdt-text-body" style={{ marginBottom: 20 }}>
                {project.description.summary}
              </p>
              <p className="pk-pdt-text-full">
                {project.description.full}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CHAPTER 3: HIGHLIGHTS (Cream) --- */}
      <section id="chapter-highlights" className="pk-pdt-section-cream scroll-mt-24">
        <div className="pk-pdt-container">
          <div style={{ marginBottom: 24 }}>
            <span className="pk-pdt-eyebrow">03 / CHAPTER</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-ink mt-1">
              Architectural Highlights
            </h2>
          </div>
          <HighlightsGrid highlights={project.highlights} />
        </div>
      </section>

      {/* --- CHAPTER 4: GALLERY (Forest) --- */}
      <section id="chapter-gallery" className="pk-pdt-section-forest scroll-mt-24">
        <div className="pk-pdt-container">
          <div style={{ marginBottom: 24 }}>
            <span className="pk-pdt-eyebrow">04 / CHAPTER</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-cream mt-1">
              Media &amp; Drawings Gallery
            </h2>
          </div>
          <ProjectGallery media={project.media} />
        </div>
      </section>

      {/* --- CHAPTER 5: SPECIFICATIONS (Cream) --- */}
      <section id="chapter-specs" className="pk-pdt-section-cream scroll-mt-24">
        <div className="pk-pdt-container">
          <div className="pk-pdt-concept-grid">
            <div>
              <span className="pk-pdt-eyebrow">05 / CHAPTER</span>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-ink mt-1">
                Technical Specifications
              </h2>
            </div>
            <div>
              <div className="pk-pdt-specs-table">
                {project.specifications.map((spec, idx) => (
                  <div key={idx} className="pk-pdt-specs-row">
                    <span className="pk-pdt-specs-row-label">
                      {spec.label}
                    </span>
                    <span className="pk-pdt-specs-row-val">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CHAPTER 6: LOCATION (Forest) --- */}
      <section id="chapter-location" className="pk-pdt-section-forest scroll-mt-24">
        <div className="pk-pdt-container">
          <div style={{ marginBottom: 24 }}>
            <span className="pk-pdt-eyebrow">06 / CHAPTER</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-cream mt-1">
              Location &amp; Microclimate Context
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
        </div>
      </section>

      {/* Related Projects (Cream) */}
      <div className="pk-pdt-section-cream">
        <div className="pk-pdt-container">
          <RelatedProjects projects={related} />
        </div>
      </div>
    </div>
  );
}
