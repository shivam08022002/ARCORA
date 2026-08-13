export default function Intro() {
  return (
    <section className="section-forest py-24 md:py-36 px-6 md:px-12 border-b border-gold/15">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
        <div className="md:col-span-4 space-y-2">
          <span className="eyebrow text-gold text-xs">About the Practice</span>
          <h2 className="font-display text-3xl font-bold text-cream">
            San Francisco & Lisbon
          </h2>
          <p className="font-sans text-xs font-light text-cream/70 leading-relaxed">
            Designing residential, commercial, landscape, and heritage projects across 24 cities with sustainable precision and timeless craft.
          </p>
        </div>
        <div className="md:col-span-8 border-l border-gold/20 pl-0 md:pl-10">
          <p className="font-serif text-[clamp(1.3rem,2.5vw,2.1rem)] leading-[1.45] text-cream font-light">
            Founded in 2012, ARCORA is an international architecture and design practice.
            We work at the intersection of architecture, interior craft, and ecological landscape — 
            designing buildings that respond to{' '}
            <em className="italic font-normal text-gold">their exact setting</em>, 
            not to stylistic convention.
          </p>
        </div>
      </div>
    </section>
  );
}
