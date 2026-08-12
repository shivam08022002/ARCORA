'use client';

import { ProjectCategory } from '@/types/project';

interface ProjectFiltersProps {
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: 'newest' | 'oldest' | 'az';
  onSortChange: (sort: 'newest' | 'oldest' | 'az') => void;
}

const categories: { label: string; value: string }[] = [
  { label: 'All Work', value: 'all' },
  { label: 'Residential', value: 'residential' },
  { label: 'Commercial', value: 'commercial' },
  { label: 'Landscape', value: 'landscape' },
  { label: 'Interior', value: 'interior' },
];

export default function ProjectFilters({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
}: ProjectFiltersProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 py-8 border-t border-b border-grey-200">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2 md:gap-4">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => onSelectCategory(cat.value)}
            className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] transition-all cursor-pointer ${
              activeCategory === cat.value
                ? 'bg-black text-white'
                : 'bg-transparent text-grey-500 hover:text-black'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Search & Sort Controls */}
      <div className="flex flex-wrap items-center gap-4">
        {/* Search Input */}
        <div className="relative flex-1 md:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search projects..."
            className="w-full bg-transparent border-b border-grey-300 pb-2 text-xs font-light outline-none focus:border-black transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-0 top-0 text-xs text-grey-400 hover:text-black"
            >
              ✕
            </button>
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-grey-400">
            Sort:
          </span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as 'newest' | 'oldest' | 'az')}
            className="bg-transparent border-b border-grey-300 pb-2 text-xs font-light outline-none focus:border-black transition-colors cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="az">Alphabetical</option>
          </select>
        </div>
      </div>
    </div>
  );
}
