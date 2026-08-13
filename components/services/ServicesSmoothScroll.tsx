'use client';

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useContact } from '@/context/ContactContext';
import './services-smooth-scroll.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const servicesData = [
  {
    number: '00',
    title: 'Studio Practice',
    subtitle: 'FOUR CORE DISCIPLINES',
    description: 'From coastal private estates in Alibaug to high-rise tropical biophilic campuses in Asia — each discipline is handled in-house to ensure unified cohesion between structure, interior, and landscape.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
    deliverables: [
      'Site-responsive masterplanning & microclimate analysis',
      'Custom joinery, adaptive reuse & interior craft',
      'Closed-loop stormwater bioswales & biophilic landscape',
      'Zero-carbon environmental strategy (LEED / CASBEE)',
    ],
    accent: '#D4B07B',
  },
  {
    number: '01',
    title: 'Architectural Design',
    subtitle: 'CONCEPT THROUGH CONSTRUCTION',
    description: 'Site-responsive concept masterplanning, passive solar massing, structural engineering, and full contract administration for residential, commercial, and civic developments.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=85',
    deliverables: [
      'Site analysis & microclimate modeling',
      'Concept masterplanning & massing studies',
      'Full architectural construction documentation',
      'Contract administration & site supervision',
    ],
    accent: '#A89060',
  },
  {
    number: '02',
    title: 'Interior Craft & Joinery',
    subtitle: 'BESPOKE SPACES & CUSTOM DETAILING',
    description: 'Custom timber joinery, spatial re-configuration, acoustic paneling, architectural lighting design, and curated material palettes that age with grace.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85',
    deliverables: [
      'Spatial re-configuration & adaptive reuse',
      'Custom timber joinery & detailing',
      'Acoustic design & fabric stretched paneling',
      'Lighting design & fixture specification',
    ],
    accent: '#C4A872',
  },
  {
    number: '03',
    title: 'Landscape & Urbanism',
    subtitle: 'ECOLOGICAL & BIOPHILIC OPEN SPACE',
    description: 'Biodiverse planting schemes, closed-loop stormwater bioswales, civic plazas, and urban public realms designed for human connection and microclimatic cooling.',
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1800&q=85',
    deliverables: [
      'Biodiverse planting plans (native species focus)',
      'Closed-loop stormwater management & bioswales',
      'Urban public realm masterplanning',
      'Civic hardscape & timber deck detailing',
    ],
    accent: '#8BA888',
  },
  {
    number: '04',
    title: 'Consulting & Feasibility',
    subtitle: 'SUSTAINABILITY AUDITING & STRATEGY',
    description: 'Feasibility studies, yield optimization, heritage conservation strategies, and zero-carbon environmental certifications (LEED, CASBEE, BREEAM).',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85',
    deliverables: [
      'Feasibility & site yield analysis',
      'Heritage conservation & Grade II listed strategies',
      'Zero-carbon environmental sustainability auditing',
      'Construction milestone progress tracking',
    ],
    accent: '#D4B07B',
  },
];

export default function ServicesSmoothScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { openContact } = useContact();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.smooth-service-card');
      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          gsap.to(card, {
            scale: 0.96,
            opacity: 0.3,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={containerRef} className="pk-srv-section">
      {servicesData.map((service, index) => (
        <div
          key={service.number}
          className="smooth-service-card pk-srv-card"
          style={{ zIndex: index + 1 }}
        >
          {/* Full-bleed background image */}
          <div className="pk-srv-bg-wrap">
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover"
              sizes="100vw"
              priority={index === 0}
            />
            <div className="pk-srv-bg-overlay-right" />
            <div className="pk-srv-bg-overlay-top" />
          </div>

          {/* Service number watermark */}
          <div className="pk-srv-watermark">
            {service.number}
          </div>

          {/* Content */}
          <div className="pk-srv-content">
            {/* Eyebrow */}
            <div className="pk-srv-eyebrow-row">
              <span className="pk-srv-number" style={{ color: service.accent }}>
                {service.number}
              </span>
              <span className="pk-srv-line" />
              <span className="pk-srv-subtitle">{service.subtitle}</span>
            </div>

            {/* Title */}
            <h2 className="pk-srv-title">
              {service.title}
            </h2>

            {/* Description */}
            <p className="pk-srv-desc">
              {service.description}
            </p>

            {/* Deliverables */}
            <div className="pk-srv-deliverables">
              {service.deliverables.map((item, dIdx) => (
                <div key={dIdx} className="pk-srv-deliverable-item">
                  <CheckCircle2 size={14} style={{ color: service.accent, flexShrink: 0, marginTop: 2 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div>
              <button
                onClick={openContact}
                className="pk-srv-btn"
                style={{
                  background: service.accent,
                  color: '#0D110C',
                }}
              >
                <span>Inquire About This Discipline</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Bottom progress dots */}
          <div className="pk-srv-dots">
            {servicesData.map((_, dotIdx) => (
              <div
                key={dotIdx}
                className="pk-srv-dot"
                style={{
                  width: dotIdx === index ? '24px' : '6px',
                  backgroundColor: dotIdx === index ? service.accent : 'rgba(212,176,123,0.3)',
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
