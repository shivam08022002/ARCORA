'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const adminNav = [
  { label: 'Dashboard', href: '/admin', icon: '📊' },
  { label: 'Projects', href: '/admin/projects', icon: '🏗️' },
  { label: 'Categories', href: '/admin/categories', icon: '🏷️' },
  { label: 'Tags', href: '/admin/tags', icon: '🔖' },
  { label: 'Media Library', href: '/admin/media', icon: '🖼️' },
  { label: 'Inquiries Inbox', href: '/admin/inquiries', icon: '📥' },
  { label: 'Journal Articles', href: '/admin/journal', icon: '📝' },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-[#121212] border-r border-zinc-800 flex flex-col justify-between h-screen sticky top-0 text-zinc-300">
      <div>
        {/* Logo / Header */}
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <div>
            <h1 className="font-mono text-sm tracking-wider text-white font-bold">ARCORA</h1>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mt-0.5">
              Admin Studio CMS
            </span>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {adminNav.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 text-xs font-mono rounded-md transition-colors ${
                  isActive
                    ? 'bg-zinc-800 text-white font-medium border-l-2 border-white'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer / Back to site */}
      <div className="p-4 border-t border-zinc-800">
        <Link
          href="/"
          className="flex items-center justify-between px-4 py-3 text-xs font-mono text-zinc-400 hover:bg-zinc-900 hover:text-white rounded-md transition-colors"
        >
          <span>← View Public Site</span>
          <span className="text-[10px] text-zinc-600">↗</span>
        </Link>
      </div>
    </aside>
  );
}
