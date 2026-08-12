'use client';

import { useState } from 'react';
import Image from 'next/image';

const mediaAssets = [
  { id: '1', title: 'Serene Glass Pavilion', url: '/images/projects/serene-glass-pavilion.jpg', type: 'cover' },
  { id: '2', title: 'Apex Innovation Tower', url: '/images/projects/apex-innovation-tower.jpg', type: 'cover' },
  { id: '3', title: 'Urban Oasis Park', url: '/images/projects/urban-oasis-park.jpg', type: 'cover' },
  { id: '4', title: 'The Woven House', url: '/images/projects/the-woven-house.jpg', type: 'cover' },
  { id: '5', title: 'Cloud Terrace Hotel', url: '/images/projects/cloud-terrace-hotel.jpg', type: 'cover' },
  { id: '6', title: 'Silk Corridor Residence', url: '/images/projects/silk-corridor-residence.jpg', type: 'cover' },
  { id: '7', title: 'Terra Nova Cultural Centre', url: '/images/projects/terra-nova-cultural-centre.jpg', type: 'cover' },
  { id: '8', title: 'Shore House', url: '/images/projects/shore-house.jpg', type: 'cover' },
  { id: '9', title: 'Bamboo Courtyard Detail', url: '/images/projects/sgp-highlight-1.jpg', type: 'highlight' },
  { id: '10', title: 'Floating Engawa', url: '/images/projects/sgp-highlight-2.jpg', type: 'highlight' },
  { id: '11', title: 'Cypress Lattice', url: '/images/projects/sgp-highlight-3.jpg', type: 'highlight' },
  { id: '12', title: 'Reflecting Pool View', url: '/images/projects/sgp-1.jpg', type: 'gallery' },
];

export default function AdminMediaPage() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? mediaAssets : mediaAssets.filter(m => m.type === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-xl font-bold text-white tracking-wider">MEDIA ASSET LIBRARY</h1>
          <p className="text-zinc-500 text-xs mt-1">High-resolution photography, architectural drawings, and renders</p>
        </div>
        <button className="bg-white text-black font-semibold px-4 py-2 text-xs hover:bg-zinc-200 transition-colors">
          + Upload Media
        </button>
      </div>

      <div className="flex items-center gap-4 bg-[#141414] p-4 border border-zinc-800">
        {['all', 'cover', 'highlight', 'gallery'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1 text-xs capitalize transition-colors ${
              filter === cat ? 'bg-white text-black font-bold' : 'text-zinc-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filtered.map((item) => (
          <div key={item.id} className="bg-[#141414] border border-zinc-800 group relative">
            <div className="relative aspect-[4/3] bg-zinc-900 overflow-hidden">
              <Image
                src={item.url}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform"
                sizes="200px"
              />
              <span className="absolute top-2 left-2 bg-black/80 text-white text-[9px] uppercase px-1.5 py-0.5 font-mono">
                {item.type}
              </span>
            </div>
            <div className="p-3 text-[11px]">
              <p className="font-bold text-white truncate">{item.title}</p>
              <p className="text-zinc-500 font-mono text-[9px] truncate mt-0.5">{item.url}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
