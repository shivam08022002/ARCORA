'use client';

import { useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Preloader from '@/components/layout/Preloader';
import CustomCursor from '@/components/shared/CustomCursor';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  const handlePreloaderComplete = useCallback(() => {
    setLoading(false);
    setHasLoaded(true);
  }, []);

  // Only show preloader on first visit
  useEffect(() => {
    if (hasLoaded) setLoading(false);
  }, [pathname, hasLoaded]);

  // Initialize Lenis smooth scrolling
  useEffect(() => {
    let lenis: { raf: (time: number) => void; destroy: () => void } | null = null;

    const initLenis = async () => {
      const Lenis = (await import('lenis')).default;
      const instance = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenis = instance;

      function raf(time: number) {
        instance.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    };

    if (!loading) {
      initLenis();
    }

    return () => {
      lenis?.destroy();
    };
  }, [loading]);

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <CustomCursor />
      {loading && !hasLoaded && <Preloader onComplete={handlePreloaderComplete} />}
      <div
        className={`transition-opacity duration-700 ${
          loading && !hasLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </>
  );
}
