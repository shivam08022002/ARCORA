'use client';

import Link from 'next/link';
import { getAllProjects } from '@/lib/api';

export default function AdminDashboardPage() {
  const allProjects = getAllProjects();
  const publishedCount = allProjects.filter(p => p.status === 'published').length;
  const totalProjects = allProjects.length;
  const recentProjects = allProjects.slice(0, 5);

  const stats = [
    {
      label: 'Total Projects',
      val: totalProjects,
      icon: '🏗️',
      color: 'var(--ad-primary)',
      badge: '+2 this month',
      badgeClass: 'ad-badge-blue',
    },
    {
      label: 'Published',
      val: publishedCount,
      icon: '✅',
      color: 'var(--ad-emerald)',
      badge: 'Live on Site',
      badgeClass: 'ad-badge-green',
    },
    {
      label: 'Under Construction',
      val: 1,
      icon: '⚙️',
      color: 'var(--ad-amber)',
      badge: 'Active Site',
      badgeClass: 'ad-badge-amber',
    },
    {
      label: 'Inquiries Pending',
      val: 3,
      icon: '📬',
      color: 'var(--ad-cyan)',
      badge: 'Requires Action',
      badgeClass: 'ad-badge-blue',
    },
  ];

  return (
    <div className="ad-page">
      <div className="ad-stack">
        {/* Header */}
        <div className="ad-header">
          <div>
            <p className="ad-header-pretitle">Studio Control Panel</p>
            <h1 className="ad-header-title">Studio Overview</h1>
            <p className="ad-header-subtitle">Portfolio Metrics, Live Assets &amp; Active Commissions</p>
          </div>
          <Link href="/admin/projects/new" className="ad-btn ad-btn-primary">
            + Create New Project
          </Link>
        </div>

        {/* Metric Cards Grid */}
        <div className="ad-grid-4">
          {stats.map((s) => (
            <div key={s.label} className="ad-stat">
              <div className="ad-row-between">
                <span className="ad-stat-icon">{s.icon}</span>
                <span className={`ad-badge ${s.badgeClass}`}>{s.badge}</span>
              </div>
              <span className="ad-stat-value" style={{ color: s.color }}>
                {s.val}
              </span>
              <span className="ad-stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Main Grid: Data Table & Quick Operations */}
        <div className="ad-grid-main">
          {/* Recent Projects Opaque Table */}
          <div className="ad-card">
            <div className="ad-card-header">
              <div>
                <h2 className="ad-card-title">Recent Portfolio Projects</h2>
                <p style={{ fontSize: 12, color: 'var(--ad-text-dim)', marginTop: 2 }}>
                  Showing latest updated entries
                </p>
              </div>
              <Link href="/admin/projects" className="ad-link ad-link-primary">
                View All Projects →
              </Link>
            </div>

            <div className="ad-card-body" style={{ padding: 0 }}>
              <div className="ad-table-wrapper">
                <table className="ad-table">
                  <thead>
                    <tr>
                      <th>Project Title</th>
                      <th className="ad-hide-mobile">Category</th>
                      <th className="ad-hide-tablet">Location</th>
                      <th>Status</th>
                      <th className="ad-cell-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentProjects.map((p) => (
                      <tr key={p.id}>
                        <td className="ad-cell-title">{p.title}</td>
                        <td className="ad-hide-mobile" style={{ textTransform: 'capitalize' }}>
                          {p.category}
                        </td>
                        <td className="ad-hide-tablet">{p.location.city}</td>
                        <td>
                          <span
                            className={`ad-badge ${
                              p.status === 'published' ? 'ad-badge-green' : 'ad-badge-amber'
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>
                        <td className="ad-cell-right">
                          <Link
                            href={`/admin/projects/${p.id}/edit`}
                            className="ad-link ad-link-primary"
                          >
                            Edit →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar Panel: Operations & System Health */}
          <div className="ad-stack-sm">
            {/* Quick Actions Card */}
            <div className="ad-card">
              <div className="ad-card-body">
                <h2 className="ad-card-title" style={{ marginBottom: 16 }}>
                  Quick Operations
                </h2>
                <Link
                  href="/admin/projects/new"
                  className="ad-btn ad-btn-primary ad-btn-full"
                  style={{ marginBottom: 12 }}
                >
                  + Add New Project
                </Link>
                {[
                  { label: 'Manage All Projects', href: '/admin/projects' },
                  { label: 'Inquiries Inbox (3 New)', href: '/admin/inquiries' },
                  { label: 'Journal Articles Editor', href: '/admin/journal' },
                  { label: 'Media Assets Library', href: '/admin/media' },
                ].map((item) => (
                  <Link key={item.href} href={item.href} className="ad-action-link">
                    <span>{item.label}</span>
                    <span style={{ opacity: 0.5 }}>→</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* System Status Card */}
            <div className="ad-card">
              <div className="ad-card-body">
                <h2 className="ad-card-title" style={{ marginBottom: 16 }}>
                  System Health &amp; Sync
                </h2>
                <div className="ad-status-row">
                  <span
                    className="ad-status-dot"
                    style={{ background: 'var(--ad-emerald)', boxShadow: '0 0 8px var(--ad-emerald)' }}
                  />
                  <span>CMS Backend: Operational</span>
                </div>
                <div className="ad-status-row">
                  <span className="ad-status-dot" style={{ background: 'var(--ad-primary)' }} />
                  <span>{publishedCount} Public Projects Live</span>
                </div>
                <div className="ad-status-row">
                  <span className="ad-status-dot" style={{ background: 'var(--ad-cyan)' }} />
                  <span>Media CDN: High Performance</span>
                </div>
                <div className="ad-status-row">
                  <span className="ad-status-dot" style={{ background: 'var(--ad-amber)' }} />
                  <span>3 Lead Inquiries Awaiting Response</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
