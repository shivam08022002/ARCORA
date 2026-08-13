export default function PullQuote() {
  return (
    <section className="section-cream py-28 md:py-40 px-6 md:px-12 text-center relative overflow-hidden">
      {/* Background Soft Lighting */}
      <div className="organic-blob w-[600px] h-[350px] bg-gold/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-[1100px] mx-auto relative z-10">
        <blockquote className="font-serif text-[clamp(1.6rem,4vw,3.2rem)] font-light leading-[1.3] text-ink tracking-[-0.02em]">
          “Architecture is not about building.
          It is about the quality of the space
          between the <em className="italic font-normal text-gold">walls</em>.”
        </blockquote>
        <div className="mt-10 flex items-center justify-center gap-3">
          <span className="w-8 h-[1px] bg-gold/50" />
          <p className="eyebrow">
            STUDIO PRINCIPLE
          </p>
          <span className="w-8 h-[1px] bg-gold/50" />
        </div>
      </div>
    </section>
  );
}
