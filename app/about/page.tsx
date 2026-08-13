import Link from 'next/link';

const milestoneTimeline = [
  { year: '2012', title: 'Studio Founded', description: 'ARCORA established in San Francisco by Aoi Yamada with a focus on timber-glass residential architecture.' },
  { year: '2016', title: 'Lisbon Expansion', description: 'Opened Lisbon studio led by Sofia Almeida to spearhead European stone restoration & adaptive reuse projects.' },
  { year: '2020', title: 'Biophilic Urbanism', description: 'Marcus Chen joined as principal to expand into high-rise tropical biophilic campus architecture in Asia.' },
  { year: '2024', title: 'Global Recognition', description: 'Awarded RIBA International Award of Excellence and CASBEE S-Rank certification across multi-continent practice.' },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* 1. Hero / Header (Cream) */}
      <section className="section-cream pt-24 md:pt-32 pb-20 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="max-w-3xl space-y-6">
            <p className="eyebrow text-gold text-xs">About the Practice</p>
            <h1 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
              Architecture for the way life is <em className="italic font-serif font-light text-gold">lived</em>
            </h1>
            <p className="font-serif text-lg md:text-xl font-light text-ink/75 leading-relaxed">
              Founded in 2012, ARCORA is an international architecture and design practice based in
              San Francisco and Lisbon. We work at the intersection of architecture, interior craft,
              and ecological landscape — creating buildings that belong entirely to their place.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Practice Timeline (Forest) */}
      <section className="section-forest py-24 px-6 md:px-12 border-t border-gold/15">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16">
            <span className="eyebrow text-gold text-xs">Practice History</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-cream mt-2">
              Milestones & Evolution
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {milestoneTimeline.map((item, i) => (
              <div
                key={i}
                className="p-8 rounded-[28px] bg-forest-deep/90 border border-gold/25 space-y-4 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-3xl font-bold text-gold block mb-2">{item.year}</span>
                  <h3 className="font-display text-xl font-bold text-cream mb-2">{item.title}</h3>
                  <p className="font-sans text-xs text-cream/75 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
                <div className="w-8 h-[1px] bg-gold/40 pt-4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Leadership Partners (Cream) */}
      <section className="section-cream py-24 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16 border-b border-ink/10 pb-8">
            <span className="eyebrow text-gold text-xs">Leadership</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-ink mt-2">Principal Partners</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Aoi Yamada', role: 'Design Principal — Tokyo / SF', bio: 'Former associate at Kengo Kuma & Associates. Specialist in timber joinery, glass envelope engineering, and passive solar design.' },
              { name: 'Marcus Chen', role: 'Managing Partner — Singapore', bio: 'Pioneered biophilic tower design across Southeast Asia. Master of engineering, structural diagrids, and sustainable urbanism.' },
              { name: 'Sofia Almeida', role: 'Interior & Heritage Lead — Lisbon', bio: 'Specialist in 18th-century stone restoration, custom mortise-and-tenon joinery, and adaptive reuse.' },
            ].map((person, idx) => (
              <div key={idx} className="p-8 rounded-[28px] bg-forest-deep text-cream space-y-4 border border-gold/25 shadow-2xl">
                <span className="eyebrow text-gold text-xs">0{idx + 1} / Partner</span>
                <h3 className="font-display text-2xl font-bold text-cream mt-2">{person.name}</h3>
                <p className="text-xs font-sans font-semibold text-gold tracking-wide">{person.role}</p>
                <p className="text-xs font-sans font-light text-cream/75 leading-relaxed">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Awards & Recognition (Forest) */}
      <section className="section-forest py-24 px-6 md:px-12 border-t border-gold/15">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <span className="eyebrow text-gold text-xs">Accolades</span>
            <h2 className="font-display text-3xl font-bold text-cream mt-2">Selected Awards</h2>
          </div>
          <div className="md:col-span-8 divide-y divide-gold/15">
            {[
              { year: '2024', title: 'RIBA International Award of Excellence', project: 'Serene Glass Pavilion' },
              { year: '2023', title: 'BCA Green Mark Platinum Award', project: 'Apex Innovation Tower' },
              { year: '2023', title: 'European Prize for Urban Public Space', project: 'Urban Oasis Park' },
              { year: '2022', title: 'Prémio Secil de Arquitectura', project: 'Terra Nova Cultural Centre' },
            ].map((award, i) => (
              <div key={i} className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-display text-lg font-bold text-cream">{award.title}</span>
                <span className="text-gold text-xs font-sans font-medium">{award.project} ({award.year})</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA (Cream) */}
      <section className="section-cream py-24 text-center">
        <Link
          href="/contact"
          className="pill-cta py-4 px-9 text-xs bg-gold text-cream hover:bg-gold/90 border-gold shadow-lg"
          data-magnetic
        >
          Work With Us →
        </Link>
      </section>
    </div>
  );
}
