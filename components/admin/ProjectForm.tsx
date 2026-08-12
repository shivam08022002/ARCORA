'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Project, ProjectCategory, ProjectStatus, NearbyPlace, ProjectSpecification, ProjectHighlight, ConstructionMilestone } from '@/types/project';

interface ProjectFormProps {
  initialData?: Partial<Project>;
  isNew?: boolean;
}

export default function ProjectForm({ initialData, isNew = false }: ProjectFormProps) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);

  // Form State
  const [title, setTitle] = useState(initialData?.title || '');
  const [slug, setSlug] = useState(initialData?.slug || '');
  const [subtitle, setSubtitle] = useState(initialData?.subtitle || '');
  const [category, setCategory] = useState<ProjectCategory>(initialData?.category || 'residential');
  const [status, setStatus] = useState<ProjectStatus>(initialData?.status || 'published');

  // Location
  const [address, setAddress] = useState(initialData?.location?.address || '');
  const [city, setCity] = useState(initialData?.location?.city || '');
  const [country, setCountry] = useState(initialData?.location?.country || '');
  const [lat, setLat] = useState(initialData?.location?.coordinates?.lat || 0);
  const [lng, setLng] = useState(initialData?.location?.coordinates?.lng || 0);
  const [nearbyPlaces, setNearbyPlaces] = useState<NearbyPlace[]>(initialData?.location?.nearbyPlaces || []);

  // Description
  const [tagline, setTagline] = useState(initialData?.description?.tagline || '');
  const [summary, setSummary] = useState(initialData?.description?.summary || '');
  const [fullDesc, setFullDesc] = useState(initialData?.description?.full || '');

  // Details
  const [yearCompleted, setYearCompleted] = useState<number | ''>(initialData?.details?.yearCompleted || '');
  const [siteArea, setSiteArea] = useState(initialData?.details?.siteAreaSqFt || 0);
  const [builtArea, setBuiltArea] = useState(initialData?.details?.builtUpAreaSqFt || 0);
  const [client, setClient] = useState(initialData?.details?.client || '');
  const [principalArchitect, setPrincipalArchitect] = useState(initialData?.details?.principalArchitect || '');

  // Specifications
  const [specifications, setSpecifications] = useState<ProjectSpecification[]>(
    initialData?.specifications || [
      { label: 'Structure', value: '' },
      { label: 'Facade', value: '' },
    ]
  );

  // Highlights
  const [highlights, setHighlights] = useState<ProjectHighlight[]>(
    initialData?.highlights || [
      { image: '/images/projects/sgp-highlight-1.jpg', title: '', blurb: '' },
    ]
  );

  // Milestones (for under_construction)
  const [milestones, setMilestones] = useState<ConstructionMilestone[]>(
    initialData?.constructionMilestones || [
      { label: 'Foundation Piling', weightPercent: 20, complete: true },
      { label: 'Superstructure', weightPercent: 40, complete: false },
    ]
  );

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (isNew) {
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      router.push('/admin/projects');
    }, 1200);
  };

  return (
    <form onSubmit={handleSave} className="space-y-12 max-w-4xl pb-24">
      {/* Top Banner */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-xl font-bold text-white tracking-wider">
            {isNew ? 'CREATE NEW PROJECT' : `EDIT: ${title}`}
          </h1>
          <p className="text-zinc-500 text-xs mt-1">Configure general info, media, location, and milestones</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStatus('draft')}
            className="border border-zinc-700 text-zinc-300 px-4 py-2 text-xs hover:bg-zinc-800 transition-colors"
          >
            Save Draft
          </button>
          <button
            type="submit"
            className="bg-white text-black font-semibold px-5 py-2 text-xs hover:bg-zinc-200 transition-colors"
          >
            {saved ? 'Saved!' : 'Publish Project'}
          </button>
        </div>
      </div>

      {/* SECTION 1: GENERAL INFORMATION */}
      <div className="bg-[#141414] border border-zinc-800 p-6 space-y-6">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider border-b border-zinc-800 pb-3">
          01. General Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={e => handleTitleChange(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500"
              placeholder="e.g. Serene Glass Pavilion"
            />
          </div>

          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Slug *</label>
            <input
              type="text"
              required
              value={slug}
              onChange={e => setSlug(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-zinc-400 outline-none focus:border-zinc-500 font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Subtitle</label>
          <input
            type="text"
            value={subtitle}
            onChange={e => setSubtitle(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500"
            placeholder="A short poetic summary..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Category</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value as ProjectCategory)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500 cursor-pointer"
            >
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="landscape">Landscape</option>
              <option value="interior">Interior</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Status</label>
            <select
              value={status}
              onChange={e => setStatus(e.target.value as ProjectStatus)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500 cursor-pointer"
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="under_construction">Under Construction</option>
            </select>
          </div>
        </div>
      </div>

      {/* SECTION 2: LOCATION & NEARBY PLACES */}
      <div className="bg-[#141414] border border-zinc-800 p-6 space-y-6">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider border-b border-zinc-800 pb-3">
          02. Location & Nearby Proximity
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Address</label>
            <input
              type="text"
              value={address}
              onChange={e => setAddress(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500"
              placeholder="Street Address"
            />
          </div>
          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">City</label>
            <input
              type="text"
              value={city}
              onChange={e => setCity(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500"
              placeholder="e.g. Kyoto"
            />
          </div>
          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Country</label>
            <input
              type="text"
              value={country}
              onChange={e => setCountry(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500"
              placeholder="e.g. Japan"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Latitude Coordinates</label>
            <input
              type="number"
              step="any"
              value={lat}
              onChange={e => setLat(parseFloat(e.target.value) || 0)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500 font-mono"
            />
          </div>
          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Longitude Coordinates</label>
            <input
              type="number"
              step="any"
              value={lng}
              onChange={e => setLng(parseFloat(e.target.value) || 0)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500 font-mono"
            />
          </div>
        </div>

        {/* Nearby Places List */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest">Nearby Landmarks (Walk/Drive)</label>
            <button
              type="button"
              onClick={() => setNearbyPlaces([...nearbyPlaces, { name: '', mode: 'walk', minutes: 5 }])}
              className="text-xs text-zinc-300 hover:text-white underline"
            >
              + Add Landmark
            </button>
          </div>
          <div className="space-y-3">
            {nearbyPlaces.map((place, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-zinc-900 p-3 border border-zinc-800">
                <input
                  type="text"
                  placeholder="Landmark Name (e.g. Metro Station)"
                  value={place.name}
                  onChange={e => {
                    const next = [...nearbyPlaces];
                    next[idx].name = e.target.value;
                    setNearbyPlaces(next);
                  }}
                  className="flex-1 bg-transparent text-xs text-white outline-none"
                />
                <select
                  value={place.mode}
                  onChange={e => {
                    const next = [...nearbyPlaces];
                    next[idx].mode = e.target.value as 'walk' | 'drive';
                    setNearbyPlaces(next);
                  }}
                  className="bg-zinc-800 text-xs text-white p-1.5 border border-zinc-700"
                >
                  <option value="walk">Walk</option>
                  <option value="drive">Drive</option>
                </select>
                <input
                  type="number"
                  placeholder="Minutes"
                  value={place.minutes}
                  onChange={e => {
                    const next = [...nearbyPlaces];
                    next[idx].minutes = parseInt(e.target.value) || 0;
                    setNearbyPlaces(next);
                  }}
                  className="w-20 bg-zinc-800 text-xs text-white p-1.5 border border-zinc-700 text-center"
                />
                <button
                  type="button"
                  onClick={() => setNearbyPlaces(nearbyPlaces.filter((_, i) => i !== idx))}
                  className="text-red-400 text-xs hover:text-red-300"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 3: DESCRIPTIONS */}
      <div className="bg-[#141414] border border-zinc-800 p-6 space-y-6">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider border-b border-zinc-800 pb-3">
          03. Descriptions & Narrative
        </h2>

        <div>
          <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Tagline</label>
          <input
            type="text"
            value={tagline}
            onChange={e => setTagline(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500"
            placeholder="A single sentence tagline..."
          />
        </div>

        <div>
          <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Short Summary</label>
          <textarea
            rows={2}
            value={summary}
            onChange={e => setSummary(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500 resize-none"
            placeholder="Executive summary..."
          />
        </div>

        <div>
          <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Full Project Description</label>
          <textarea
            rows={5}
            value={fullDesc}
            onChange={e => setFullDesc(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500 resize-y"
            placeholder="Complete narrative detailing architectural intent, material selection, climate strategy..."
          />
        </div>
      </div>

      {/* SECTION 4: DETAILS & SPECS */}
      <div className="bg-[#141414] border border-zinc-800 p-6 space-y-6">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider border-b border-zinc-800 pb-3">
          04. Technical Details & Specifications
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Year Completed</label>
            <input
              type="number"
              value={yearCompleted}
              onChange={e => setYearCompleted(e.target.value ? parseInt(e.target.value) : '')}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500 font-mono"
              placeholder="e.g. 2024 (leave blank if construction)"
            />
          </div>
          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Site Area (Sq Ft)</label>
            <input
              type="number"
              value={siteArea}
              onChange={e => setSiteArea(parseInt(e.target.value) || 0)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500 font-mono"
            />
          </div>
          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Built-Up Area (Sq Ft)</label>
            <input
              type="number"
              value={builtArea}
              onChange={e => setBuiltArea(parseInt(e.target.value) || 0)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500 font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Client</label>
            <input
              type="text"
              value={client}
              onChange={e => setClient(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500"
              placeholder="e.g. Private / Municipality"
            />
          </div>
          <div>
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-2">Principal Architect</label>
            <input
              type="text"
              value={principalArchitect}
              onChange={e => setPrincipalArchitect(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-zinc-500"
            />
          </div>
        </div>

        {/* Specifications List */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-[10px] text-zinc-400 uppercase tracking-widest">Specifications List</label>
            <button
              type="button"
              onClick={() => setSpecifications([...specifications, { label: '', value: '' }])}
              className="text-xs text-zinc-300 hover:text-white underline"
            >
              + Add Specification
            </button>
          </div>
          <div className="space-y-3">
            {specifications.map((spec, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-zinc-900 p-3 border border-zinc-800">
                <input
                  type="text"
                  placeholder="Label (e.g. Structure)"
                  value={spec.label}
                  onChange={e => {
                    const next = [...specifications];
                    next[idx].label = e.target.value;
                    setSpecifications(next);
                  }}
                  className="w-1/3 bg-transparent text-xs text-white outline-none border-b border-zinc-800"
                />
                <input
                  type="text"
                  placeholder="Value (e.g. Steel frame with cross-laminated timber)"
                  value={spec.value}
                  onChange={e => {
                    const next = [...specifications];
                    next[idx].value = e.target.value;
                    setSpecifications(next);
                  }}
                  className="flex-1 bg-transparent text-xs text-white outline-none border-b border-zinc-800"
                />
                <button
                  type="button"
                  onClick={() => setSpecifications(specifications.filter((_, i) => i !== idx))}
                  className="text-red-400 text-xs hover:text-red-300"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 5: CONSTRUCTION MILESTONES (SHOWN ONLY IF UNDER_CONSTRUCTION) */}
      {status === 'under_construction' && (
        <div className="bg-[#141414] border border-amber-900/60 p-6 space-y-6">
          <h2 className="text-sm font-bold text-amber-400 uppercase tracking-wider border-b border-zinc-800 pb-3">
            05. Construction Milestones (Under Construction Mode)
          </h2>
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs text-zinc-400">Track milestone weights (%) and completion status.</p>
            <button
              type="button"
              onClick={() => setMilestones([...milestones, { label: '', weightPercent: 10, complete: false }])}
              className="text-xs text-amber-400 hover:underline"
            >
              + Add Milestone
            </button>
          </div>
          <div className="space-y-3">
            {milestones.map((m, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-zinc-900 p-3 border border-zinc-800">
                <input
                  type="checkbox"
                  checked={m.complete}
                  onChange={e => {
                    const next = [...milestones];
                    next[idx].complete = e.target.checked;
                    setMilestones(next);
                  }}
                  className="accent-emerald-500 cursor-pointer"
                />
                <input
                  type="text"
                  placeholder="Milestone Label"
                  value={m.label}
                  onChange={e => {
                    const next = [...milestones];
                    next[idx].label = e.target.value;
                    setMilestones(next);
                  }}
                  className="flex-1 bg-transparent text-xs text-white outline-none"
                />
                <input
                  type="number"
                  placeholder="Weight %"
                  value={m.weightPercent}
                  onChange={e => {
                    const next = [...milestones];
                    next[idx].weightPercent = parseInt(e.target.value) || 0;
                    setMilestones(next);
                  }}
                  className="w-20 bg-zinc-800 text-xs text-white p-1.5 border border-zinc-700 text-center"
                />
                <button
                  type="button"
                  onClick={() => setMilestones(milestones.filter((_, i) => i !== idx))}
                  className="text-red-400 text-xs"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 6: HIGHLIGHTS EDITOR */}
      <div className="bg-[#141414] border border-zinc-800 p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">
            06. Architectural Highlights
          </h2>
          <button
            type="button"
            onClick={() => setHighlights([...highlights, { image: '/images/projects/sgp-highlight-1.jpg', title: '', blurb: '' }])}
            className="text-xs text-zinc-300 hover:text-white underline"
          >
            + Add Highlight
          </button>
        </div>
        <div className="space-y-4">
          {highlights.map((item, idx) => (
            <div key={idx} className="bg-zinc-900 p-4 border border-zinc-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-zinc-500 uppercase font-mono">Highlight #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => setHighlights(highlights.filter((_, i) => i !== idx))}
                  className="text-red-400 text-xs"
                >
                  Remove
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Highlight Title"
                  value={item.title}
                  onChange={e => {
                    const next = [...highlights];
                    next[idx].title = e.target.value;
                    setHighlights(next);
                  }}
                  className="bg-zinc-800 border border-zinc-700 p-2 text-xs text-white outline-none"
                />
                <input
                  type="text"
                  placeholder="Image Path / URL"
                  value={item.image}
                  onChange={e => {
                    const next = [...highlights];
                    next[idx].image = e.target.value;
                    setHighlights(next);
                  }}
                  className="bg-zinc-800 border border-zinc-700 p-2 text-xs text-white outline-none font-mono"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Short explanatory blurb..."
                value={item.blurb}
                onChange={e => {
                  const next = [...highlights];
                  next[idx].blurb = e.target.value;
                  setHighlights(next);
                }}
                className="w-full bg-zinc-800 border border-zinc-700 p-2 text-xs text-white outline-none resize-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* SAVE BUTTONS */}
      <div className="flex items-center justify-end gap-4 border-t border-zinc-800 pt-6">
        <button
          type="button"
          onClick={() => router.push('/admin/projects')}
          className="border border-zinc-700 text-zinc-400 px-5 py-2.5 text-xs hover:bg-zinc-800 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-white text-black font-bold px-8 py-2.5 text-xs hover:bg-zinc-200 transition-colors"
        >
          {saved ? 'Saved!' : 'Save & Publish'}
        </button>
      </div>
    </form>
  );
}
