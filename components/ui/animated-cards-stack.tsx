'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronRight, ChevronLeft } from 'lucide-react';
import Image from 'next/image';

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  projectTitle: string;
  avatar: string;
  quote: string;
  rating: number;
}

const INDIAN_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Vikramaditya Singhania',
    role: 'Managing Director, Singhania Heritage Estates',
    location: 'Mumbai & Alibaug',
    projectTitle: 'Coastal Villa & Private Estate',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    quote: 'ARCORA elevated our beachfront property in Alibaug into a sanctuary. Their attention to natural stone joinery, climate-responsive verandas, and light orientation is unmatched across India.',
    rating: 5,
  },
  {
    id: 'test-2',
    name: 'Priya & Rahul Kapoor',
    role: 'Founders, Kapoor Modern Art Foundation',
    location: 'New Delhi (Lutyens Zone)',
    projectTitle: 'Heritage Bungalow Adaptive Reuse',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    quote: 'Restoring a 1930s Lutyens bungalow required extreme sensitivity. ARCORA inserted double-height air gaps and hidden acoustic panels while preserving every historic archway.',
    rating: 5,
  },
  {
    id: 'test-3',
    name: 'Ananya Birla-Mehta',
    role: 'Principal, EcoResorts India',
    location: 'Udaipur & Goa',
    projectTitle: 'Lakefront Wellness Sanctuary',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    quote: 'Their passive cooling badgir towers and native courtyard plantings reduced our HVAC load by 40%. Our international guests constantly praise the spatial atmosphere.',
    rating: 5,
  },
  {
    id: 'test-4',
    name: 'Kabir & Divya Oberoi',
    role: 'Tech Entrepreneurs',
    location: 'Bengaluru (Koramangala)',
    projectTitle: 'Biophilic Courtyard Residence',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    quote: 'ARCORA crafted a multi-tiered indoor garden canopy with rainwater harvesting. Living in this house feels like taking a deep breath of fresh air in the heart of Bengaluru.',
    rating: 5,
  },
];

export default function AnimatedCardsStack() {
  const [cards, setCards] = useState<TestimonialItem[]>(INDIAN_TESTIMONIALS);

  const handleNext = () => {
    setCards((prev) => {
      const newArray = [...prev];
      const first = newArray.shift();
      if (first) newArray.push(first);
      return newArray;
    });
  };

  const handlePrev = () => {
    setCards((prev) => {
      const newArray = [...prev];
      const last = newArray.pop();
      if (last) newArray.unshift(last);
      return newArray;
    });
  };

  return (
    <section className="section-forest py-28 px-6 md:px-12 border-t border-gold/15 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Intro */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-deep/90 border border-gold/40">
            <Quote size={14} className="text-gold" />
            <span className="eyebrow text-gold text-xs">Client Reflections</span>
          </div>

          <h2 className="font-display text-3xl md:text-5xl font-bold text-cream leading-tight">
            Trusted by India&apos;s leading <em className="italic font-serif font-light text-gold">visionaries</em>.
          </h2>

          <p className="font-sans text-xs md:text-sm font-light text-cream/75 leading-relaxed">
            Read how we collaborate with private collectors, estate owners, and hospitality pioneers across Mumbai, New Delhi, Bengaluru, Udaipur, and Goa.
          </p>

          {/* Navigation Controls */}
          <div className="flex items-center gap-4 pt-4">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-gold/40 bg-forest-deep text-cream hover:bg-gold hover:text-cream transition-colors flex items-center justify-center shadow-lg"
              aria-label="Previous testimonial"
              data-magnetic
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-gold/40 bg-forest-deep text-cream hover:bg-gold hover:text-cream transition-colors flex items-center justify-center shadow-lg"
              aria-label="Next testimonial"
              data-magnetic
            >
              <ChevronRight size={20} />
            </button>
            <span className="text-xs font-sans text-gold/80 font-medium">
              Click to cycle testimonials
            </span>
          </div>
        </div>

        {/* Right Animated Cards Stack */}
        <div className="lg:col-span-7 relative h-[420px] sm:h-[380px] w-full flex items-center justify-center">
          <div className="relative w-full max-w-xl h-full">
            <AnimatePresence>
              {cards.map((item, index) => {
                // Stack offsets: index 0 is front card
                const isFront = index === 0;
                const scale = 1 - index * 0.05;
                const y = index * 16;
                const zIndex = cards.length - index;
                const opacity = index > 2 ? 0 : 1 - index * 0.2;

                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ scale: 0.9, opacity: 0, y: 30 }}
                    animate={{
                      scale: scale,
                      y: y,
                      opacity: opacity,
                      zIndex: zIndex,
                    }}
                    exit={{ scale: 0.8, opacity: 0, y: -50 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute inset-0 p-6 sm:p-8 rounded-[32px] bg-[#141A12] border border-gold/40 text-cream shadow-2xl flex flex-col justify-between ${
                      isFront ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                    }`}
                    onClick={() => isFront && handleNext()}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} size={14} className="fill-gold text-gold" />
                        ))}
                      </div>
                      <span className="eyebrow text-gold/80 text-[10px]">
                        {item.location}
                      </span>
                    </div>

                    {/* Quote */}
                    <p className="font-serif italic text-base sm:text-lg text-cream/90 font-light leading-relaxed my-4">
                      “{item.quote}”
                    </p>

                    {/* Client Info */}
                    <div className="flex items-center gap-4 pt-4 border-t border-gold/20">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold/40 shrink-0">
                        <Image
                          src={item.avatar}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-display text-base font-bold text-cream">
                          {item.name}
                        </h4>
                        <p className="text-xs font-sans text-gold font-medium">
                          {item.role}
                        </p>
                        <p className="text-[10px] font-sans text-cream/60">
                          {item.projectTitle}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
