'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function WorkRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/#projects');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#141A12] text-cream">
      <div className="text-center space-y-4">
        <p className="eyebrow text-gold">Redirecting to Portfolio Archive...</p>
      </div>
    </div>
  );
}
