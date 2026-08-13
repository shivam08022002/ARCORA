'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Users, Plus, Edit2, Trash2, Mail, MapPin, Search } from 'lucide-react';
import '@/app/admin/admin.css';

interface TeamMemberAdmin {
  id: string;
  name: string;
  role: string;
  location: string;
  image: string;
  bio: string;
  specialties: string[];
  isFounder?: boolean;
  email: string;
}

const INITIAL_MEMBERS: TeamMemberAdmin[] = [
  {
    id: '1',
    name: 'Ar. Vikram Shah',
    role: 'Founder & Design Principal',
    location: 'Mumbai & Lisbon',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    bio: 'Founded ARCORA in 2012. 22+ years of international practice pioneering passive climate responses, stone joinery, and masterplanning across South Asia and Europe.',
    specialties: ['Studio Founder', 'Masterplanning', 'Stone Joinery'],
    isFounder: true,
    email: 'v.shah@arcora-studio.com',
  },
  {
    id: '2',
    name: 'Ar. Meera Iyer',
    role: 'Partner & Heritage Director',
    location: 'Mumbai & Lisbon',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    bio: 'Specializing in historic 18th-century bungalow restorations, adaptive reuse, Grade II listed structures, and raw timber retrofits.',
    specialties: ['Adaptive Reuse', 'Historic Fabrics', 'Timber Retrofits'],
    email: 'm.iyer@arcora-studio.com',
  },
  {
    id: '3',
    name: 'Ar. Kabir Sharma',
    role: 'Director of Timber Engineering',
    location: 'Bengaluru & Tokyo',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    bio: 'Expert in cross-laminated timber (CLT) diagrids, badgir wind catchers, seismic glass enclosures, and microclimatic engineering.',
    specialties: ['CLT Diagrids', 'Wind Towers', 'Seismic Enclosures'],
    email: 'k.sharma@arcora-studio.com',
  },
  {
    id: '4',
    name: 'Dr. Ananya Roy',
    role: 'Principal Landscape Urbanist',
    location: 'Bengaluru & Goa',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
    bio: 'Pioneered closed-loop stormwater bioswales, native forest canopy microclimates, and biophilic open spaces for dense tropical cities.',
    specialties: ['Bioswales', 'Canopy Microclimates', 'Native Flora'],
    email: 'a.roy@arcora-studio.com',
  },
];

