'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getAllProjects } from '@/lib/api';
import { Project } from '@/types/project';

export default function AdminProjectsPage() {
  const [projectsList, setProjectsList] = useState<Project[]>(getAllProjects());
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filtered = projectsList.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.location.city.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const toggleStatus = (id: string) => {
    setProjectsList(prev => prev.map(p => {
      if (p.id === id) {
        const nextStatus = p.status === 'published' ? 'draft' : 'published';
        return { ...p, status: nextStatus };
      }
      return p;
    }));
  };

  const deleteProject = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      setProjectsList(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div className="ad-page">
      <div className="ad-stack">
        {/* Header */}
        <div className="ad-header">
          <div>
            <p className="ad-header-pretitle">Portfolio</p>
            <h1 className="ad-header-title">Project Management</h1>
            <p className="ad-header-subtitle">Search, filter, reorder, and edit projects</p>
          </div>
          <Link href="/admin/projects/new" className="ad-btn ad-btn-primary">
            + Add New Project
          </Link>
        </div>

        {/* Filter Bar */}
        <div className="ad-filter-bar">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search projects by title or city..."
            className="ad-input"
            style={{ maxWidth: 320 }}
          />
          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="ad-select"
          >
            <option value="all">All Categories</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="landscape">Landscape</option>
            <option value="interior">Interior</option>
          </select>
        </div>

        {/* Table */}
        <div className="ad-card">
          <div className="ad-overflow-x">
            <table className="ad-table">
              <thead>
                <tr>
                  <th className="ad-cell-center" style={{ width: 48 }}>Order</th>
                  <th>Project</th>
                  <th className="ad-hide-mobile">Category</th>
                  <th className="ad-hide-mobile">Location</th>
                  <th className="ad-hide-tablet">Year</th>
                  <th>Status</th>
                  <th className="ad-cell-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, idx) => (
                  <tr key={p.id}>
                    <td className="ad-cell-center ad-cell-muted" style={{ fontFamily: 'var(--ad-font)' }}>
                      ☰ {idx + 1}
                    </td>
                    <td>
                      <div className="ad-cell-title">{p.title}</div>
                      <div className="ad-cell-slug">{p.slug}</div>
                    </td>
                    <td className="ad-cell-muted ad-hide-mobile">{p.category}</td>
                    <td className="ad-cell-muted ad-hide-mobile">{p.location.city}, {p.location.country}</td>
                    <td className="ad-cell-muted ad-hide-tablet">{p.details.yearCompleted || '—'}</td>
                    <td>
                      <button
                        onClick={() => toggleStatus(p.id)}
                        className={`ad-badge ${
                          p.status === 'published' ? 'ad-badge-green'
                            : p.status === 'under_construction' ? 'ad-badge-amber'
                            : 'ad-badge-muted'
                        }`}
                      >
                        {p.status}
                      </button>
                    </td>
                    <td className="ad-cell-actions">
                      <Link href={`/admin/projects/${p.id}/edit`} className="ad-link ad-link-muted">Edit</Link>
                      <button onClick={() => deleteProject(p.id)} className="ad-link ad-link-red">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
