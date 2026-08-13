'use client';

import { useState } from 'react';

const mockJournal = [
  { id: '1', title: 'The Quiet Radicalism of Rammed Earth in Maritime Climates', category: 'Materials', date: 'Aug 10, 2026', status: 'published' },
  { id: '2', title: 'Designing for Thermal Autonomy: Badgir Wind Towers in Modern Medina', category: 'Climate', date: 'Jun 22, 2026', status: 'published' },
  { id: '3', title: 'Why 150mm Air Gaps are Revolutionising Heritage Restorations', category: 'Craft', date: 'Apr 14, 2026', status: 'published' },
  { id: '4', title: 'Acoustic Joinery: Engineering Raw Silk Panels for Listed Buildings', category: 'Craft', date: 'Jan 10, 2026', status: 'draft' },
];

export default function AdminJournalPage() {
  const [articles, setArticles] = useState(mockJournal);

  const toggleStatus = (id: string) => {
    setArticles(articles.map(a => a.id === id ? { ...a, status: a.status === 'published' ? 'draft' : 'published' } : a));
  };

  return (
    <div className="ad-page">
      <div className="ad-stack">
        <div className="ad-header">
          <div>
            <p className="ad-header-pretitle">Content</p>
            <h1 className="ad-header-title">Journal Articles</h1>
            <p className="ad-header-subtitle">Manage essays, publication posts, and studio research notes</p>
          </div>
          <button className="ad-btn ad-btn-primary">+ Write New Essay</button>
        </div>

        <div className="ad-card">
          <div className="ad-overflow-x">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Article Title</th>
                  <th className="ad-hide-mobile">Category</th>
                  <th className="ad-hide-mobile">Date</th>
                  <th>Status</th>
                  <th className="ad-cell-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((art) => (
                  <tr key={art.id}>
                    <td className="ad-cell-title">{art.title}</td>
                    <td className="ad-cell-muted ad-hide-mobile" style={{ fontFamily: 'var(--ad-font)' }}>{art.category}</td>
                    <td className="ad-cell-muted ad-hide-mobile" style={{ fontFamily: 'var(--ad-font)' }}>{art.date}</td>
                    <td>
                      <button
                        onClick={() => toggleStatus(art.id)}
                        className={`ad-badge ${art.status === 'published' ? 'ad-badge-green' : 'ad-badge-muted'}`}
                      >
                        {art.status}
                      </button>
                    </td>
                    <td className="ad-cell-actions">
                      <button className="ad-link ad-link-muted">Edit</button>
                      <button onClick={() => setArticles(articles.filter(a => a.id !== art.id))} className="ad-link ad-link-red">Delete</button>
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
