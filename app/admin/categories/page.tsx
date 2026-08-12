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
    setCategories([
      ...categories,
      {
        id: String(Date.now()),
        name: newName,
        slug: newName.toLowerCase().replace(/\s+/g, '-'),
        count: 0,
      },
    ]);
    setNewName('');
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-zinc-800 pb-6">
        <h1 className="text-xl font-bold text-white tracking-wider">CATEGORY MANAGEMENT</h1>
        <p className="text-zinc-500 text-xs mt-1">Organize architectural projects into core disciplines</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Category List */}
        <div className="lg:col-span-8 bg-[#141414] border border-zinc-800 p-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 text-[10px] uppercase text-zinc-500">
                <th className="pb-3">Name</th>
                <th className="pb-3">Slug</th>
                <th className="pb-3">Projects</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800 text-xs">
              {categories.map((c) => (
                <tr key={c.id} className="hover:bg-zinc-900/40">
                  <td className="py-3 font-bold text-white">{c.name}</td>
                  <td className="py-3 text-zinc-400 font-mono">{c.slug}</td>
                  <td className="py-3 text-zinc-400">{c.count} projects</td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => setCategories(categories.filter(cat => cat.id !== c.id))}
                      className="text-red-400 hover:text-red-300 underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add Form */}
        <div className="lg:col-span-4 bg-[#141414] border border-zinc-800 p-6">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Add Category</h2>
          <form onSubmit={addCategory} className="space-y-4">
            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Category Name</label>
              <input
                type="text"
                required
                value={newName}
                onChange={e => setNewName(e.target.value)}
                placeholder="e.g. Cultural & Civic"
                className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-white text-black font-bold p-3 text-xs hover:bg-zinc-200 transition-colors"
            >
              + Create Category
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
