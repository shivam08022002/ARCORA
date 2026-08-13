'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuLinks = [
  { label: 'Work', href: '/work', num: '01' },
  { label: 'About', href: '/about', num: '02' },
  { label: 'Services', href: '/services', num: '03' },
  { label: 'Journal', href: '/journal', num: '04' },
  { label: 'Contact', href: '/contact', num: '05' },
];

export default function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!overlayRef.current) return;
    if (isOpen) {
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4 });
      const links = overlayRef.current.querySelectorAll('.menu-link-wrap');
      gsap.fromTo(links,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', delay: 0.15 }
      );
    }
  }, [isOpen]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div ref={overlayRef} className="menu-overlay">
      <div className="max-w-[1200px] mx-auto w-full px-6">
        <nav className="space-y-4 md:space-y-6">
          {menuLinks.map(link => (
            <div key={link.href} className="menu-link-wrap flex items-baseline gap-6 border-b border-cream/10 pb-4">
              <span className="text-xs font-sans text-gold/60 tracking-[0.15em]">
                ({link.num})
              </span>
              <Link
                href={link.href}
                onClick={onClose}
                className="menu-link"
                data-magnetic
              >
                {link.label}
              </Link>
            </div>
          ))}
        </nav>

        <div className="mt-16 flex items-center gap-4">
          <span className="eyebrow">hello@arcora.studio</span>
        </div>
      </div>
    </div>
  );
}
