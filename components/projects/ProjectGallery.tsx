'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ProjectMedia } from '@/types/project';

interface ProjectGalleryProps {
  media: ProjectMedia[];
}

export default function ProjectGallery({ media }: ProjectGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!media || media.length === 0) return null;

  const activeMedia = lightboxIndex !== null ? media[lightboxIndex] : null;

  return (
    <>
      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-12">
        {media.map((item, idx) => (
          <div
            key={idx}
            onClick={() => setLightboxIndex(idx)}
            className="group relative aspect-[4/3] bg-grey-100 overflow-hidden cursor-pointer"
          >
            <Image
              src={item.url}
              alt={item.caption || `Gallery item ${idx + 1}`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {item.type === 'drawing' && (
              <div className="absolute top-3 left-3 bg-black text-white text-[9px] uppercase font-mono px-2 py-1">
                Drawing
              </div>
            )}
            {item.caption && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-xs font-light">
                {item.caption}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && activeMedia && (
        <div className="fixed inset-0 z-[300] bg-black/95 flex flex-col justify-between p-6 md:p-12">
          {/* Top Bar */}
          <div className="flex items-center justify-between text-white">
            <span className="text-xs font-mono">
              {lightboxIndex + 1} / {media.length}
            </span>
            <button
              onClick={() => setLightboxIndex(null)}
              className="text-xs uppercase font-medium tracking-[0.2em] hover:opacity-60 transition-opacity cursor-pointer"
            >
              Close ✕
            </button>
          </div>

          {/* Main Content */}
          <div className="relative flex-1 my-6 flex items-center justify-center">
            <div className="relative w-full h-full max-w-5xl max-h-[80vh]">
              <Image
                src={activeMedia.url}
                alt={activeMedia.caption || ''}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>

            {/* Prev / Next controls */}
            {media.length > 1 && (
              <>
                <button
                  onClick={() => setLightboxIndex((lightboxIndex - 1 + media.length) % media.length)}
                  className="absolute left-4 text-white text-2xl p-4 hover:opacity-60 transition-opacity cursor-pointer"
                  aria-label="Previous image"
                >
                  ←
                </button>
                <button
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % media.length)}
                  className="absolute right-4 text-white text-2xl p-4 hover:opacity-60 transition-opacity cursor-pointer"
                  aria-label="Next image"
                >
                  →
                </button>
              </>
            )}
          </div>

          {/* Bottom Caption */}
          {activeMedia.caption && (
            <p className="text-center text-white/70 text-xs font-light tracking-wide">
              {activeMedia.caption}
            </p>
          )}
        </div>
      )}
    </>
  );
}
