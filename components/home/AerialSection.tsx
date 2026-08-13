import Image from 'next/image';

export default function AerialSection() {
  return (
    <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden flex items-center justify-center">
      {/* Full-bleed Aerial Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=2000&q=85"
        alt="Aerial view of urban landscape and architecture"
        fill
        className="object-cover"
        sizes="100vw"
        priority
      />

      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-forest/40" />

      {/* Drifting Cloud Shapes */}
      <div
        className="cloud-shape w-[600px] h-[300px] top-[10%] left-[5%]"
        style={{ animationDuration: '35s' }}
      />
      <div
        className="cloud-shape w-[800px] h-[400px] top-[30%] right-[0%]"
        style={{ animationDuration: '45s', animationDelay: '-15s' }}
      />
      <div
        className="cloud-shape w-[500px] h-[250px] bottom-[15%] left-[25%]"
        style={{ animationDuration: '30s', animationDelay: '-8s' }}
      />

      {/* Content Overlay */}
      <div className="relative z-10 max-w-[900px] mx-auto px-6 text-center text-cream">
        <p className="eyebrow text-gold mb-6">Aerial Perspective</p>
        <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] font-light leading-[1.2] tracking-[-0.02em]">
          “We shape our buildings; thereafter, our buildings shape us.”
        </h2>
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-cream/70 mt-6">
          — Winston Churchill
        </p>
      </div>
    </section>
  );
}
