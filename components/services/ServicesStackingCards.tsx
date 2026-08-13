'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const servicesData = [
  {
    number: '00',
    isIntro: true,
    title: 'Comprehensive Architectural & Ecological Scope',
    subtitle: 'STUDIO DISCIPLINES & PRACTICE OVERVIEW',
    description: 'From coastal private estates in Alibaug to high-rise tropical biophilic campuses in Asia — explore our four core architectural practices. Each discipline is handled in-house to ensure unified cohesion between structure, interior, and landscape.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
    deliverables: [
      'Site-responsive masterplanning & microclimate analysis',
      'Custom joinery, adaptive reuse & interior craft',
      'Closed-loop stormwater bioswales & biophilic landscape',
      'Zero-carbon environmental strategy (LEED / CASBEE)',
    ],
  },
  {
    number: '01',
    isIntro: false,
    title: 'Architectural Design',
    subtitle: 'Full-Scope Concept Through Construction',
    description: 'Site-responsive concept masterplanning, passive solar massing, structural engineering, and full contract administration for residential, commercial, and civic developments.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
    deliverables: [
      'Site analysis & microclimate modeling',
      'Concept masterplanning & massing studies',
      'Full architectural construction documentation',
      'Contract administration & site supervision',
    ],
  },
  {
    number: '02',
    isIntro: false,
    title: 'Interior Craft & Joinery',
    subtitle: 'Bespoke Interior Spaces & Custom Detailing',
    description: 'Custom timber joinery, spatial re-configuration, acoustic paneling, architectural lighting design, and curated material palettes that age with grace.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85',
    deliverables: [
      'Spatial re-configuration & adaptive reuse',
      'Custom timber joinery & detailing',
      'Acoustic design & fabric stretched paneling',
      'Lighting design & fixture specification',
    ],
  },
  {
    number: '03',
    isIntro: false,
    title: 'Landscape & Urbanism',
    subtitle: 'Ecological & Biophilic Open Space Design',
    description: 'Biodiverse planting schemes, closed-loop stormwater bioswales, civic plazas, and urban public realms designed for human connection and microclimatic cooling.',
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1800&q=85',
    deliverables: [
      'Biodiverse planting plans (native species focus)',
      'Closed-loop stormwater management & bioswales',
      'Urban public realm masterplanning',
      'Civic hardscape & timber deck detailing',
    ],
  },
  {
    number: '04',
    isIntro: false,
    title: 'Consulting & Feasibility',
    subtitle: 'Sustainability Auditing & Strategy',
    description: 'Feasibility studies, yield optimization, heritage conservation strategies, and zero-carbon environmental certifications (LEED, CASBEE, BREEAM).',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85',
    deliverables: [
      'Feasibility & site yield analysis',
      'Heritage conservation & Grade II listed strategies',
      'Zero-carbon environmental sustainability auditing',
      'Construction milestone progress tracking',
    ],
  },
];

export default function ServicesStackingCards() {
  return (
    <section id="services" className="section-forest py-0 border-t border-gold/15 relative w-full overflow-hidden">
      <div className="w-full relative">
        {servicesData.map((service, index) => (
          <div
            key={service.number}
            className="sticky top-0 w-full min-h-screen h-screen flex flex-col justify-center bg-[#0D110C] border-b border-gold/20"
            style={{
              zIndex: index + 1,
            }}
          >
            <div className="w-full h-full px-6 sm:px-12 md:px-20 lg:px-24 flex flex-col justify-center py-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center">
                {/* Left Content */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-4xl md:text-6xl font-bold text-gold">
                      {service.number}
                    </span>
                    <span className="w-12 h-[1px] bg-gold/40" />
                    <span className="eyebrow text-gold text-xs tracking-[0.2em]">{service.subtitle}</span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-cream leading-[1.02]">
                    {service.title}
                  </h3>

                  <p className="font-sans text-sm md:text-lg font-light text-cream/85 leading-relaxed max-w-2xl">
                    {service.description}
                  </p>

                  {/* Deliverables List */}
                  <div className="pt-2 space-y-3">
                    <p className="eyebrow text-[10px] text-gold/80 mb-3">Key Deliverables & Scope</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
                      {service.deliverables.map((item, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-3 text-xs sm:text-sm font-sans text-cream/90">
                          <CheckCircle2 size={16} className="text-gold shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      href="#contact"
                      className="pill-cta py-3.5 px-8 text-xs bg-gold text-[#0D110C] hover:bg-gold-bright border-gold inline-flex items-center gap-2 shadow-xl"
                      data-magnetic
                    >
                      <span>Inquire About {service.isIntro ? 'Services' : service.title}</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>

                {/* Right Image */}
                <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-[1/1] rounded-[28px] overflow-hidden border border-gold/30 bg-[#161B14] shadow-2xl">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D110C]/80 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
