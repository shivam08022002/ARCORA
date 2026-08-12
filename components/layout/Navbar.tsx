'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import MenuOverlay from './MenuOverlay';
import ContactModal from '@/components/shared/ContactModal';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const pathname = usePathname();

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when menu/contact is open
  useEffect(() => {
    document.body.style.overflow = menuOpen || contactOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen, contactOpen]);

  return (
    <>
      {/* Floating Pill Header - Belgrade Arbor Style */}
      <header className="floating-pill-header" style={{ zIndex: menuOpen ? 110 : 100 }}>
        {/* Left: MENU Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-2.5 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#F2F0E6] hover:text-[#C5A880] transition-colors cursor-pointer group"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          data-cursor-text="MENU"
        >
          <div className="flex flex-col justify-between w-6 h-[8px] relative">
            <span
              className={`block h-[1px] w-full bg-[#C5A880] transition-all duration-500 origin-center ${
                menuOpen ? 'rotate-45 translate-y-[3.5px]' : ''
              }`}
            />
            <span
              className={`block h-[1px] w-full bg-[#C5A880] transition-all duration-500 origin-center ${
                menuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''
              }`}
            />
          </div>
          <span className="hidden sm:inline">{menuOpen ? 'CLOSE' : 'MENU'}</span>
        </button>

        {/* Center: ARCORA Gold Emblem */}
        <Link
          href="/"
          className="flex items-center gap-2 group"
          data-cursor-text="HOME"
        >
          {/* Architectural Emblem Icon */}
          <svg width="22" height="22" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#C5A880] group-hover:scale-110 transition-transform duration-300">
            <path d="M17.5 0L35 35H0L17.5 0Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M17.5 10L28 31H7L17.5 10Z" stroke="currentColor" strokeWidth="1.5"/>
            <circle cx="17.5" cy="22" r="3" fill="currentColor"/>
          </svg>
          <span className="font-serif text-sm tracking-[0.25em] font-medium text-[#F2F0E6] group-hover:text-[#C5A880] transition-colors">
            ARCORA
          </span>
        </Link>

        {/* Right: INQUIRE → Gold Pill Button */}
        <button
          onClick={() => setContactOpen(true)}
          className="btn-gold-pill group py-1.5 px-4 text-[10px]"
          data-cursor-text="INQUIRE"
        >
          <span>INQUIRE</span>
          <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
        </button>
      </header>

      {/* Menu Overlay */}
      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Contact Modal */}
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
