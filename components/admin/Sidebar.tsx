'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, LayoutDashboard, FolderOpen, Tag, Bookmark, Image as ImageIcon, Inbox, FileText, ExternalLink, Users, Building2 } from 'lucide-react';

const adminNav = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Projects', href: '/admin/projects', icon: FolderOpen },
  { label: 'Team Members', href: '/admin/team', icon: Users },
  { label: 'Office Ateliers', href: '/admin/offices', icon: Building2 },
  { label: 'Categories', href: '/admin/categories', icon: Tag },
  { label: 'Tags', href: '/admin/tags', icon: Bookmark },
  { label: 'Media Library', href: '/admin/media', icon: ImageIcon },
  { label: 'Inquiries Inbox', href: '/admin/inquiries', icon: Inbox },
  { label: 'Journal Articles', href: '/admin/journal', icon: FileText },
];

function NavContent({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <>
      {/* Logo */}
      <div className="ad-sidebar-header">
        <div>
          <div className="ad-sidebar-logo" style={{ position: 'relative', width: 120, height: 32 }}>
            <Image
              src="/site-logo.png"
              alt="ARCORA Admin"
              fill
              className="object-contain"
            />
          </div>
          <span className="ad-sidebar-label">Admin Studio CMS</span>
        </div>
        <div className="ad-row">
          <span className="ad-status-dot ad-status-dot-pulse" style={{ background: '#10B981', boxShadow: '0 0 6px #10B981' }} />
          {onClose && (
            <button className="ad-drawer-close" onClick={onClose}>
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Nav */}
      <nav className="ad-sidebar-nav">
        <span className="ad-sidebar-nav-label">Navigation</span>
        {adminNav.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => onClose?.()}
              className={`ad-sidebar-link ${isActive ? 'ad-sidebar-link-active' : ''}`}
            >
              <Icon size={14} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="ad-sidebar-footer">
        <Link href="/" onClick={() => onClose?.()} className="ad-sidebar-back">
          <span>← Public Site</span>
          <ExternalLink size={11} />
        </Link>
      </div>
    </>
  );
}

export default function AdminSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop */}
      <aside className="ad-sidebar">
        <NavContent />
      </aside>

      {/* Mobile top bar */}
      <div className="ad-topbar">
        <div className="ad-topbar-brand" style={{ position: 'relative', width: 100, height: 28 }}>
          <Image
            src="/site-logo.png"
            alt="ARCORA"
            fill
            className="object-contain"
          />
        </div>
        <button className="ad-topbar-burger" onClick={() => setMobileOpen(true)}>
          <Menu size={20} />
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="ad-drawer-overlay" onClick={() => setMobileOpen(false)}>
          <aside className="ad-drawer" onClick={e => e.stopPropagation()}>
            <NavContent onClose={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
