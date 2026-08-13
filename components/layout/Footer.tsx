'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useContact } from '@/context/ContactContext';
import './footer.css';

export default function Footer({ onOpenContact }: { onOpenContact?: () => void }) {
  const contactContext = useContact();

  const handleInquire = () => {
    if (onOpenContact) {
      onOpenContact();
    } else {
      contactContext.openContact();
    }
  };

  return (
    <footer className="pk-foot-container">
      <div className="pk-foot-wrapper">
        {/* Main Footer Grid */}
        <div className="pk-foot-grid">
          {/* Brand & Mark */}
          <div className="pk-foot-brand-col">
            <Link href="/#home" className="pk-foot-brand-link" data-magnetic style={{ display: 'inline-block' }}>
              <div style={{ position: 'relative', width: 140, height: 40 }}>
                <Image
                  src="/site-logo.png"
                  alt="ARCORA Architecture"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>

            <p className="pk-foot-desc">
              Architecture defined by place, material honesty, and the patience of time. Operating across Mumbai, Lisbon, Tokyo, and San Francisco.
            </p>
          </div>

          {/* Quick Links */}
          <div className="pk-foot-col">
            <span className="pk-foot-col-title">Navigation</span>
            <ul className="pk-foot-list">
              <li><Link href="/#projects" className="pk-foot-list-item">Portfolio Projects</Link></li>
              <li><Link href="/#services" className="pk-foot-list-item">Studio Disciplines</Link></li>
              <li><Link href="/#team" className="pk-foot-list-item">Studio Leadership</Link></li>
              <li><Link href="/#studio" className="pk-foot-list-item">Office Ateliers</Link></li>
              <li><Link href="/#journal" className="pk-foot-list-item">Essays &amp; Monograph</Link></li>
              <li>
                <button onClick={handleInquire} className="pk-foot-list-item" style={{ color: '#D4B07B' }}>
                  Commission Inquiry →
                </button>
              </li>
            </ul>
          </div>

          {/* Studios */}
          <div className="pk-foot-col">
            <span className="pk-foot-col-title">Studio Locations</span>
            <div className="pk-foot-list">
              <div className="pk-foot-location-item">
                <p className="pk-foot-location-title">Mumbai Atelier</p>
                <p className="pk-foot-location-sub">Lower Parel Mill Campus</p>
              </div>
              <div className="pk-foot-location-item">
                <p className="pk-foot-location-title">Lisbon Atelier</p>
                <p className="pk-foot-location-sub">Rua do Alecrim 72, Chiado</p>
              </div>
              <div className="pk-foot-location-item">
                <p className="pk-foot-location-title">Tokyo Atelier</p>
                <p className="pk-foot-location-sub">Minami-Aoyama, Minato-ku</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="pk-foot-col">
            <span className="pk-foot-col-title">Inquiries</span>
            <div className="pk-foot-list">
              <p onClick={handleInquire} className="pk-foot-email">
                inquire@arcora-studio.com
              </p>
              <p>+91 22 4988 1200</p>
              <button
                onClick={handleInquire}
                className="pk-foot-list-item"
                style={{
                  marginTop: 8,
                  padding: '8px 16px',
                  borderRadius: 9999,
                  border: '1px solid #D4B07B',
                  color: '#D4B07B',
                  fontWeight: 600,
                  fontSize: 11
                }}
              >
                Start a Project
              </button>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pk-foot-bottom">
          <span>© {new Date().getFullYear()} ARCORA Architecture Practice. All rights reserved.</span>
          <div className="pk-foot-bottom-links">
            <span className="pk-foot-bottom-link">Privacy Policy</span>
            <span className="pk-foot-bottom-link">Terms of Practice</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
