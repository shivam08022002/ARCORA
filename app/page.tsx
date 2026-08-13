import Hero from '@/components/home/Hero';
import Intro from '@/components/home/Intro';
import Stats from '@/components/home/Stats';
import FeaturedProjectIndex from '@/components/home/FeaturedProjectIndex';
import Philosophy from '@/components/home/Philosophy';
import PullQuote from '@/components/home/PullQuote';
import Link from 'next/link';
import { getFeaturedProjects } from '@/lib/api';

const disciplines = [
  ['01', 'Architecture', 'Full-scope design from first sketch to site supervision.'],
  ['02', 'Interior Architecture', 'Material-led interiors, joinery, acoustics, and furniture.'],
  ['03', 'Landscape & Urbanism', 'Ecological public realms shaped by climate and ritual.'],
  ['04', 'Feasibility & Strategy', 'Site intelligence, heritage, and zero-carbon direction.'],
];

const journal = [
  ['MATERIALS', 'The quiet radicalism of rammed earth in maritime climates', 'AUG 2026'],
  ['CLIMATE', 'Designing for thermal autonomy in the modern medina', 'JUN 2026'],
  ['CRAFT', 'Why air gaps are changing heritage restoration', 'APR 2026'],
];

export default function Home() {
  const featuredProjects = getFeaturedProjects(5);
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <Intro />
      <Stats />
      <FeaturedProjectIndex projects={featuredProjects} />
      <Philosophy />
      <PullQuote />

      <section id="disciplines" className="brutal-section bg-muted">
        <div className="brutal-wrap">
          <div className="section-kicker">CAPABILITIES / 04</div>
          <div className="section-heading-row">
            <h2 className="brutal-heading">Disciplines</h2>
            <Link href="/services" className="brutal-link">VIEW ALL SERVICES ↗</Link>
          </div>
          <div className="discipline-list">
            {disciplines.map(([num, title, desc]) => (
              <Link href="/services" key={num} className="discipline-row">
                <span className="mono-label">{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
                <span className="row-arrow">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="journal" className="brutal-section bg-background">
        <div className="brutal-wrap">
          <div className="section-kicker">FIELD NOTES / 2026</div>
          <div className="section-heading-row">
            <h2 className="brutal-heading">Journal</h2>
            <Link href="/journal" className="brutal-link">ALL ARTICLES ↗</Link>
          </div>
          <div className="journal-grid">
            {journal.map(([category, title, date]) => (
              <Link href="/journal" key={title} className="journal-card">
                <div className="journal-meta"><span>{category}</span><span>{date}</span></div>
                <h3>{title}</h3>
                <span className="brutal-link">READ NOTE ↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-block">
        <div className="contact-grid">
          <div className="section-kicker">PROJECT INQUIRIES / 07</div>
          <div>
            <h2>Make space<br /><span>for better living.</span></h2>
            <p>Tell us what you are building, protecting, or imagining.</p>
            <Link href="/contact" className="brutal-button">START A CONVERSATION ↗</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
