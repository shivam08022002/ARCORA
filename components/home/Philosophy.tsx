export default function Philosophy() {
  const pillars = [
    {
      number: '01',
      heading: 'Place Before Form',
      text: 'Every site has a story already being told — by its light, its wind, its soil. We listen before we draw. The building that results is never imposed; it\'s discovered.',
    },
    {
      number: '02',
      heading: 'Material Honesty',
      text: 'We use materials for what they are, not what they imitate. Stone bears load. Timber spans space. Glass admits light. The beauty is in the truth of the construction.',
    },
    {
      number: '03',
      heading: 'Time as Client',
      text: 'A building should be more beautiful in twenty years than the day it opens. We design for patina, for weathering, for the slow accumulation of life\'s evidence on a surface.',
    },
  ];

  return (
    <section className="py-24 md:py-36 px-6 md:px-12 bg-[#1B231A] text-[#F2F0E6] border-t border-[#C5A880]/15">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center gap-3 mb-16">
          <span className="w-2 h-2 rounded-full bg-[#C5A880]" />
          <p className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-[#8F9E7B]">
            OUR PILLARS & PRINCIPLES
          </p>
        </div>

        <div className="space-y-20 md:space-y-28">
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-baseline border-b border-[#C5A880]/10 pb-16"
            >
              {/* Number */}
              <div className="md:col-span-3">
                <span className="font-serif text-[clamp(3rem,8vw,6rem)] leading-none text-[#C5A880]/30 font-light">
                  {pillar.number}
                </span>
              </div>

              {/* Content */}
              <div className="md:col-span-7">
                <h3 className="font-serif text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.2] tracking-[-0.02em] mb-6 text-[#F2F0E6]">
                  {pillar.heading}
                </h3>
                <p className="text-sm md:text-base font-light text-[#A3A89E] leading-relaxed max-w-xl">
                  {pillar.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
