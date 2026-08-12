import Hero from '@/components/home/Hero';
import Intro from '@/components/home/Intro';
import Stats from '@/components/home/Stats';
import FeaturedProjectIndex from '@/components/home/FeaturedProjectIndex';
import Philosophy from '@/components/home/Philosophy';
import PullQuote from '@/components/home/PullQuote';
import Link from 'next/link';
import { getFeaturedProjects } from '@/lib/api';

export default function Home() {
  const featuredProjects = getFeaturedProjects(5);

  return (
    <div>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Intro */}
      <Intro />

      {/* 3. Stats */}
      <Stats />

      {/* 4. Featured Projects Index (Pattern 3: Numbered index with hover preview) */}
      <FeaturedProjectIndex projects={featuredProjects} />

      {/* 5. Philosophy (Pattern 4: Numbered pillars) */}
      <Philosophy />

      {/* 6. Pull Quote */}
      <PullQuote />

      {/* 7. Services Teaser */}
      <section className="py-24 md:py-32 px-6 md:px-10 border-t border-grey-200">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-grey-400 mb-4">
              Capabilities
            </p>
            <h2 className="font-serif text-3xl md:text-5xl tracking-[-0.02em]">
              Disciplines
            </h2>
          </div>
          <div className="md:col-span-8 space-y-8">
            {[
              { num: '01', title: 'Architecture', desc: 'Full-scope architectural design from concept masterplanning to construction documentation and site supervision.' },
              { num: '02', title: 'Interior Architecture', desc: 'Bespoke interior spaces, custom furniture joinery, acoustic design, and material curation.' },
              { num: '03', title: 'Landscape & Urbanism', desc: 'Ecological landscape design, urban public realms, bioswales, and outdoor civic spaces.' },
              { num: '04', title: 'Consulting & Feasibility', desc: 'Site analysis, environmental impact assessment, heritage conservation, and zero-carbon strategies.' },
            ].map((s) => (
              <div key={s.num} className="group border-b border-grey-200 pb-8 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-6">
                  <span className="text-xs font-mono text-grey-400">{s.num}</span>
                  <h3 className="font-serif text-2xl md:text-3xl text-black group-hover:translate-x-2 transition-transform duration-300">
                    {s.title}
                  </h3>
                </div>
                <p className="text-sm font-light text-grey-500 max-w-md">{s.desc}</p>
              </div>
            ))}
            <div className="pt-4">
              <Link href="/services" className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-black link-draw">
                View All Services →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Journal Teaser */}
      <section className="py-24 md:py-32 px-6 md:px-10 bg-grey-100 border-t border-grey-200">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-grey-400 mb-4">
                Publications & Thoughts
              </p>
              <h2 className="font-serif text-3xl md:text-5xl tracking-[-0.02em]">
                Journal
              </h2>
            </div>
            <Link href="/journal" className="text-xs font-medium uppercase tracking-[0.2em] text-black link-draw">
              All Articles →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { date: 'August 2026', title: 'The Quiet Radicalism of Rammed Earth in Maritime Climates', category: 'Materials' },
              { date: 'June 2026', title: 'Designing for Thermal Autonomy: Badgir Wind Towers in Modern Medina', category: 'Climate' },
              { date: 'April 2026', title: 'Why 150mm Air Gaps are Revolutionising Heritage Restorations', category: 'Craft' },
            ].map((item, idx) => (
              <Link key={idx} href="/journal" className="group border-t border-grey-300 pt-6">
                <div className="flex items-center justify-between text-xs text-grey-400 mb-4">
                  <span>{item.category}</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="font-serif text-xl md:text-2xl leading-snug group-hover:text-grey-600 transition-colors">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Contact CTA */}
      <section className="py-28 md:py-40 px-6 md:px-10 bg-black text-white text-center">
        <div className="max-w-[900px] mx-auto">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-grey-400 mb-8">
            Start a Conversation
          </p>
          <h2 className="font-serif text-[clamp(2rem,5vw,4.5rem)] leading-tight mb-12">
            Have a project in mind?<br />
            Let&apos;s build something <em className="italic">extraordinary</em>.
          </h2>
          <Link
            href="/contact"
            className="inline-block border border-white px-10 py-5 text-xs font-medium uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300"
          >
            Inquire About Your Project
          </Link>
        </div>
      </section>
    </div>
  );
}
