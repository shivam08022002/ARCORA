import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      number: '01',
      title: 'Architectural Design',
      summary: 'From concept design through construction supervision for residential, commercial, and civic projects.',
      deliverables: [
        'Site analysis & microclimate modeling',
        'Concept masterplanning & massing studies',
        'Full architectural construction documentation',
        'Contract administration & site supervision',
        'Passive solar & zero-carbon engineering',
      ],
    },
    {
      number: '02',
      title: 'Interior Architecture & Craft',
      summary: 'Bespoke interior spaces, custom furniture joinery, lighting design, and material curation.',
      deliverables: [
        'Spatial re-configuration & adaptive reuse',
        'Custom timber joinery & detailing',
        'Acoustic design & fabric stretched paneling',
        'Lighting design & fixture specification',
        'FF&E procurement & curation',
      ],
    },
    {
      number: '03',
      title: 'Landscape & Urbanism',
      summary: 'Ecological landscapes, civic plazas, elevated linear parks, and urban public realms.',
      deliverables: [
        'Biodiverse planting plans (native species focus)',
        'Closed-loop stormwater management & bioswales',
        'Urban public realm masterplanning',
        'Civic hardscape & timber deck detailing',
        'Outdoor lighting & nocturnal ecology preservation',
      ],
    },
    {
      number: '04',
      title: 'Consulting & Feasibility',
      summary: 'Strategic architectural advice for developers, municipalities, and private collectors.',
      deliverables: [
        'Feasibility & site yield analysis',
        'Heritage conservation & Grade II / listed approval strategies',
        'Environmental sustainability auditing (LEED, CASBEE, BREEAM)',
        'Construction milestone progress tracking',
      ],
    },
  ];

  return (
    <div className="pt-32 pb-24 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-24">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-grey-400 mb-4">
            Scope of Practice
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] tracking-[-0.03em] mb-8">
            Services & <em className="italic">Capabilities</em>
          </h1>
          <p className="text-sm md:text-base font-light text-grey-500 leading-relaxed">
            We provide comprehensive design services across all project phases. Each discipline is handled in-house to ensure complete cohesion between building envelope, interior detail, and surrounding landscape.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-20 border-t border-grey-200 pt-16">
          {services.map((service) => (
            <div key={service.number} className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-grey-200 pb-16">
              <div className="md:col-span-2">
                <span className="font-serif text-4xl text-grey-300">{service.number}</span>
              </div>
              <div className="md:col-span-4">
                <h2 className="font-serif text-3xl mb-4">{service.title}</h2>
                <p className="text-sm font-light text-grey-500 leading-relaxed">{service.summary}</p>
              </div>
              <div className="md:col-span-6 border-l border-grey-200 pl-0 md:pl-8">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-grey-400 mb-4">Deliverables</p>
                <ul className="space-y-3">
                  {service.deliverables.map((item, i) => (
                    <li key={i} className="text-xs font-light text-grey-600 flex items-center gap-3">
                      <span className="w-1.5 h-1.5 bg-black rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="pt-20 text-center">
          <Link
            href="/contact"
            className="inline-block border border-black px-10 py-5 text-xs font-medium uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-colors"
          >
            Inquire About A Project →
          </Link>
        </div>
      </div>
    </div>
  );
}
