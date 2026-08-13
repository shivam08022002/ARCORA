import { Project, ProjectCategory, ProjectsResponse } from '@/types/project';

const projects: Project[] = [
  {
    id: '1',
    slug: 'serene-glass-pavilion',
    title: 'Serene Glass Pavilion',
    subtitle: 'A sanctuary of light and silence',
    status: 'published',
    category: 'residential',
    location: {
      address: '12-4 Higashiyama, Sakyo-ku',
      city: 'Kyoto',
      country: 'Japan',
      coordinates: { lat: 35.0116, lng: 135.7681 },
      nearbyPlaces: [
        { name: 'Philosopher\'s Path', mode: 'walk', minutes: 8 },
        { name: 'Nanzen-ji Temple', mode: 'walk', minutes: 15 },
        { name: 'Kyoto Station', mode: 'drive', minutes: 20 },
      ],
    },
    description: {
      tagline: 'Where architecture dissolves into landscape',
      summary: 'Designed to blur the boundary between built form and terrain, the Serene Glass Pavilion sits within a bamboo grove on the eastern hills of Kyoto.',
      full: 'The pavilion emerges from a narrow site wedged between two ancient cedar trees. Rather than clear the land, the design wraps around the existing canopy, creating a series of interlocking volumes that step down the hillside.',
    },
    details: {
      yearCompleted: 2024,
      siteAreaSqFt: 4500,
      builtUpAreaSqFt: 3200,
      client: 'Private',
      principalArchitect: 'Aoi Yamada',
    },
    specifications: [
      { label: 'Structure', value: 'Steel frame with cross-laminated timber' },
      { label: 'Facade', value: 'Triple-glazed low-iron glass, cypress louvers' },
      { label: 'Certification', value: 'CASBEE S-rank' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80', title: 'Bamboo Courtyard', blurb: 'An internal garden that brings the grove inside.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80', caption: 'Reflecting pool view', type: 'image' },
    ],
    tags: ['minimal', 'sustainable', 'glass', 'japanese'],
    createdAt: '2024-03-15T10:00:00Z',
    updatedAt: '2024-06-20T14:30:00Z',
  },
  {
    id: '2',
    slug: 'apex-innovation-tower',
    title: 'Apex Innovation Tower',
    subtitle: 'Vertical campus for the next economy',
    status: 'published',
    category: 'commercial',
    location: {
      address: '88 Raffles Place',
      city: 'Singapore',
      country: 'Singapore',
      coordinates: { lat: 1.2838, lng: 103.8511 },
      nearbyPlaces: [
        { name: 'Raffles Place MRT', mode: 'walk', minutes: 3 },
      ],
    },
    description: {
      tagline: 'A tower that breathes',
      summary: 'A 42-storey mixed-use tower in Singapore\'s financial district, conceived as a vertical campus with sky gardens.',
      full: 'The tower\'s double-skin facade operates as a climate buffer, reducing solar heat gain while channeling breezes through sky gardens.',
    },
    details: {
      yearCompleted: 2023,
      siteAreaSqFt: 18000,
      builtUpAreaSqFt: 580000,
      client: 'CapitaLand Development',
      principalArchitect: 'Marcus Chen',
    },
    specifications: [
      { label: 'Structure', value: 'Steel diagrid exoskeleton' },
      { label: 'Certification', value: 'BCA Green Mark Platinum' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80', title: 'Sky Garden Level 24', blurb: 'A suspended forest of native Tembusu trees.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?auto=format&fit=crop&w=1200&q=80', caption: 'Tower view', type: 'image' },
    ],
    tags: ['tower', 'biophilic', 'commercial'],
    createdAt: '2023-11-01T09:00:00Z',
    updatedAt: '2024-02-15T11:00:00Z',
  },
  {
    id: '3',
    slug: 'urban-oasis-park',
    title: 'Urban Oasis Park',
    subtitle: 'Reclaiming the city, one hectare at a time',
    status: 'published',
    category: 'landscape',
    location: {
      address: 'Wilhelminakade 200',
      city: 'Rotterdam',
      country: 'Netherlands',
      coordinates: { lat: 51.9046, lng: 4.4862 },
      nearbyPlaces: [
        { name: 'Erasmus Bridge', mode: 'walk', minutes: 10 },
      ],
    },
    description: {
      tagline: 'Infrastructure as ecology',
      summary: 'A 3.2-hectare linear park built atop a decommissioned rail viaduct on Rotterdam\'s south bank.',
      full: 'The park retains the concrete viaduct as its structural spine, adding steel and timber boardwalks.',
    },
    details: {
      yearCompleted: 2022,
      siteAreaSqFt: 79500,
      builtUpAreaSqFt: 12000,
      client: 'Municipality of Rotterdam',
      principalArchitect: 'Lena van der Berg',
    },
    specifications: [
      { label: 'Structure', value: 'Reinforced concrete viaduct + timber boardwalks' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', title: 'Canopy Walkway', blurb: 'Elevated timber boardwalk.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80', caption: 'Linear park', type: 'image' },
    ],
    tags: ['landscape', 'public', 'sustainable'],
    createdAt: '2022-09-10T08:00:00Z',
    updatedAt: '2023-04-12T16:00:00Z',
  },
  {
    id: '4',
    slug: 'the-woven-house',
    title: 'The Woven House',
    subtitle: 'Craft and structure as one gesture',
    status: 'published',
    category: 'residential',
    location: {
      address: 'Rua das Janelas Verdes 47',
      city: 'Lisbon',
      country: 'Portugal',
      coordinates: { lat: 38.7052, lng: -9.1604 },
      nearbyPlaces: [
        { name: 'MAAT Museum', mode: 'walk', minutes: 5 },
      ],
    },
    description: {
      tagline: 'A dwelling stitched from ruin and invention',
      summary: 'A 19th-century warehouse converted into a family residence that preserves the stone shell with a timber lattice interior.',
      full: 'The architects inserted a free-standing timber structure within the shell, assembled using mortise-and-tenon joints.',
    },
    details: {
      yearCompleted: 2023,
      siteAreaSqFt: 2800,
      builtUpAreaSqFt: 4200,
      client: 'Private',
      principalArchitect: 'Sofia Almeida',
    },
    specifications: [
      { label: 'Structure', value: 'Stone masonry + timber lattice frame' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80', title: 'The Air Gap', blurb: 'A 150mm void carrying services invisibly.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', caption: 'Double height living space', type: 'image' },
    ],
    tags: ['renovation', 'timber', 'heritage'],
    createdAt: '2023-06-20T10:00:00Z',
    updatedAt: '2024-01-10T09:00:00Z',
  },
  {
    id: '5',
    slug: 'cloud-terrace-hotel',
    title: 'Cloud Terrace Hotel',
    subtitle: 'Hospitality carved from the mountainside',
    status: 'published',
    category: 'commercial',
    location: {
      address: 'Camino de los Volcanes km 8',
      city: 'Valle de Bravo',
      country: 'Mexico',
      coordinates: { lat: 19.1927, lng: -100.1314 },
      nearbyPlaces: [
        { name: 'Lake Avándaro', mode: 'walk', minutes: 20 },
      ],
    },
    description: {
      tagline: 'Above the cloud line, below the canopy',
      summary: 'A 24-room boutique hotel on a volcanic ridge where each suite is a discrete pavilion terraced into the slope.',
      full: 'Concrete piers lift each pavilion above the forest floor, leaving the natural volcanic ecosystem intact.',
    },
    details: {
      yearCompleted: 2024,
      siteAreaSqFt: 120000,
      builtUpAreaSqFt: 28000,
      client: 'Grupo Habita',
      principalArchitect: 'Carlos Bedoya',
    },
    specifications: [
      { label: 'Structure', value: 'Reinforced concrete piers, CLT frames' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80', title: 'Volcanic Basalt Cladding', blurb: 'Dry-stacked volcanic stone.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80', caption: 'Pavilion suite at dawn', type: 'image' },
    ],
    tags: ['hotel', 'landscape', 'volcanic'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-07-01T10:00:00Z',
  },
  {
    id: '6',
    slug: 'silk-corridor-residence',
    title: 'Silk Corridor Residence',
    subtitle: 'Interior as continuous landscape',
    status: 'published',
    category: 'interior',
    location: {
      address: '14 Cheyne Walk',
      city: 'London',
      country: 'United Kingdom',
      coordinates: { lat: 51.4825, lng: -0.1687 },
      nearbyPlaces: [
        { name: 'Chelsea Embankment', mode: 'walk', minutes: 2 },
      ],
    },
    description: {
      tagline: 'A 200-year-old shell, a timeless interior',
      summary: 'A complete interior transformation of a Grade II-listed townhouse in Chelsea using bespoke fumed oak joinery.',
      full: 'A 42-metre joinery element rises through five floors, providing display, storage, and acoustic damping.',
    },
    details: {
      yearCompleted: 2023,
      siteAreaSqFt: 1800,
      builtUpAreaSqFt: 5400,
      client: 'Private',
      principalArchitect: 'Hannah Blackwood',
    },
    specifications: [
      { label: 'Joinery', value: 'Fumed English oak, raw tussah silk' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80', title: 'Silk Acoustic Panel', blurb: 'Raw tussah silk panels.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80', caption: 'Drawing room joinery', type: 'image' },
    ],
    tags: ['interior', 'heritage', 'joinery'],
    createdAt: '2023-09-05T10:00:00Z',
    updatedAt: '2024-03-22T10:00:00Z',
  },
  {
    id: '7',
    slug: 'coastal-cliff-sanctuary',
    title: 'Coastal Cliff Sanctuary',
    subtitle: 'Climate-responsive courtyard living',
    status: 'published',
    category: 'residential',
    location: {
      address: 'Zirad Coast Road',
      city: 'Alibaug',
      country: 'India',
      coordinates: { lat: 18.6414, lng: 72.8722 },
      nearbyPlaces: [
        { name: 'Mandwa Jetty', mode: 'drive', minutes: 15 },
        { name: 'Mumbai Airport', mode: 'drive', minutes: 120 },
      ],
    },
    description: {
      tagline: 'Vernacular masonry meets tropical passive cooling',
      summary: 'A coastal retreat on the Arabian Sea featuring basalt masonry, shaded inner courtyards, and deep timber eaves for monsoon shelter.',
      full: 'Positioned along a sea-facing cliff in Alibaug, the residence integrates rainwater harvesting bioswales and stone verandas to maintain internal thermal comfort without air conditioning.',
    },
    details: {
      yearCompleted: 2024,
      siteAreaSqFt: 14000,
      builtUpAreaSqFt: 6200,
      client: 'Singhania Family',
      principalArchitect: 'Aoi Yamada & Vikram Singhania',
    },
    specifications: [
      { label: 'Structure', value: 'Local basalt masonry + teak timber roof grid' },
      { label: 'Cooling', value: 'Passive badgir wind tower + rainwater courtyard' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80', title: 'Veranda Sightlines', blurb: 'Uninterrupted view of the Arabian Sea horizon.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', caption: 'Courtyard view at dusk', type: 'image' },
    ],
    tags: ['coastal', 'indian', 'courtyard', 'sustainable'],
    createdAt: '2024-05-10T10:00:00Z',
    updatedAt: '2024-08-11T10:00:00Z',
  },
];

const articles = [
  {
    id: '1',
    title: 'The Silent Architecture of Light & Shadow',
    category: 'Monograph',
    readTimeMinutes: 6,
    excerpt: 'How spatial volume and seasonal sun orientation define the atmosphere of modern Japanese and Mediterranean dwellings.',
    author: { name: 'Aoi Yamada' },
    datePublished: 'October 2024',
  },
  {
    id: '2',
    title: 'Biophilic Structural Engineering in High-Rise Campuses',
    category: 'Research',
    readTimeMinutes: 8,
    excerpt: 'Integrating native microclimate species and passive cooling wind towers into tropical diagrid towers.',
    author: { name: 'Marcus Chen' },
    datePublished: 'August 2024',
  },
  {
    id: '3',
    title: 'Mortise & Tenon: The Craft of Mortarless Joinery',
    category: 'Craftsmanship',
    readTimeMinutes: 5,
    excerpt: 'Preserving 18th-century stone shells with floating timber structures that expand without metal fasteners.',
    author: { name: 'Sofia Almeida' },
    datePublished: 'May 2024',
  },
];

export function getAllProjects(): Project[] {
  return projects.filter(p => p.status !== 'draft');
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function getFeaturedProjects(count = 7): Project[] {
  return projects.filter(p => p.status === 'published').slice(0, count);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter(p => p.category === category && p.status !== 'draft');
}

export function getRelatedProjects(currentSlug: string, count?: number): Project[] {
  const remaining = projects.filter(p => p.slug !== currentSlug && p.status !== 'draft');
  return count ? remaining.slice(0, count) : remaining;
}

export function searchProjects(query: string): Project[] {
  const q = query.toLowerCase();
  return projects.filter(p =>
    p.status !== 'draft' && (
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.location.city.toLowerCase().includes(q)
    )
  );
}

export function getAllArticles() {
  return articles;
}
