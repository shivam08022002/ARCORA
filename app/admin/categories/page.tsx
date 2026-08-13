'use client';

import { useState } from 'react';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([
    { id: '1', name: 'Residential', slug: 'residential', count: 4 },
    { id: '2', name: 'Commercial', slug: 'commercial', count: 4 },
    { id: '3', name: 'Landscape', slug: 'landscape', count: 2 },
    { id: '4', name: 'Interior', slug: 'interior', count: 2 },
  ]);
  const [newName, setNewName] = useState('');

  const addCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setCategories([...categories, { id: String(Date.now()), name: newName, slug: newName.toLowerCase().replace(/\s+/g, '-'), count: 0 }]);
    setNewName('');
  };

  return (
    <div className="ad-page">
      <div className="ad-stack">
        <div className="ad-header">
          <div>
            <p className="ad-header-pretitle">Taxonomy</p>
            <h1 className="ad-header-title">Category Management</h1>
            <p className="ad-header-subtitle">Organize architectural projects into core disciplines</p>
          </div>
        </div>

        <div className="ad-grid-12">
          {/* Table */}
          <div className="ad-card">
            <div className="ad-overflow-x">
              <table className="ad-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Slug</th>
                    <th>Projects</th>
                    <th className="ad-cell-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((c) => (
                    <tr key={c.id}>
                      <td className="ad-cell-title">{c.name}</td>
                      <td className="ad-cell-muted" style={{ fontFamily: 'var(--ad-font)' }}>{c.slug}</td>
                      <td className="ad-cell-muted">{c.count} projects</td>
                      <td className="ad-cell-right">
                        <button onClick={() => setCategories(categories.filter(cat => cat.id !== c.id))} className="ad-link ad-link-red">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add Form */}
          <div className="ad-card">
            <div className="ad-card-body">
              <h2 className="ad-card-title" style={{ marginBottom: 16 }}>Add Category</h2>
              <form onSubmit={addCategory}>
                <div style={{ marginBottom: 16 }}>
                  <label className="ad-input-label">Category Name</label>
                  <input
                    type="text" required
                    value={newName}
                    onChange={e => setNewName(e.target.value)}
                    placeholder="e.g. Cultural & Civic"
                    className="ad-input"
                  />
                </div>
                <button type="submit" className="ad-btn ad-btn-primary ad-btn-full">
                  + Create Category
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
