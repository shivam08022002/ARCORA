export default function PullQuote() {
  return (
    <section className="py-28 md:py-40 px-6 md:px-12 bg-[#141A13] text-[#F2F0E6] text-center relative overflow-hidden">
      {/* Background Soft Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#1E281D] rounded-full blur-[140px] pointer-events-none opacity-60" />

      <div className="max-w-[1100px] mx-auto relative z-10">
        <blockquote className="font-serif text-[clamp(1.6rem,4.5vw,3.4rem)] leading-[1.3] tracking-[-0.02em] text-[#F2F0E6] font-light">
          &ldquo;Architecture is not about building.
          It is about the quality of the space
          between the{' '}<em className="italic text-[#C5A880]">walls</em>.&rdquo;
        </blockquote>
        <div className="mt-10 flex items-center justify-center gap-3">
          <span className="w-8 h-[1px] bg-[#C5A880]/50" />
          <p className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-[#8F9E7B]">
            STUDIO PRINCIPLE
          </p>
          <span className="w-8 h-[1px] bg-[#C5A880]/50" />
        </div>
      </div>
    </section>
  );
}
