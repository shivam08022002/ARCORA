'use client';

import { useState, useMemo } from 'react';
import { getAllProjects } from '@/lib/api';
import ProjectFilters from '@/components/projects/ProjectFilters';
import ProjectGrid from '@/components/projects/ProjectGrid';

export default function WorkPage() {
  const allProjects = getAllProjects();

  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'az'>('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredProjects = useMemo(() => {
    let result = [...allProjects];

    if (category !== 'all') {
      result = result.filter(p => p.category === category);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.location.city.toLowerCase().includes(q) ||
        p.location.country.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => (b.details.yearCompleted || 9999) - (a.details.yearCompleted || 9999));
        break;
      case 'oldest':
        result.sort((a, b) => (a.details.yearCompleted || 9999) - (b.details.yearCompleted || 9999));
        break;
      case 'az':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }

    return result;
  }, [allProjects, category, search, sortBy]);

  // Reset page when filters change
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProjects.slice(start, start + itemsPerPage);
  }, [filteredProjects, currentPage, itemsPerPage]);

  return (
    <div className="pt-32 pb-24 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-grey-400 mb-4">
            Archive & Selected Portfolio
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] tracking-[-0.03em] mb-6">
            Our Work
          </h1>
          <p className="text-sm md:text-base font-light text-grey-500 leading-relaxed">
            A collection of spaces shaped by ideas, crafted with precision,
            and built to endure. Spanning residential sanctuaries, commercial towers,
            and public landscapes across 24 cities.
          </p>
        </div>

        {/* Filters */}
        <ProjectFilters
          activeCategory={category}
          onSelectCategory={(cat) => { setCategory(cat); setCurrentPage(1); }}
          searchQuery={search}
          onSearchChange={(q) => { setSearch(q); setCurrentPage(1); }}
          sortBy={sortBy}
          onSortChange={(sort) => { setSortBy(sort); setCurrentPage(1); }}
        />

        {/* Project Grid */}
        <ProjectGrid projects={paginatedProjects} />

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 pt-12 border-t border-grey-200">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] border border-grey-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black hover:text-white transition-colors cursor-pointer"
            >
              Previous
            </button>
            <span className="text-xs font-mono text-grey-500">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] border border-grey-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black hover:text-white transition-colors cursor-pointer"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
