'use client';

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
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 py-8 border-t border-b border-ink/10">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2 md:gap-3">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => onSelectCategory(cat.value)}
            className={`px-4 py-2 text-xs font-sans font-semibold uppercase tracking-[0.15em] rounded-full transition-all cursor-pointer ${
              activeCategory === cat.value
                ? 'bg-forest text-cream shadow-md'
                : 'bg-transparent text-ink/70 hover:text-gold hover:bg-forest/5'
            }`}
            data-magnetic
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Search & Sort Controls */}
      <div className="flex flex-wrap items-center gap-6">
        {/* Search Input */}
        <div className="relative flex-1 md:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search projects..."
            className="w-full bg-transparent border-b border-gold/40 pb-2 text-xs font-sans text-ink outline-none focus:border-gold transition-colors placeholder:text-ink/40"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-0 top-0 text-xs text-ink/40 hover:text-gold"
            >
              ✕
            </button>
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2">
          <span className="eyebrow text-gold/80">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as 'newest' | 'oldest' | 'az')}
            className="bg-transparent border-b border-gold/40 pb-2 text-xs font-sans text-ink outline-none focus:border-gold transition-colors cursor-pointer"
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
