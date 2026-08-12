import Link from 'next/link';

export default function JournalPage() {
  const articles = [
    {
      slug: 'rammed-earth-maritime-climates',
      date: 'August 10, 2026',
      category: 'Materials',
      title: 'The Quiet Radicalism of Rammed Earth in Maritime Climates',
      summary: 'Testing soil stabilization techniques along Porto’s coast to create high-thermal-mass civic structures that resist salt air and Atlantic storms.',
      readTime: '6 min read',
    },
    {
      slug: 'badgir-wind-towers-medina',
      date: 'June 22, 2026',
      category: 'Climate',
      title: 'Designing for Thermal Autonomy: Badgir Wind Towers in Modern Medina',
      summary: 'How passive Persian wind towers can be integrated into contemporary Moroccan riad restorations to achieve 12°C cooling without mechanical HVAC.',
      readTime: '8 min read',
    },
    {
      slug: 'air-gaps-heritage-restorations',
      date: 'April 14, 2026',
      category: 'Craft',
      title: 'Why 150mm Air Gaps are Revolutionising Heritage Restorations',
      summary: 'Inserting free-standing timber frames inside 200-year-old stone shells allows historical masonry to breathe while carrying state-of-the-art building systems.',
      readTime: '5 min read',
    },
    {
      slug: 'vertical-forest-microclimates',
      date: 'February 02, 2026',
      category: 'Urbanism',
      title: 'Measuring Microclimates in Tropical Sky Gardens',
      summary: 'Data collected from level 24 of Singapore’s Apex Tower shows a 4°C drop in ambient temperature and significant biodiversity return.',
      readTime: '7 min read',
    },
    {
      slug: 'patina-and-time',
      date: 'November 18, 2025',
      category: 'Philosophy',
      title: 'Patina as a Design Tool: Selecting Materials that Age Gracefully',
      summary: 'Why we specify untreated silvertop ash, raw zinc, and unvarnished brass that celebrate time rather than fighting it.',
      readTime: '4 min read',
    },
  ];

  return (
    <div className="pt-32 pb-24 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-24">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-grey-400 mb-4">
            Publications & Essays
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] tracking-[-0.03em] mb-8">
            The Journal
          </h1>
          <p className="text-sm md:text-base font-light text-grey-500 leading-relaxed">
            Reflections on architectural craft, material experimentation, climate design, and urban research from our studio practice.
          </p>
        </div>

        {/* Article Grid */}
        <div className="divide-y divide-grey-200 border-t border-b border-grey-200">
          {articles.map((art) => (
            <article key={art.slug} className="py-12 group grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
              <div className="md:col-span-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-grey-400 block mb-1">
                  {art.category} • {art.readTime}
                </span>
                <span className="text-xs font-mono text-grey-400">
                  {art.date}
                </span>
              </div>
              <div className="md:col-span-7">
                <h2 className="font-serif text-2xl md:text-3xl text-black group-hover:text-grey-600 transition-colors mb-3">
                  <Link href={`/journal#${art.slug}`}>{art.title}</Link>
                </h2>
                <p className="text-xs md:text-sm font-light text-grey-500 leading-relaxed">
                  {art.summary}
                </p>
              </div>
              <div className="md:col-span-2 text-right">
                <Link
                  href={`/journal#${art.slug}`}
                  className="text-xs font-medium uppercase tracking-[0.15em] text-black group-hover:translate-x-1 transition-transform inline-block"
                >
                  Read Essay →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
