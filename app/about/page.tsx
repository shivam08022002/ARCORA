import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-24">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-grey-400 mb-4">
            About the Practice
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] tracking-[-0.03em] mb-8">
            Architecture for the way life is <em className="italic">lived</em>
          </h1>
          <p className="text-sm md:text-base font-light text-grey-500 leading-relaxed">
            Founded in 2012, ARCORA is an international architecture and design practice based in
            San Francisco and Lisbon. We work at the intersection of architecture, interior craft,
            and ecological landscape.
          </p>
        </div>

        {/* Studio Philosophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-16 border-t border-grey-200">
          <div className="md:col-span-4">
            <span className="text-xs font-mono text-grey-400">01 / APPROACH</span>
            <h2 className="font-serif text-3xl mt-2">Methodology</h2>
          </div>
          <div className="md:col-span-8 space-y-6 text-sm font-light text-grey-600 leading-relaxed">
            <p>
              We believe architecture should be an extension of its environment and a humble framework for human experience.
              Rather than pursuing signature formal gestures, our process begins with radical listening: observing how microclimates,
              geological conditions, local building traditions, and human habits converge on a specific site.
            </p>
            <p>
              From Kyoto bamboo groves to Rotterdam elevated rail lines, every ARCORA project is custom-engineered to respond to its exact setting.
              We prioritize passive climate control, honest expression of structural assemblies, and natural materials that acquire grace over time.
            </p>
          </div>
        </div>

        {/* Leadership Team */}
        <div className="py-16 border-t border-grey-200">
          <div className="mb-12">
            <span className="text-xs font-mono text-grey-400">02 / LEADERSHIP</span>
            <h2 className="font-serif text-3xl md:text-4xl mt-2">Principal Partners</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Aoi Yamada', role: 'Design Principal — Tokyo / SF', bio: 'Former senior associate at Kengo Kuma & Associates. Specializes in timber joinery and passive glass architecture.' },
              { name: 'Marcus Chen', role: 'Managing Partner — Singapore', bio: 'Pioneered biophilic tower design across Southeast Asia. Master of engineering and sustainable urbanism.' },
              { name: 'Sofia Almeida', role: 'Interior & Heritage Lead — Lisbon', bio: 'Specialist in 18th-century stone restoration, acoustic joinery, and adaptive reuse.' },
            ].map((person, idx) => (
              <div key={idx} className="border-t border-grey-200 pt-6">
                <span className="text-[10px] font-mono text-grey-400 uppercase">0{idx + 1}</span>
                <h3 className="font-serif text-2xl text-black mt-2 mb-1">{person.name}</h3>
                <p className="text-xs font-mono text-grey-500 mb-4">{person.role}</p>
                <p className="text-xs font-light text-grey-600 leading-relaxed">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recognition & Awards */}
        <div className="py-16 border-t border-b border-grey-200">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <span className="text-xs font-mono text-grey-400">03 / ACCOLADES</span>
              <h2 className="font-serif text-3xl mt-2">Selected Awards</h2>
            </div>
            <div className="md:col-span-8 divide-y divide-grey-200">
              {[
                { year: '2024', title: 'RIBA International Award of Excellence', project: 'Serene Glass Pavilion' },
                { year: '2023', title: 'BCA Green Mark Platinum Award', project: 'Apex Innovation Tower' },
                { year: '2023', title: 'European Prize for Urban Public Space', project: 'Urban Oasis Park' },
                { year: '2022', title: 'Prémio Secil de Arquitectura', project: 'Terra Nova Cultural Centre' },
              ].map((award, i) => (
                <div key={i} className="py-4 flex items-center justify-between text-xs">
                  <span className="font-serif text-base text-black">{award.title}</span>
                  <span className="text-grey-400 font-mono">{award.project} ({award.year})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-24 text-center">
          <Link
            href="/contact"
            className="inline-block border border-black px-10 py-5 text-xs font-medium uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-colors"
          >
            Work With Us →
          </Link>
        </div>
      </div>
    </div>
  );
}
