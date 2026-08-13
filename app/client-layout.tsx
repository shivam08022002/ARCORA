'use client';

import { useState, useCallback, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Preloader from '@/components/layout/Preloader';
import ContactModal from '@/components/shared/ContactModal';
import { MagneticCursor } from '@/components/ui/magnetic-cursor';
import { ContactProvider, useContact } from '@/context/ContactContext';

function MainLayoutContent({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { isOpen: contactOpen, openContact, closeContact } = useContact();
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  const handlePreloaderComplete = useCallback(() => {
    setLoading(false);
    setHasLoaded(true);
  }, []);

  useEffect(() => {
    if (hasLoaded) setLoading(false);
  }, [pathname, hasLoaded]);

  // Scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lenis smooth scrolling (disabled when modal is open)
  useEffect(() => {
    let lenis: { raf: (time: number) => void; destroy: () => void } | null = null;
    let rafId: number;

    const initLenis = async () => {
      const Lenis = (await import('lenis')).default;
      const instance = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenis = instance;

      function raf(time: number) {
        instance.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);
    };

    if (!loading && !contactOpen) {
      initLenis();
    }

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [loading, contactOpen]);

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <MagneticCursor
      magneticFactor={0.45}
      blendMode="exclusion"
      cursorSize={32}
      cursorColor="white"
      contrastBoost={1.5}
    >
      {/* Scroll progress bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Preloader */}
      {loading && !hasLoaded && <Preloader onComplete={handlePreloaderComplete} />}

      {/* Main site */}
      <div className="w-full">
        <Navbar onOpenContact={openContact} />
        <main>{children}</main>
        <Footer onOpenContact={openContact} />
      </div>

      {/* Inquiry Modal */}
      <ContactModal isOpen={contactOpen} onClose={closeContact} />
    </MagneticCursor>
  );
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ContactProvider>
      <MainLayoutContent>{children}</MainLayoutContent>
    </ContactProvider>
  );
}