export default function AdminTeamPage() {
  const [members, setMembers] = useState<TeamMemberAdmin[]>(INITIAL_MEMBERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<Partial<TeamMemberAdmin>>({
    name: '', role: '', location: '', image: '', bio: '', email: '', specialties: [], isFounder: false
  });
  const [tagInput, setTagInput] = useState('');

  const filteredMembers = members.filter(m =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({ name: '', role: '', location: '', image: '', bio: '', email: '', specialties: [], isFounder: false });
    setTagInput('');
    setModalOpen(true);
  };

  const handleOpenEdit = (m: TeamMemberAdmin) => {
    setEditingId(m.id);
    setForm({ ...m });
    setTagInput(m.specialties.join(', '));
    setModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this team member?')) {
      setMembers(members.filter(m => m.id !== id));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const specialties = tagInput.split(',').map(s => s.trim()).filter(Boolean);

    if (editingId) {
      setMembers(members.map(m => m.id === editingId ? { ...m, ...form, specialties } as TeamMemberAdmin : m));
    } else {
      const newMember: TeamMemberAdmin = {
        id: String(Date.now()),
        name: form.name || 'New Principal',
        role: form.role || 'Partner',
        location: form.location || 'Mumbai',
        image: form.image || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
        bio: form.bio || 'Principal architect leading studio practice.',
        specialties: specialties.length ? specialties : ['Architecture'],
        isFounder: !!form.isFounder,
        email: form.email || 'info@arcora-studio.com',
      };
      setMembers([...members, newMember]);
    }
    setModalOpen(false);
  };

  return (
    <div className="ad-page">
      <div className="ad-header">
        <div>
          <span className="ad-header-pretitle">Studio Leadership</span>
          <h1 className="ad-header-title">Team Members CMS</h1>
          <p className="ad-header-subtitle">Manage studio principals, portraits, roles, and specialties displayed on the public site.</p>
        </div>
        <button onClick={handleOpenAdd} className="ad-btn ad-btn-primary">
          <Plus size={14} />
          <span>Add Team Member</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="ad-card" style={{ marginBottom: 24 }}>
        <div className="ad-card-body" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Search size={16} style={{ color: 'var(--ad-text-dim)' }} />
          <input
            type="text"
            placeholder="Search by name, role, or location..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="ad-input"
            style={{ border: 'none', background: 'transparent' }}
          />
        </div>
      </div>

      {/* Team Cards Grid */}
      <div className="ad-grid-4">
        {filteredMembers.map(member => (
          <div key={member.id} className="ad-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16/11', background: '#000' }}>
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover"
              />
              {member.isFounder && (
                <span className="ad-badge ad-badge-amber" style={{ position: 'absolute', top: 10, left: 10 }}>
                  FOUNDER
                </span>
              )}
              <span className="ad-badge ad-badge-blue" style={{ position: 'absolute', top: 10, right: 10 }}>
                {member.location}
              </span>
            </div>
            <div className="ad-card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, padding: 20 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#FFF' }}>{member.name}</h3>
                <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--ad-primary)', textTransform: 'uppercase' }}>{member.role}</p>
              </div>
              <p style={{ fontSize: 12, color: 'var(--ad-text-body)', lineHeight: 1.5, flex: 1 }}>{member.bio}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
                {member.specialties.map((s, i) => (
                  <span key={i} style={{ fontSize: 9, background: 'rgba(255,255,255,0.06)', padding: '2px 6px', borderRadius: 4, color: 'var(--ad-text-dim)' }}>
                    {s}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid var(--ad-border)', marginTop: 8 }}>
                <a href={`mailto:${member.email}`} style={{ fontSize: 11, color: 'var(--ad-text-dim)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Mail size={12} />
                  <span>Email</span>
                </a>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => handleOpenEdit(member)} className="ad-btn ad-btn-secondary" style={{ padding: '6px 10px' }}>
                    <Edit2 size={12} />
                  </button>
                  <button onClick={() => handleDelete(member.id)} className="ad-btn ad-btn-secondary" style={{ padding: '6px 10px', color: 'var(--ad-crimson)' }}>
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="ad-drawer-overlay" onClick={() => setModalOpen(false)}>
          <div className="ad-card" onClick={e => e.stopPropagation()} style={{ maxWidth: 540, width: '100%', margin: 'auto', background: '#0F172A' }}>
            <div className="ad-card-header">
              <span className="ad-card-title">{editingId ? 'Edit Team Member' : 'Add New Team Member'}</span>
              <button onClick={() => setModalOpen(false)} style={{ background: 'none', border: 'none', color: '#FFF', cursor: 'pointer' }}>✕</button>
            </div>
            <form onSubmit={handleSave} className="ad-card-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label className="ad-input-label">Full Name *</label>
                <input required type="text" className="ad-input" value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Ar. Vikram Shah" />
              </div>
              <div>
                <label className="ad-input-label">Role / Title *</label>
                <input required type="text" className="ad-input" value={form.role || ''} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="Founder & Design Principal" />
              </div>
              <div>
                <label className="ad-input-label">Location Badges</label>
                <input type="text" className="ad-input" value={form.location || ''} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="Mumbai & Lisbon" />
              </div>
              <div>
                <label className="ad-input-label">Portrait Image URL</label>
                <input type="url" className="ad-input" value={form.image || ''} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="https://images.unsplash.com/..." />
              </div>
              <div>
                <label className="ad-input-label">Email Address</label>
                <input type="email" className="ad-input" value={form.email || ''} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="v.shah@arcora-studio.com" />
              </div>
              <div>
                <label className="ad-input-label">Specialties (comma-separated)</label>
                <input type="text" className="ad-input" value={tagInput} onChange={e => setTagInput(e.target.value)} placeholder="Masterplanning, Stone Joinery, Passive Solar" />
              </div>
              <div>
                <label className="ad-input-label">Bio Narrative</label>
                <textarea rows={3} className="ad-textarea" value={form.bio || ''} onChange={e => setForm({ ...form, bio: e.target.value })} placeholder="22+ years of international practice..." />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" id="founderCheck" checked={!!form.isFounder} onChange={e => setForm({ ...form, isFounder: e.target.checked })} style={{ accentColor: 'var(--ad-primary)' }} />
                <label htmlFor="founderCheck" style={{ fontSize: 12, color: 'var(--ad-text-body)' }}>Highlight as Founder & Principal</label>
              </div>
              <button type="submit" className="ad-btn ad-btn-primary ad-btn-full" style={{ marginTop: 8 }}>
                <span>Save Member</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
