'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Timeline, TimelineEntry } from '@/components/ui/timeline';
import { Project } from '@/types/project';
import { MapPin, ArrowRight } from 'lucide-react';

export default function HomeFeaturedTimeline({ projects }: { projects: Project[] }) {
  const top3 = projects.slice(0, 3);

  const timelineData: TimelineEntry[] = top3.map((project) => {
    // Collect up to 3 images per project (coverImage + media items)
    const galleryImages = [
      project.coverImage,
      ...(project.media ? project.media.map(m => m.url).filter(url => url !== project.coverImage) : [])
    ].slice(0, 3);

    return {
      title: `${project.details.yearCompleted || '2026'} · ${project.location.city}`,
      content: (
        <div className="space-y-6 bg-forest-deep/90 p-6 md:p-10 rounded-[32px] border border-gold/30 shadow-2xl backdrop-blur-md">
          {/* Header & Tagline */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-gold shrink-0" />
              <span className="eyebrow text-gold text-xs">
                {project.location.city}, {project.location.country} · {project.category}
              </span>
            </div>

            <h3 className="font-display text-2xl md:text-4xl font-bold text-cream">
              {project.title}
            </h3>
            <p className="font-serif italic text-base text-gold font-light">
              “{project.description.tagline}”
            </p>
          </div>

          {/* Multi-Photo Grid / Stack (Primary large photo + 2 secondary photos) */}
          <div className="space-y-3">
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-gold/20 bg-forest group">
              <Image
                src={galleryImages[0]}
                alt={`${project.title} primary view`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute top-3 right-3 bg-forest-deep/80 backdrop-blur-md px-3 py-1 rounded-full border border-gold/30 text-[9px] font-sans text-gold">
                Exterior View
              </div>
            </div>

            {/* Secondary photos grid */}
            {galleryImages.length > 1 && (
              <div className="grid grid-cols-2 gap-3">
                {galleryImages.slice(1).map((imgUrl, imgIdx) => (
                  <div key={imgIdx} className="relative aspect-[16/10] rounded-xl overflow-hidden border border-gold/20 bg-forest group">
                    <Image
                      src={imgUrl}
                      alt={`${project.title} gallery detail ${imgIdx + 1}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                    <div className="absolute bottom-2 left-2 bg-forest-deep/80 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-gold/20 text-[8px] font-sans text-cream/80">
                      {imgIdx === 0 ? 'Interior Detail' : 'Material Craft'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <p className="font-sans text-xs md:text-sm text-cream/80 font-light leading-relaxed">
            {project.description.summary}
          </p>

          {/* Key Specs & Action */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-gold/20">
            <div className="flex items-center gap-4 text-xs font-sans text-cream/70">
              <span>Site: <strong className="text-cream">{project.details.siteAreaSqFt.toLocaleString()} sq ft</strong></span>
              <span>•</span>
              <span>Built: <strong className="text-cream">{project.details.builtUpAreaSqFt.toLocaleString()} sq ft</strong></span>
            </div>
            <Link
              href={`/projects/${project.slug}`}
              className="pill-cta py-3 px-7 text-xs inline-flex items-center justify-center gap-2 bg-gold text-cream hover:bg-gold/90 border-gold shadow-md"
              data-magnetic
            >
              <span>Explore Project</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      ),
    };
  });

  return <Timeline data={timelineData} />;
}
