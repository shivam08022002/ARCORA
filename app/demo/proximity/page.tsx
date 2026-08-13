"use client";

import Default from "@/components/ui/demo";

export default function ProximityDemoPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0D110C] text-[#FBF7EE] p-8">
      <div className="w-full max-w-3xl rounded-2xl border border-[#D4B07B]/30 bg-[#161B14]/80 p-12 shadow-2xl backdrop-blur-xl">
        <div className="mb-8 text-center">
          <span className="text-xs font-bold tracking-widest text-[#D4B07B] uppercase">
            Interactive UI Primitive
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#FBF7EE]">
            Text Cursor Proximity Scale Demo
          </h1>
          <p className="mt-2 text-sm text-[#FBF7EE]/60">
            Move your mouse cursor near the letters below to see smooth proximity scaling.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0D110C] p-8">
          <Default />
        </div>
      </div>
    </main>
  );
}
