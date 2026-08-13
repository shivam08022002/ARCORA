'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, MapPin } from 'lucide-react';
import Image from 'next/image';
import './stagger-testimonials.css';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  project: string;
  quote: string;
  avatar: string;
  rating: number;
}

const INDIAN_TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Vikramaditya Singhania',
    role: 'Managing Director, Singhania Heritage Estates',
    location: 'Mumbai & Alibaug',
    project: 'Coastal Villa & Private Estate',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    quote: 'ARCORA elevated our beachfront property in Alibaug into a sanctuary. Their attention to natural stone joinery, climate-responsive verandas, and light orientation is unmatched across India.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Priya & Rahul Kapoor',
    role: 'Founders, Kapoor Modern Art Foundation',
    location: 'New Delhi (Lutyens Zone)',
    project: 'Heritage Bungalow Adaptive Reuse',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    quote: 'Restoring a 1930s Lutyens bungalow required extreme sensitivity. ARCORA inserted double-height air gaps and hidden acoustic panels while preserving every historic archway.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Ananya Birla-Mehta',
    role: 'Principal, EcoResorts India',
    location: 'Udaipur & Goa',
    project: 'Lakefront Wellness Sanctuary',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    quote: 'Their passive cooling badgir towers and native courtyard plantings reduced our HVAC load by 40%. Our international guests constantly praise the spatial atmosphere.',
    rating: 5,
  },
  {
    id: '4',
    name: 'Kabir & Divya Oberoi',
    role: 'Tech Entrepreneurs',
    location: 'Bengaluru (Koramangala)',
    project: 'Biophilic Courtyard Residence',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    quote: 'ARCORA crafted a multi-tiered indoor garden canopy with rainwater harvesting. Living in this house feels like taking a deep breath of fresh air in the heart of Bengaluru.',
    rating: 5,
  },
  {
    id: '5',
    name: 'Rajesh & Sunita Goenka',
    role: 'Industrialists',
    location: 'Kolkata & Mussoorie',
    project: 'Mountain Cliff Retreat',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    quote: 'Perched on a steep Mussoorie ridge, the cantilevers ARCORA engineered give panoramic Himalayan views without disturbing the pine forest topography.',
    rating: 5,
  },
  {
    id: '6',
    name: 'Devika & Siddharth Mittal',
    role: 'Private Collectors',
    location: 'Hyderabad (Jubilee Hills)',
    project: 'Sculptural Stone Pavilion',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    quote: 'The brass mesh louvers and granite water features create a microclimate that keeps the courtyard 8°C cooler during peak summer.',
    rating: 5,
  },
];

export function StaggerTestimonials() {
  return (
    <section className="pk-test-section">
      <div className="pk-test-container">
        {/* Header */}
        <div className="pk-test-header">
          <div className="pk-test-eyebrow">
            <Quote size={13} />
            <span>CLIENT REFLECTIONS</span>
          </div>

          <h2 className="pk-test-title">
            Trusted by India&apos;s leading{' '}
            <em style={{ fontStyle: 'italic', fontFamily: 'var(--font-serif)', fontWeight: 300, color: '#D4B07B' }}>visionaries</em>.
          </h2>

          <p className="pk-test-subtitle">
            Read how we collaborate with estate owners, private collectors, and hospitality pioneers across Mumbai, New Delhi, Bengaluru, Udaipur, Goa, Kolkata, and Hyderabad.
          </p>
        </div>

        {/* Responsive Staggered Grid */}
        <div className="pk-test-grid">
          {INDIAN_TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className="pk-test-card"
            >
              {/* Rating & Location */}
              <div className="pk-test-rating-row">
                <div className="pk-test-stars">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={13} style={{ fill: '#D4B07B', color: '#D4B07B' }} />
                  ))}
                </div>
                <div className="pk-test-location">
                  <MapPin size={9} />
                  <span>{item.location}</span>
                </div>
              </div>

              {/* Quote */}
              <p className="pk-test-quote">
                &ldquo;{item.quote}&rdquo;
              </p>

              {/* Client Profile */}
              <div className="pk-test-profile">
                <div className="pk-test-avatar">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="pk-test-info">
                  <h4 className="pk-test-name">
                    {item.name}
                  </h4>
                  <p className="pk-test-role">
                    {item.role}
                  </p>
                  <p className="pk-test-project">
                    {item.project}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
