export default function Intro() {
  return (
    <section className="py-24 md:py-36 px-6 md:px-12 bg-[#141A13] text-[#F2F0E6] border-t border-[#C5A880]/15">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center">
        <div className="md:col-span-4">
          <p className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-[#8F9E7B] mb-4">
            STUDIO PHILOSOPHY & DISCIPLINE
          </p>
          <span className="w-12 h-[1px] bg-[#C5A880]/40 block" />
        </div>
        <div className="md:col-span-8">
          <h2 className="font-serif text-[clamp(1.8rem,3.8vw,3.2rem)] leading-[1.2] tracking-[-0.02em] text-[#F2F0E6] mb-8">
            ARCORA is an architecture practice working at the intersection of built structure, interior craft, and ecological landscape — driven by the belief that a building&apos;s first obligation is to the human spirit that{' '}
            <em className="italic text-[#C5A880]">inhabits</em> it.
          </h2>
          <p className="text-sm md:text-base font-light text-[#A3A89E] leading-relaxed max-w-2xl">
            Founded in 2012, the studio operates from offices in San Francisco and Lisbon, with projects spanning 24 cities across four continents. Every intervention begins with radical site listening: understanding prevailing light, thermal currents, local soil composition, and human ritual.
          </p>
        </div>
      </div>
    </section>
  );
}
