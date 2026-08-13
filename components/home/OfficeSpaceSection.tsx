'use client';

import React from 'react';
import Image from 'next/image';
import { Building2, ArrowRight } from 'lucide-react';
import { useContact } from '@/context/ContactContext';
import './office-space-section.css';

interface StudioPhoto {
  id: string;
  title: string;
  location: string;
  caption: string;
  image: string;
  isFeatured?: boolean;
}

const FEATURED_STUDIO_PHOTOS: StudioPhoto[] = [
  {
    id: 'mumbai-1',
    title: 'Central Drafting Atelier & Light Vault',
    location: 'MUMBAI, INDIA',
    caption: 'Daylight-oriented drafting tables & 1:1 joinery prototype mockups in Lower Parel Mill Campus.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    isFeatured: true,
  },
  {
    id: 'mumbai-2',
    title: 'Material Archives & Stone Samples Bay',
    location: 'MUMBAI, INDIA',
    caption: 'Curated natural basalt, limestone, and hand-woven silk textile library for material exploration.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85',
    isFeatured: true,
  },
  {
    id: 'lisbon-1',
    title: 'Historic Vaulted Joinery Workshop',
    location: 'LISBON, PORTUGAL',
    caption: '18th-century stone archways integrated with timber joinery workstations in Chiado district.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'lisbon-2',
    title: 'Architectural Modelmaking Studio',
    location: 'LISBON, PORTUGAL',
    caption: 'Laser-cutting & physical basswood massing model bench overlooking the Tagus River.',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'tokyo-1',
    title: 'Cypress Lattice & Microclimate Lab',
    location: 'TOKYO, JAPAN',
    caption: 'Aoyama research wing testing timber diagrids, passive air gaps, and seismic glass envelopes.',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80',
  },
];

export default function OfficeSpaceSection() {
  const { openContact } = useContact();

  return (
    <section className="pk-off-section" id="studio">
      <div className="pk-off-container">
        {/* Header */}
        <div className="pk-off-header">
          <div className="pk-off-eyebrow">
            <Building2 size={13} />
            <span>OUR SANCTUARIES</span>
          </div>
          <h2 className="pk-off-title">
            Where architecture comes to life.
          </h2>
          <p className="pk-off-subtitle">
            Explore our physical ateliers across Mumbai, Lisbon, and Tokyo — designed as daylight-filled sanctuaries for material experimentation, 1:1 joinery mockups, and collaborative design.
          </p>
        </div>

        {/* Studio Images Grid (Card 1 & 2 Match In Height & Length) */}
        <div className="pk-off-gallery-grid">
          {FEATURED_STUDIO_PHOTOS.map((photo) => (
            <div
              key={photo.id}
              className={`pk-off-photo-card ${photo.isFeatured ? 'pk-off-photo-card-featured' : ''}`}
            >
              <Image
                src={photo.image}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <span className="pk-off-photo-badge">{photo.location}</span>
              <div className="pk-off-photo-caption">
                <h3 className="pk-off-caption-title">{photo.title}</h3>
                <p className="pk-off-caption-sub">{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Ateliers Information & Visit CTA Banner */}
        <div className="pk-off-locations-banner">
          <div className="pk-off-banner-grid">
            <div className="pk-off-loc-col">
              <span className="pk-off-city-tagline">Principal Asian Atelier</span>
              <h3 className="pk-off-city-title">Mumbai Studio</h3>
              <p className="pk-off-city-addr">
                Suite 402, Heritage Mill Campus, Lower Parel, Mumbai 400013<br />
                +91 22 4988 1200 · mumbai@arcora-studio.com
              </p>
            </div>
            <div className="pk-off-loc-col">
              <span className="pk-off-city-tagline">European Restoration Wing</span>
              <h3 className="pk-off-city-title">Lisbon Studio</h3>
              <p className="pk-off-city-addr">
                Rua do Alecrim 72, Chiado, 1200-018 Lisboa, Portugal<br />
                +351 21 340 9800 · lisbon@arcora-studio.com
              </p>
            </div>
            <div className="pk-off-loc-col">
              <span className="pk-off-city-tagline">Microclimate &amp; Timber Lab</span>
              <h3 className="pk-off-city-title">Tokyo Studio</h3>
              <p className="pk-off-city-addr">
                5-7-2 Minami-Aoyama, Minato-ku, Tokyo 107-0062<br />
                +81 3 6712 5500 · tokyo@arcora-studio.com
              </p>
            </div>
          </div>

          <button
            onClick={openContact}
            className="pk-off-visit-btn"
          >
            <span>Schedule a Studio Visit</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
