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
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-xl font-bold text-white tracking-wider">PROJECT MANAGEMENT</h1>
          <p className="text-zinc-500 text-xs mt-1">Search, Filter, Reorder, and Edit Projects</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="bg-white text-black font-semibold px-4 py-2.5 text-xs hover:bg-zinc-200 transition-colors inline-block text-center"
        >
          + Add New Project
        </Link>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#141414] p-4 border border-zinc-800">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search projects by title or city..."
          className="w-full sm:w-80 bg-zinc-900 border border-zinc-800 px-3 py-2 text-xs text-white outline-none focus:border-zinc-500"
        />

        <div className="flex items-center gap-4 w-full sm:w-auto">
          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 px-3 py-2 text-xs text-white outline-none focus:border-zinc-500 cursor-pointer"
          >
            <option value="all">All Categories</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="landscape">Landscape</option>
            <option value="interior">Interior</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#141414] border border-zinc-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 text-[10px] uppercase text-zinc-500 bg-zinc-900/40">
                <th className="p-4 w-12 text-center">Order</th>
                <th className="p-4">Project</th>
                <th className="p-4">Category</th>
                <th className="p-4">Location</th>
                <th className="p-4">Year</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 text-xs">
              {filtered.map((p, idx) => (
                <tr key={p.id} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-center text-zinc-600 font-mono">
                    ☰ {idx + 1}
                  </td>
                  <td className="p-4">
                    <p className="font-bold text-white">{p.title}</p>
                    <p className="text-[10px] text-zinc-500 font-mono mt-0.5">{p.slug}</p>
                  </td>
                  <td className="p-4 text-zinc-400 capitalize">{p.category}</td>
                  <td className="p-4 text-zinc-400">{p.location.city}, {p.location.country}</td>
                  <td className="p-4 text-zinc-400">{p.details.yearCompleted || '—'}</td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleStatus(p.id)}
                      className={`px-2.5 py-1 text-[9px] uppercase font-bold tracking-wider rounded-none transition-colors cursor-pointer ${
                        p.status === 'published'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800 hover:bg-emerald-900'
                          : p.status === 'under_construction'
                          ? 'bg-amber-950 text-amber-400 border border-amber-800'
                          : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                      }`}
                    >
                      {p.status}
                    </button>
                  </td>
                  <td className="p-4 text-right space-x-3">
                    <Link
                      href={`/admin/projects/${p.id}/edit`}
                      className="text-zinc-300 hover:text-white underline"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteProject(p.id)}
                      className="text-red-400 hover:text-red-300 underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
