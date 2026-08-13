'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ProjectMedia } from '@/types/project';
import { X, Maximize2 } from 'lucide-react';

interface ProjectGalleryProps {
  media: ProjectMedia[];
}

export default function ProjectGallery({ media }: ProjectGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (!media || media.length === 0) return null;

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-6">
        {media.map((item, index) => (
          <div
            key={index}
            onClick={() => setSelectedIndex(index)}
            className="group relative aspect-[4/3] rounded-[28px] overflow-hidden bg-forest-deep border border-gold/30 shadow-xl cursor-pointer"
            data-magnetic
          >
            <Image
              src={item.url}
              alt={item.caption || `Gallery media ${index + 1}`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-[#141A12]/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-6">
              <span className="self-end p-2.5 rounded-full bg-gold/90 text-cream shadow-lg">
                <Maximize2 size={16} />
              </span>
              <span className="text-xs font-sans text-cream font-medium">
                {item.caption || 'View Fullscreen'}
              </span>
            </div>
            {item.type === 'drawing' && (
              <span className="absolute top-4 left-4 bg-[#141A12]/90 text-gold text-[9px] font-sans font-semibold uppercase tracking-[0.2em] px-3.5 py-1 rounded-full border border-gold/40 shadow-md">
                Drawing
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 z-[300] bg-ink/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 md:p-12">
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-6 right-6 sm:top-8 sm:right-8 w-12 h-12 rounded-full border border-gold/40 bg-[#141A12]/80 text-cream hover:text-gold hover:border-gold transition-colors flex items-center justify-center shadow-2xl"
            data-magnetic
          >
            <X size={24} />
          </button>

          <div className="relative w-full max-w-5xl aspect-[16/10] max-h-[80vh]">
            <Image
              src={media[selectedIndex].url}
              alt={media[selectedIndex].caption || ''}
              fill
              className="object-contain"
              sizes="100vw"
            />
            {media[selectedIndex].caption && (
              <div className="absolute -bottom-10 inset-x-0 text-center">
                <p className="text-xs sm:text-sm font-sans text-cream/90 font-medium">
                  {media[selectedIndex].caption}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
