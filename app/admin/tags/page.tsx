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
    <div className="space-y-8">
      <div className="border-b border-zinc-800 pb-6">
        <h1 className="text-xl font-bold text-white tracking-wider">TAG MANAGEMENT</h1>
        <p className="text-zinc-500 text-xs mt-1">Manage taxonomy tags for search and project filtering</p>
      </div>

      <div className="bg-[#141414] border border-zinc-800 p-6 space-y-6">
        <form onSubmit={addTag} className="flex gap-3">
          <input
            type="text"
            value={newTag}
            onChange={e => setNewTag(e.target.value)}
            placeholder="Add new tag (e.g. passive-house)..."
            className="flex-1 bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500"
          />
          <button
            type="submit"
            className="bg-white text-black font-bold px-6 py-3 text-xs hover:bg-zinc-200 transition-colors"
          >
            + Add Tag
          </button>
        </form>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-zinc-800">
          {tags.map((t, idx) => (
            <div key={idx} className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-3 py-1.5 text-xs text-zinc-300">
              <span>#{t}</span>
              <button
                onClick={() => setTags(tags.filter((_, i) => i !== idx))}
                className="text-zinc-500 hover:text-red-400 text-xs"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
