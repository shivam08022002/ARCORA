import Link from 'next/link';

const footerLinks = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
];

const socialLinks = [
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Pinterest', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F140E] text-[#F2F0E6] border-t border-[#C5A880]/15">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Top section */}
        <div className="py-20 md:py-28 grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#C5A880]">
                <path d="M17.5 0L35 35H0L17.5 0Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="17.5" cy="22" r="3" fill="currentColor"/>
              </svg>
              <span className="font-serif text-base tracking-[0.25em] text-[#F2F0E6]">ARCORA</span>
            </div>
            <p className="text-xs md:text-sm font-light text-[#A3A89E] leading-relaxed max-w-sm">
              Architecture that serves the way people actually live — defined by elegant facades inspired by tree canopy forms, balance, and longevity.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-[#8F9E7B] mb-6">
              NAVIGATION
            </p>
            <ul className="space-y-3">
              {footerLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs font-light text-[#A3A89E] hover:text-[#C5A880] transition-colors link-draw"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-2">
            <p className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-[#8F9E7B] mb-6">
              SOCIAL
            </p>
            <ul className="space-y-3">
              {socialLinks.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs font-light text-[#A3A89E] hover:text-[#C5A880] transition-colors link-draw"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-2">
            <p className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-[#8F9E7B] mb-6">
              INQUIRIES
            </p>
            <p className="text-xs font-light text-[#A3A89E] mb-1">hello@arcora.studio</p>
            <p className="text-xs font-mono text-[#8F9E7B]">+1 (415) 555-0120</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#C5A880]/15 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-mono text-[#8F9E7B] tracking-[0.1em]">
            © {new Date().getFullYear()} ARCORA STUDIO. ALL RIGHTS RESERVED.
          </p>
          <p className="text-[10px] font-mono text-[#8F9E7B] tracking-[0.1em]">
            ARCHITECTURE • INTERIORS • LANDSCAPE
          </p>
        </div>
      </div>
    </footer>
  );
}
