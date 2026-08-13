'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Building2, Plus, Edit2, Trash2, MapPin, Search } from 'lucide-react';
import '@/app/admin/admin.css';

interface OfficePhotoAdmin {
  id: string;
  title: string;
  location: string;
  caption: string;
  image: string;
  isFeatured?: boolean;
}

const INITIAL_OFFICE_PHOTOS: OfficePhotoAdmin[] = [
  {
    id: 'mumbai-1',
    title: 'Central Drafting Atelier & Light Vault',
    location: 'MUMBAI, INDIA',
    caption: 'Daylight-oriented drafting tables & 1:1 joinery prototype mockups in Lower Parel Mill Campus.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    isFeatured: true,
  },
  {
    id: 'mumbai-2',
    title: 'Material Archives & Stone Samples Bay',
    location: 'MUMBAI, INDIA',
    caption: 'Curated natural basalt, limestone, and hand-woven silk textile library for material exploration.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85',
    isFeatured: true,
  },
  {
    id: 'lisbon-1',
    title: 'Historic Vaulted Joinery Workshop',
    location: 'LISBON, PORTUGAL',
    caption: '18th-century stone archways integrated with timber joinery workstations in Chiado district.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'lisbon-2',
    title: 'Architectural Modelmaking Studio',
    location: 'LISBON, PORTUGAL',
    caption: 'Laser-cutting & physical basswood massing model bench overlooking the Tagus River.',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'tokyo-1',
    title: 'Cypress Lattice & Microclimate Lab',
    location: 'TOKYO, JAPAN',
    caption: 'Aoyama research wing testing timber diagrids, passive air gaps, and seismic glass envelopes.',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80',
  },
];

export default function AdminOfficesPage() {
  const [photos, setPhotos] = useState<OfficePhotoAdmin[]>(INITIAL_OFFICE_PHOTOS);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<Partial<OfficePhotoAdmin>>({
    title: '', location: '', caption: '', image: '', isFeatured: false
  });

  const filteredPhotos = photos.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({ title: '', location: '', caption: '', image: '', isFeatured: false });
    setModalOpen(true);
  };

  const handleOpenEdit = (p: OfficePhotoAdmin) => {
    setEditingId(p.id);
    setForm({ ...p });
    setModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this studio image?')) {
      setPhotos(photos.filter(p => p.id !== id));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      setPhotos(photos.map(p => p.id === editingId ? { ...p, ...form } as OfficePhotoAdmin : p));
    } else {
      const newPhoto: OfficePhotoAdmin = {
        id: String(Date.now()),
        title: form.title || 'Studio Bay',
        location: form.location || 'MUMBAI, INDIA',
        caption: form.caption || 'Interior drafting hall and material laboratory.',
        image: form.image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
        isFeatured: !!form.isFeatured,
      };
      setPhotos([...photos, newPhoto]);
    }
    setModalOpen(false);
  };

  return (
    <div className="ad-page">
      <div className="ad-header">
        <div>
          <span className="ad-header-pretitle">Studio Ateliers</span>
          <h1 className="ad-header-title">Office Space CMS</h1>
          <p className="ad-header-subtitle">Manage studio photography, atelier descriptions, and physical office location cards.</p>
        </div>
        <button onClick={handleOpenAdd} className="ad-btn ad-btn-primary">
          <Plus size={14} />
          <span>Add Studio Photo</span>
        </button>
      </div>

      {/* Filter */}
      <div className="ad-card" style={{ marginBottom: 24 }}>
        <div className="ad-card-body" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Search size={16} style={{ color: 'var(--ad-text-dim)' }} />
          <input
            type="text"
            placeholder="Search by atelier title or location..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="ad-input"
            style={{ border: 'none', background: 'transparent' }}
          />
        </div>
      </div>

      {/* Grid */}
      <div className="ad-grid-3">
        {filteredPhotos.map(photo => (
          <div key={photo.id} className="ad-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16/10', background: '#000' }}>
              <Image
                src={photo.image}
                alt={photo.title}
                fill
                className="object-cover"
              />
              {photo.isFeatured && (
                <span className="ad-badge ad-badge-amber" style={{ position: 'absolute', top: 10, left: 10 }}>
                  FEATURED ROW
                </span>
              )}
              <span className="ad-badge ad-badge-blue" style={{ position: 'absolute', top: 10, right: 10 }}>
                {photo.location}
              </span>
            </div>
            <div className="ad-card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, padding: 20 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: '#FFF' }}>{photo.title}</h3>
              <p style={{ fontSize: 12, color: 'var(--ad-text-body)', lineHeight: 1.5, flex: 1 }}>{photo.caption}</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8, paddingTop: 12, borderTop: '1px solid var(--ad-border)', marginTop: 8 }}>
                <button onClick={() => handleOpenEdit(photo)} className="ad-btn ad-btn-secondary" style={{ padding: '6px 10px' }}>
                  <Edit2 size={12} />
                </button>
                <button onClick={() => handleDelete(photo.id)} className="ad-btn ad-btn-secondary" style={{ padding: '6px 10px', color: 'var(--ad-crimson)' }}>
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="ad-drawer-overlay" onClick={() => setModalOpen(false)}>
          <div className="ad-card" onClick={e => e.stopPropagation()} style={{ maxWidth: 540, width: '100%', margin: 'auto', background: '#0F172A' }}>
            <div className="ad-card-header">
              <span className="ad-card-title">{editingId ? 'Edit Studio Photo' : 'Add New Studio Photo'}</span>
              <button onClick={() => setModalOpen(false)} style={{ background: 'none', border: 'none', color: '#FFF', cursor: 'pointer' }}>✕</button>
            </div>
            <form onSubmit={handleSave} className="ad-card-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label className="ad-input-label">Atelier Room Title *</label>
                <input required type="text" className="ad-input" value={form.title || ''} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Central Drafting Atelier & Light Vault" />
              </div>
              <div>
                <label className="ad-input-label">Location Tag *</label>
                <input required type="text" className="ad-input" value={form.location || ''} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="MUMBAI, INDIA" />
              </div>
              <div>
                <label className="ad-input-label">High-Res Image URL *</label>
                <input required type="url" className="ad-input" value={form.image || ''} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="https://images.unsplash.com/..." />
              </div>
              <div>
                <label className="ad-input-label">Caption Narrative</label>
                <textarea rows={3} className="ad-textarea" value={form.caption || ''} onChange={e => setForm({ ...form, caption: e.target.value })} placeholder="Daylight-oriented drafting tables..." />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" id="featuredCheck" checked={!!form.isFeatured} onChange={e => setForm({ ...form, isFeatured: e.target.checked })} style={{ accentColor: 'var(--ad-primary)' }} />
                <label htmlFor="featuredCheck" style={{ fontSize: 12, color: 'var(--ad-text-body)' }}>Set as Featured 50% Top Row Card</label>
              </div>
              <button type="submit" className="ad-btn ad-btn-primary ad-btn-full" style={{ marginTop: 8 }}>
                <span>Save Studio Image</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
