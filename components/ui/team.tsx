'use client';

import Image from 'next/image';
import { UserCheck } from 'lucide-react';
import '@/components/home/team-section.css';

const FOUR_TEAM_MEMBERS = [
  {
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    name: 'Ar. Vikram Shah',
    role: 'CEO - Founder & Design Principal',
    location: 'Mumbai & Lisbon',
  },
  {
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    name: 'Ar. Meera Iyer',
    role: 'Partner & Heritage Director',
    location: 'Mumbai & Lisbon',
  },
  {
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    name: 'Ar. Kabir Sharma',
    role: 'Director of Timber Engineering',
    location: 'Bengaluru & Tokyo',
  },
  {
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
    name: 'Dr. Ananya Roy',
    role: 'Principal Landscape Urbanist',
    location: 'Bengaluru & Goa',
  },
];

export default function Team() {
  return (
    <section className="pk-team-section" id="team">
      {/* Background Vector Pattern */}
      <div>
        <svg
          className="pk-team-vector-bg"
          fill="none"
          height="154"
          viewBox="0 0 460 154"
          width="460"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_494_1104)">
            <path
              d="M-87.463 458.432C-102.118 348.092 -77.3418 238.841 -15.0744 188.274C57.4129 129.408 180.708 150.071 351.748 341.128C278.246 -374.233 633.954 380.602 548.123 42.7707"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="40"
            />
          </g>
          <defs>
            <clipPath id="clip0_494_1104">
              <rect fill="white" height="154" width="460" />
            </clipPath>
          </defs>
        </svg>
      </div>

      <div className="pk-team-container">
        {/* Section Header */}
        <div className="pk-team-header">
          <div className="pk-team-badge">
            <UserCheck size={22} />
          </div>

          <span className="pk-team-eyebrow">
            STUDIO LEADERSHIP
          </span>

          <h2 className="pk-team-title">
            Creative ARCORA Members
            <svg
              className="pk-team-title-spark"
              fill="currentColor"
              height="86"
              viewBox="0 0 108 86"
              width="108"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M38.8484 16.236L15 43.5793L78.2688 15L18.1218 71L93 34.1172L70.2047 65.2739"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="28"
              />
            </svg>
          </h2>
          <p className="pk-team-subtitle">
            Our founding leadership unites multi-disciplinary practice across passive solar design, historic conservation, advanced timber engineering, and biophilic urbanism.
          </p>
        </div>

        {/* Fixed 4 Member Grid (Standard CSS) */}
        <div className="pk-team-grid">
          {FOUR_TEAM_MEMBERS.map((member) => (
            <div
              className="pk-team-card"
              key={member.name}
              data-magnetic
            >
              <div className="pk-team-card-frame">
                <Image
                  alt={member.name}
                  className="pk-team-avatar"
                  fill
                  src={member.image}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="pk-team-card-panel">
                  <h3 className="pk-team-card-name">
                    {member.name}
                  </h3>
                  <p className="pk-team-card-role">
                    {member.role}
                  </p>
                  <p className="pk-team-card-loc">
                    {member.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial Quote Block */}
        <div className="pk-team-quote-block">
          <p className="pk-team-quote-text">
            “The exceptional support and structural clarity from ARCORA truly impressed us. We suggested a climate adaptation, and their team implemented it with remarkable speed!”
          </p>
          <div className="pk-team-quote-author">
            <div className="pk-team-quote-avatar">
              <Image
                alt="Natalia Kara"
                className="object-cover"
                fill
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
              />
            </div>
            <div>
              <p className="pk-team-author-name">
                Natalia Kara
              </p>
              <p className="pk-team-author-sub">
                Design Director · ARCORA Collection
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
