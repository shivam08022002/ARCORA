'use client';

import { useState } from 'react';

export default function AdminTagsPage() {
  const [tags, setTags] = useState([
    'minimal', 'sustainable', 'glass', 'japanese', 'tower', 'biophilic',
    'landscape', 'infrastructure', 'renovation', 'timber', 'heritage', 'craft',
    'hotel', 'volcanic', 'coastal', 'stone', 'rammed-earth', 'civic', 'CLT'
  ]);
  const [newTag, setNewTag] = useState('');

  const addTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTag.trim()) return;
    setTags([...tags, newTag.trim().toLowerCase()]);
    setNewTag('');
  };

  return (
    <div className="ad-page">
      <div className="ad-stack">
        <div className="ad-header">
          <div>
            <p className="ad-header-pretitle">Taxonomy</p>
            <h1 className="ad-header-title">Tag Management</h1>
            <p className="ad-header-subtitle">Manage taxonomy tags for search and project filtering</p>
          </div>
        </div>

        <div className="ad-card">
          <div className="ad-card-body">
            <form onSubmit={addTag} className="ad-form-row" style={{ marginBottom: 20 }}>
              <input
                type="text"
                value={newTag}
                onChange={e => setNewTag(e.target.value)}
                placeholder="Add new tag (e.g. passive-house)..."
                className="ad-input"
              />
              <button type="submit" className="ad-btn ad-btn-primary" style={{ flexShrink: 0 }}>
                + Add Tag
              </button>
            </form>

            <div className="ad-tags-wrap">
              {tags.map((t, idx) => (
                <div key={idx} className="ad-tag">
                  <span>#{t}</span>
                  <button onClick={() => setTags(tags.filter((_, i) => i !== idx))} className="ad-tag-remove">
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
