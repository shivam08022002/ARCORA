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
  { id: '7', title: 'Terra Nova Centre', url: '/images/projects/terra-nova-cultural-centre.jpg', type: 'cover' },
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
    <div className="ad-page">
      <div className="ad-stack">
        <div className="ad-header">
          <div>
            <p className="ad-header-pretitle">Assets</p>
            <h1 className="ad-header-title">Media Library</h1>
            <p className="ad-header-subtitle">High-resolution photography, architectural drawings, and renders</p>
          </div>
          <button className="ad-btn ad-btn-primary">+ Upload Media</button>
        </div>

        {/* Filter */}
        <div className="ad-filter-bar">
          {['all', 'cover', 'highlight', 'gallery'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`ad-filter-pill ${filter === cat ? 'ad-filter-pill-active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="ad-grid-media">
          {filtered.map((item) => (
            <div key={item.id} className="ad-media-card">
              <div className="ad-media-thumb">
                <Image src={item.url} alt={item.title} fill sizes="200px" />
                <span className="ad-media-type">{item.type}</span>
              </div>
              <div className="ad-media-info">
                <p>{item.title}</p>
                <p>{item.url}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
