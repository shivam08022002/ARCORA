'use client';

import { useState } from 'react';

const mockInquiries = [
  {
    id: '1', name: 'Eleanor Vance', email: 'eleanor@vance-holdings.com', phone: '+1 (415) 890-1234',
    category: 'residential', date: 'August 12, 2026', read: false,
    message: 'We are seeking an architectural practice for a coastal cliffside pavilion in Carmel-by-the-Sea. Approximately 4,500 sq ft with an emphasis on passive cooling and raw timber.',
  },
  {
    id: '2', name: 'Hiroshi Tanaka', email: 'h.tanaka@mori-dev.co.jp', phone: '+81 3 5555 0188',
    category: 'commercial', date: 'August 10, 2026', read: true,
    message: 'Requesting RFP documents for a 30-storey wooden hybrid tower in Osaka CBD. High interest in your diagrid structure methodology.',
  },
  {
    id: '3', name: 'Carlos Mendoza', email: 'cmendoza@valle-resorts.mx', phone: '+52 55 1234 5678',
    category: 'commercial', date: 'August 05, 2026', read: true,
    message: 'Inquiring about phase 2 extension of eco-resort cabins in Valle de Bravo following your work on Cloud Terrace Hotel.',
  },
];

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState(mockInquiries);
  const [selectedId, setSelectedId] = useState<string | null>('1');
  const selected = inquiries.find(i => i.id === selectedId);

  const toggleRead = (id: string) => {
    setInquiries(inquiries.map(i => i.id === id ? { ...i, read: !i.read } : i));
  };

  return (
    <div className="ad-page">
      <div className="ad-stack">
        <div className="ad-header">
          <div>
            <p className="ad-header-pretitle">Inbox</p>
            <h1 className="ad-header-title">Inquiries Inbox</h1>
            <p className="ad-header-subtitle">Client leads, commission requests, and project contact forms</p>
          </div>
        </div>

        <div className="ad-grid-12">
          {/* List */}
          <div className="ad-card">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                onClick={() => setSelectedId(inq.id)}
                className={`ad-inbox-item ${selectedId === inq.id ? 'ad-inbox-item-active' : ''}`}
              >
                <div className="ad-row-between" style={{ marginBottom: 4 }}>
                  <span className={`ad-inbox-item-name ${inq.read ? 'ad-inbox-item-name-read' : ''}`}>
                    {inq.name}
                  </span>
                  <span className="ad-inbox-item-date">{inq.date}</span>
                </div>
                <p className="ad-inbox-item-cat">{inq.category} Commission</p>
                <p className="ad-inbox-item-preview">{inq.message}</p>
              </div>
            ))}
          </div>

          {/* Detail */}
          <div className="ad-card">
            {selected ? (
              <div className="ad-inbox-detail">
                <div className="ad-inbox-detail-header">
                  <div>
                    <h2 className="ad-inbox-detail-name">{selected.name}</h2>
                    <p className="ad-inbox-detail-contact">{selected.email} • {selected.phone}</p>
                  </div>
                  <button onClick={() => toggleRead(selected.id)} className="ad-btn ad-btn-secondary">
                    {selected.read ? 'Mark Unread' : 'Mark Read'}
                  </button>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <span className="ad-input-label">Project Category</span>
                  <span className="ad-badge ad-badge-muted" style={{ textTransform: 'capitalize' }}>
                    {selected.category} Architecture
                  </span>
                </div>

                <div style={{ marginBottom: 24 }}>
                  <span className="ad-input-label">Message Body</span>
                  <p className="ad-inbox-message">{selected.message}</p>
                </div>

                <div style={{ paddingTop: 20, borderTop: '1px solid var(--ad-border)' }}>
                  <a href={`mailto:${selected.email}`} className="ad-btn ad-btn-primary">
                    Reply via Email →
                  </a>
                </div>
              </div>
            ) : (
              <div className="ad-inbox-detail" style={{ textAlign: 'center', padding: '80px 24px', color: 'var(--ad-text-dim)' }}>
                Select an inquiry from the inbox to view details.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
