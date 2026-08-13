'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ServicesRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/#services');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#141A12] text-cream">
      <div className="text-center space-y-4">
        <p className="eyebrow text-gold">Redirecting to Studio Disciplines...</p>
      </div>
    </div>
  );
}
