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
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-xl font-bold text-white tracking-wider">JOURNAL ARTICLES EDITOR</h1>
          <p className="text-zinc-500 text-xs mt-1">Manage essays, publication posts, and studio research notes</p>
        </div>
        <button className="bg-white text-black font-semibold px-4 py-2 text-xs hover:bg-zinc-200 transition-colors">
          + Write New Essay
        </button>
      </div>

      <div className="bg-[#141414] border border-zinc-800">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-800 text-[10px] uppercase text-zinc-500 bg-zinc-900/40">
              <th className="p-4">Article Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 text-xs">
            {articles.map((art) => (
              <tr key={art.id} className="hover:bg-zinc-900/40">
                <td className="p-4 font-bold text-white">{art.title}</td>
                <td className="p-4 text-zinc-400 font-mono">{art.category}</td>
                <td className="p-4 text-zinc-400 font-mono">{art.date}</td>
                <td className="p-4">
                  <button
                    onClick={() => toggleStatus(art.id)}
                    className={`px-2.5 py-0.5 text-[9px] uppercase font-bold tracking-wider cursor-pointer ${
                      art.status === 'published' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                    }`}
                  >
                    {art.status}
                  </button>
                </td>
                <td className="p-4 text-right space-x-3">
                  <button className="text-zinc-300 hover:text-white underline">Edit</button>
                  <button onClick={() => setArticles(articles.filter(a => a.id !== art.id))} className="text-red-400 hover:text-red-300 underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
