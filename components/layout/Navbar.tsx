'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useContact } from '@/context/ContactContext';
import './navbar.css';

interface NavbarProps {
  onOpenContact?: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const contactContext = useContact();

  const handleInquire = () => {
    if (onOpenContact) {
      onOpenContact();
    } else {
      contactContext.openContact();
    }
  };

  return (
    <>
      {/* Floating Pill Nav Bar */}
      <header className="pk-nav-header">
        {/* Brand Logo / Mark */}
        <Link href="/#home" className="pk-nav-brand" data-magnetic style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: 110, height: 32 }}>
            <Image
              src="/site-logo.png"
              alt="ARCORA"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="pk-nav-links" aria-label="Main navigation">
          <Link href="/#projects" className="pk-nav-link" data-magnetic>Projects</Link>
          <Link href="/#services" className="pk-nav-link" data-magnetic>Services</Link>
          <Link href="/#team" className="pk-nav-link" data-magnetic>Team</Link>
          <Link href="/#studio" className="pk-nav-link" data-magnetic>Studio</Link>
          <Link href="/#journal" className="pk-nav-link" data-magnetic>Journal</Link>
          <Link href="/#about" className="pk-nav-link" data-magnetic>About</Link>
        </nav>

        {/* Right CTA / Mobile Menu Trigger */}
        <div className="pk-nav-actions">
          <button
            onClick={handleInquire}
            className="pk-nav-cta"
            data-magnetic
          >
            Inquire
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="pk-nav-burger"
            aria-label="Toggle menu"
          >
            <span
              className="pk-nav-burger-line"
              style={{ transform: menuOpen ? 'rotate(45deg) translateY(3.5px)' : 'none' }}
            />
            <span
              className="pk-nav-burger-line"
              style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-3.5px)' : 'none' }}
            />
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Overlay Menu */}
      {menuOpen && (
        <div className="pk-nav-overlay">
          <div className="pk-nav-overlay-header">
            <span className="eyebrow" style={{ color: '#D4B07B', fontSize: 12 }}>MENU</span>
            <button
              onClick={() => setMenuOpen(false)}
              className="pk-nav-overlay-close"
            >
              ✕
            </button>
          </div>
          <nav className="pk-nav-overlay-menu">
            <Link
              href="/#projects"
              onClick={() => setMenuOpen(false)}
              className="pk-nav-overlay-link"
            >
              Projects
            </Link>
            <Link
              href="/#services"
              onClick={() => setMenuOpen(false)}
              className="pk-nav-overlay-link"
            >
              Services
            </Link>
            <Link
              href="/#team"
              onClick={() => setMenuOpen(false)}
              className="pk-nav-overlay-link"
            >
              Team
            </Link>
            <Link
              href="/#studio"
              onClick={() => setMenuOpen(false)}
              className="pk-nav-overlay-link"
            >
              Studio
            </Link>
            <Link
              href="/#journal"
              onClick={() => setMenuOpen(false)}
              className="pk-nav-overlay-link"
            >
              Journal
            </Link>
            <Link
              href="/#about"
              onClick={() => setMenuOpen(false)}
              className="pk-nav-overlay-link"
            >
              About
            </Link>
            <button
              onClick={() => { setMenuOpen(false); handleInquire(); }}
              className="pk-nav-overlay-link pk-nav-overlay-link-gold"
            >
              Inquire →
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
