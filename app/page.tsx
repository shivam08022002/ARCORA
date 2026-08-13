'use client';

import Hero from '@/components/home/Hero';
import ProjectsExpandingShowcase from '@/components/projects/ProjectsExpandingShowcase';
import ServicesSmoothScroll from '@/components/services/ServicesSmoothScroll';
import TeamSection from '@/components/home/TeamSection';
import OfficeSpaceSection from '@/components/home/OfficeSpaceSection';
import { StaggerTestimonials } from '@/components/ui/stagger-testimonials';
import JournalSection from '@/components/home/JournalSection';
import AboutSection from '@/components/home/AboutSection';
import Philosophy from '@/components/home/Philosophy';
import Stats from '@/components/home/Stats';
import { getAllProjects } from '@/lib/api';
import { useContact } from '@/context/ContactContext';
import '@/components/home/home-contact-cta.css';

export default function Home() {
  const allProjects = getAllProjects();
  const { openContact } = useContact();

  return (
    <div style={{ backgroundColor: '#0D110C', color: '#FBF7EE' }}>
      {/* 1. Hero */}
      <div id="home">
        <Hero />
      </div>

      {/* 2. Projects */}
      <div id="projects">
        <ProjectsExpandingShowcase projects={allProjects} />
      </div>

      {/* 3. Services — full-bleed sticky scroll */}
      <ServicesSmoothScroll />

      <div className="pk-divider" />

      {/* 4. Our Team */}
      <TeamSection />

      <div className="pk-divider" />

      {/* 5. Studio & Office Space */}
      <OfficeSpaceSection />

      <div className="pk-divider" />

      {/* 6. Testimonials */}
      <StaggerTestimonials />

      <div className="pk-divider" />

      {/* 7. Journal */}
      <div id="journal">
        <JournalSection />
      </div>

      <div className="pk-divider" />

      {/* 8. About */}
      <div id="about">
        <AboutSection />
      </div>

      <div className="pk-divider" />

      {/* 9. Philosophy */}
      <Philosophy />

      {/* 10. Stats */}
      <Stats />

      {/* 11. Contact CTA */}
      <section id="contact" className="pk-cta-section">
        <div className="pk-cta-container">
          <p className="pk-cta-eyebrow">Start a Conversation</p>
          <h2 className="pk-cta-title">
            Have a project in mind?<br />
            Let&apos;s build something{' '}
            <em style={{ fontStyle: 'italic', fontFamily: 'var(--font-serif)', fontWeight: 300, color: '#D4B07B' }}>extraordinary</em>.
          </h2>
          <div>
            <button
              onClick={openContact}
              className="pk-cta-btn"
              data-magnetic
            >
              Inquire About Your Project
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
