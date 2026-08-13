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
    <form onSubmit={handleSave} className="ad-form-container ad-stack">
      {/* Top Banner */}
      <div className="ad-header">
        <div>
          <h1 className="ad-header-title">
            {isNew ? 'CREATE NEW PROJECT' : `EDIT: ${title}`}
          </h1>
          <p className="ad-header-subtitle">Configure general info, media, location, and milestones</p>
        </div>
        <div className="ad-row">
          <button
            type="button"
            onClick={() => setStatus('draft')}
            className="ad-btn ad-btn-secondary"
          >
            Save Draft
          </button>
          <button
            type="submit"
            className="ad-btn ad-btn-primary"
          >
            {saved ? 'Saved!' : 'Publish Project'}
          </button>
        </div>
      </div>

      {/* SECTION 1: GENERAL INFORMATION */}
      <div className="ad-card ad-card-body ad-stack-sm">
        <h2 className="ad-section-title">
          01. General Information
        </h2>

        <div className="ad-grid-2">
          <div>
            <label className="ad-input-label">Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={e => handleTitleChange(e.target.value)}
              className="ad-input"
              placeholder="e.g. Serene Glass Pavilion"
            />
          </div>

          <div>
            <label className="ad-input-label">Slug *</label>
            <input
              type="text"
              required
              value={slug}
              onChange={e => setSlug(e.target.value)}
              className="ad-input ad-input-mono"
            />
          </div>
        </div>

        <div>
          <label className="ad-input-label">Subtitle</label>
          <input
            type="text"
            value={subtitle}
            onChange={e => setSubtitle(e.target.value)}
            className="ad-input"
            placeholder="A short poetic summary..."
          />
        </div>

        <div className="ad-grid-2">
          <div>
            <label className="ad-input-label">Category</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value as ProjectCategory)}
              className="ad-select"
              style={{ width: '100%' }}
            >
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="landscape">Landscape</option>
              <option value="interior">Interior</option>
            </select>
          </div>

          <div>
            <label className="ad-input-label">Status</label>
            <select
              value={status}
              onChange={e => setStatus(e.target.value as ProjectStatus)}
              className="ad-select"
              style={{ width: '100%' }}
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="under_construction">Under Construction</option>
            </select>
          </div>
        </div>
      </div>

      {/* SECTION 2: LOCATION & NEARBY PLACES */}
      <div className="ad-card ad-card-body ad-stack-sm">
        <h2 className="ad-section-title">
          02. Location &amp; Nearby Proximity
        </h2>

        <div className="ad-grid-3">
          <div>
            <label className="ad-input-label">Address</label>
            <input
              type="text"
              value={address}
              onChange={e => setAddress(e.target.value)}
              className="ad-input"
              placeholder="Street Address"
            />
          </div>
          <div>
            <label className="ad-input-label">City</label>
            <input
              type="text"
              value={city}
              onChange={e => setCity(e.target.value)}
              className="ad-input"
              placeholder="e.g. Kyoto"
            />
          </div>
          <div>
            <label className="ad-input-label">Country</label>
            <input
              type="text"
              value={country}
              onChange={e => setCountry(e.target.value)}
              className="ad-input"
              placeholder="e.g. Japan"
            />
          </div>
        </div>

        <div className="ad-grid-2">
          <div>
            <label className="ad-input-label">Latitude Coordinates</label>
            <input
              type="number"
              step="any"
              value={lat}
              onChange={e => setLat(parseFloat(e.target.value) || 0)}
              className="ad-input ad-input-mono"
            />
          </div>
          <div>
            <label className="ad-input-label">Longitude Coordinates</label>
            <input
              type="number"
              step="any"
              value={lng}
              onChange={e => setLng(parseFloat(e.target.value) || 0)}
              className="ad-input ad-input-mono"
            />
          </div>
        </div>

        {/* Nearby Places List */}
        <div>
          <div className="ad-row-between" style={{ marginBottom: 12 }}>
            <label className="ad-input-label" style={{ marginBottom: 0 }}>Nearby Landmarks (Walk/Drive)</label>
            <button
              type="button"
              onClick={() => setNearbyPlaces([...nearbyPlaces, { name: '', mode: 'walk', minutes: 5 }])}
              className="ad-link ad-link-muted"
            >
              + Add Landmark
            </button>
          </div>
          <div className="ad-stack-sm">
            {nearbyPlaces.map((place, idx) => (
              <div key={idx} className="ad-row ad-form-item">
                <input
                  type="text"
                  placeholder="Landmark Name (e.g. Metro Station)"
                  value={place.name}
                  onChange={e => {
                    const next = [...nearbyPlaces];
                    next[idx].name = e.target.value;
                    setNearbyPlaces(next);
                  }}
                  className="ad-input"
                  style={{ flex: 1 }}
                />
                <select
                  value={place.mode}
                  onChange={e => {
                    const next = [...nearbyPlaces];
                    next[idx].mode = e.target.value as 'walk' | 'drive';
                    setNearbyPlaces(next);
                  }}
                  className="ad-select"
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
                  className="ad-input ad-input-mono"
                  style={{ width: 80, textAlign: 'center' }}
                />
                <button
                  type="button"
                  onClick={() => setNearbyPlaces(nearbyPlaces.filter((_, i) => i !== idx))}
                  className="ad-link ad-link-red"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 3: DESCRIPTIONS */}
      <div className="ad-card ad-card-body ad-stack-sm">
        <h2 className="ad-section-title">
          03. Descriptions &amp; Narrative
        </h2>

        <div>
          <label className="ad-input-label">Tagline</label>
          <input
            type="text"
            value={tagline}
            onChange={e => setTagline(e.target.value)}
            className="ad-input"
            placeholder="A single sentence tagline..."
          />
        </div>

        <div>
          <label className="ad-input-label">Short Summary</label>
          <textarea
            rows={2}
            value={summary}
            onChange={e => setSummary(e.target.value)}
            className="ad-textarea"
            style={{ resize: 'none' }}
            placeholder="Executive summary..."
          />
        </div>

        <div>
          <label className="ad-input-label">Full Project Description</label>
          <textarea
            rows={5}
            value={fullDesc}
            onChange={e => setFullDesc(e.target.value)}
            className="ad-textarea"
            style={{ resize: 'vertical' }}
            placeholder="Complete narrative detailing architectural intent, material selection, climate strategy..."
          />
        </div>
      </div>

      {/* SECTION 4: DETAILS & SPECS */}
      <div className="ad-card ad-card-body ad-stack-sm">
        <h2 className="ad-section-title">
          04. Technical Details &amp; Specifications
        </h2>

        <div className="ad-grid-3">
          <div>
            <label className="ad-input-label">Year Completed</label>
            <input
              type="number"
              value={yearCompleted}
              onChange={e => setYearCompleted(e.target.value ? parseInt(e.target.value) : '')}
              className="ad-input ad-input-mono"
              placeholder="e.g. 2024"
            />
          </div>
          <div>
            <label className="ad-input-label">Site Area (Sq Ft)</label>
            <input
              type="number"
              value={siteArea}
              onChange={e => setSiteArea(parseInt(e.target.value) || 0)}
              className="ad-input ad-input-mono"
            />
          </div>
          <div>
            <label className="ad-input-label">Built-Up Area (Sq Ft)</label>
            <input
              type="number"
              value={builtArea}
              onChange={e => setBuiltArea(parseInt(e.target.value) || 0)}
              className="ad-input ad-input-mono"
            />
          </div>
        </div>

        <div className="ad-grid-2">
          <div>
            <label className="ad-input-label">Client</label>
            <input
              type="text"
              value={client}
              onChange={e => setClient(e.target.value)}
              className="ad-input"
              placeholder="e.g. Private / Municipality"
            />
          </div>
          <div>
            <label className="ad-input-label">Principal Architect</label>
            <input
              type="text"
              value={principalArchitect}
              onChange={e => setPrincipalArchitect(e.target.value)}
              className="ad-input"
            />
          </div>
        </div>

        {/* Specifications List */}
        <div>
          <div className="ad-row-between" style={{ marginBottom: 12 }}>
            <label className="ad-input-label" style={{ marginBottom: 0 }}>Specifications List</label>
            <button
              type="button"
              onClick={() => setSpecifications([...specifications, { label: '', value: '' }])}
              className="ad-link ad-link-muted"
            >
              + Add Specification
            </button>
          </div>
          <div className="ad-stack-sm">
            {specifications.map((spec, idx) => (
              <div key={idx} className="ad-row ad-form-item">
                <input
                  type="text"
                  placeholder="Label (e.g. Structure)"
                  value={spec.label}
                  onChange={e => {
                    const next = [...specifications];
                    next[idx].label = e.target.value;
                    setSpecifications(next);
                  }}
                  className="ad-input"
                  style={{ width: '33%' }}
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
                  className="ad-input"
                  style={{ flex: 1 }}
                />
                <button
                  type="button"
                  onClick={() => setSpecifications(specifications.filter((_, i) => i !== idx))}
                  className="ad-link ad-link-red"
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
        <div className="ad-card ad-card-body ad-stack-sm" style={{ borderColor: 'rgba(255,183,77,0.3)' }}>
          <h2 className="ad-section-title ad-section-title-amber">
            05. Construction Milestones (Under Construction Mode)
          </h2>
          <div className="ad-row-between" style={{ marginBottom: 12 }}>
            <p style={{ fontSize: 12, color: 'var(--ad-text-muted)' }}>Track milestone weights (%) and completion status.</p>
            <button
              type="button"
              onClick={() => setMilestones([...milestones, { label: '', weightPercent: 10, complete: false }])}
              className="ad-link ad-link-blue"
            >
              + Add Milestone
            </button>
          </div>
          <div className="ad-stack-sm">
            {milestones.map((m, idx) => (
              <div key={idx} className="ad-row ad-form-item">
                <input
                  type="checkbox"
                  checked={m.complete}
                  onChange={e => {
                    const next = [...milestones];
                    next[idx].complete = e.target.checked;
                    setMilestones(next);
                  }}
                  className="ad-checkbox"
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
                  className="ad-input"
                  style={{ flex: 1 }}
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
                  className="ad-input ad-input-mono"
                  style={{ width: 80, textAlign: 'center' }}
                />
                <button
                  type="button"
                  onClick={() => setMilestones(milestones.filter((_, i) => i !== idx))}
                  className="ad-link ad-link-red"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 6: HIGHLIGHTS EDITOR */}
      <div className="ad-card ad-card-body ad-stack-sm">
        <div className="ad-row-between" style={{ borderBottom: '1px solid var(--ad-border)', paddingBottom: 12, marginBottom: 16 }}>
          <h2 className="ad-section-title" style={{ borderBottom: 'none', paddingBottom: 0, marginBottom: 0 }}>
            06. Architectural Highlights
          </h2>
          <button
            type="button"
            onClick={() => setHighlights([...highlights, { image: '/images/projects/sgp-highlight-1.jpg', title: '', blurb: '' }])}
            className="ad-link ad-link-muted"
          >
            + Add Highlight
          </button>
        </div>
        <div className="ad-stack-sm">
          {highlights.map((item, idx) => (
            <div key={idx} className="ad-highlight-card ad-stack-sm">
              <div className="ad-row-between">
                <span style={{ fontSize: 10, color: 'var(--ad-text-dim)', textTransform: 'uppercase', fontFamily: 'var(--ad-font)' }}>
                  Highlight #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => setHighlights(highlights.filter((_, i) => i !== idx))}
                  className="ad-link ad-link-red"
                >
                  Remove
                </button>
              </div>
              <div className="ad-grid-2">
                <input
                  type="text"
                  placeholder="Highlight Title"
                  value={item.title}
                  onChange={e => {
                    const next = [...highlights];
                    next[idx].title = e.target.value;
                    setHighlights(next);
                  }}
                  className="ad-input"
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
                  className="ad-input ad-input-mono"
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
                className="ad-textarea"
                style={{ resize: 'none' }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* SAVE BUTTONS */}
      <div className="ad-row" style={{ justifySelf: 'flex-end', justifyContent: 'flex-end', paddingTop: 24, borderTop: '1px solid var(--ad-border)' }}>
        <button
          type="button"
          onClick={() => router.push('/admin/projects')}
          className="ad-btn ad-btn-secondary"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="ad-btn ad-btn-primary"
        >
          {saved ? 'Saved!' : 'Save & Publish'}
        </button>
      </div>
    </form>
  );
}
