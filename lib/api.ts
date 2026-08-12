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
        { name: 'Kansai International Airport', mode: 'drive', minutes: 90 },
      ],
    },
    description: {
      tagline: 'Where architecture dissolves into landscape',
      summary: 'Designed to blur the boundary between built form and terrain, the Serene Glass Pavilion sits within a bamboo grove on the eastern hills of Kyoto. Floor-to-ceiling glazing frames views that shift with every season.',
      full: 'The pavilion emerges from a narrow site wedged between two ancient cedar trees. Rather than clear the land, the design wraps around the existing canopy, creating a series of interlocking volumes that step down the hillside. The primary living space floats above a reflecting pool, supported by slender steel columns that almost disappear against the vertical rhythm of the surrounding bamboo. Materials were sourced within a 50-kilometer radius: local cypress for the ceiling lattice, Shigaraki clay tiles for the wet areas, and hand-forged ironwork by a Kyoto blacksmith for the stair balustrade. The house operates entirely off-grid, with photovoltaic glass panels integrated into the south-facing roof planes and a rainwater harvesting system feeding a 12,000-litre underground cistern.',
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
      { label: 'Roofing', value: 'Standing-seam zinc with integrated PV' },
      { label: 'Flooring', value: 'Polished concrete, honed Aji stone' },
      { label: 'Climate', value: 'Radiant floor heating, natural ventilation' },
      { label: 'Certification', value: 'CASBEE S-rank' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80', title: 'Bamboo Courtyard', blurb: 'An internal garden that brings the grove inside, filtering daylight through a canopy of living bamboo.' },
      { image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80', title: 'Floating Engawa', blurb: 'The traditional veranda reinterpreted as a cantilevered concrete shelf suspended over water.' },
      { image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80', title: 'Cypress Lattice Ceiling', blurb: 'Hand-joined cypress strips create a warm, textured ceiling that diffuses overhead light.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80', caption: 'View from the reflecting pool', type: 'image' },
      { url: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80', caption: 'Interior living space at dusk', type: 'image' },
      { url: 'https://images.unsplash.com/photo-1600573472591-ee6c563aaec9?auto=format&fit=crop&w=1200&q=80', caption: 'Bamboo courtyard detail', type: 'image' },
      { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', caption: 'Kitchen and dining pavilion', type: 'image' },
      { url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80', caption: 'Ground floor plan elevation', type: 'drawing' },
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
        { name: 'Marina Bay Sands', mode: 'walk', minutes: 12 },
        { name: 'Changi Airport', mode: 'drive', minutes: 25 },
      ],
    },
    description: {
      tagline: 'A tower that breathes',
      summary: 'A 42-storey mixed-use tower in Singapore\'s financial district, conceived as a vertical campus where co-working floors, sky gardens, and public terraces are woven into a single permeable structure.',
      full: 'The tower\'s double-skin facade operates as a climate buffer — the outer layer of perforated aluminium shades the interior while channelling prevailing winds through the building\'s sky gardens every eight floors. Each garden is planted with species native to Singapore\'s original coastal forest, creating micro-ecosystems that reduce ambient temperature by up to 4°C. The structural system uses a diagrid exoskeleton, freeing the interior of columns and allowing tenants to configure floor plates of up to 25,000 square feet without obstruction.',
    },
    details: {
      yearCompleted: 2023,
      siteAreaSqFt: 18000,
      builtUpAreaSqFt: 580000,
      client: 'CapitaLand Development',
      principalArchitect: 'Marcus Chen',
    },
    specifications: [
      { label: 'Structure', value: 'Steel diagrid exoskeleton, post-tensioned concrete cores' },
      { label: 'Facade', value: 'Double-skin: perforated aluminium + unitised curtain wall' },
      { label: 'Height', value: '196 metres / 42 storeys' },
      { label: 'Sky Gardens', value: '5 levels, total 12,000 sq ft planted area' },
      { label: 'Certification', value: 'BCA Green Mark Platinum' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80', title: 'Sky Garden Level 24', blurb: 'A suspended forest of native Tembusu trees eight storeys above the street.' },
      { image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80', title: 'Diagrid Detail', blurb: 'Exposed steel nodes become sculptural elements visible from the interior.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?auto=format&fit=crop&w=1200&q=80', caption: 'Tower from Marina Bay', type: 'image' },
      { url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80', caption: 'Sky garden at level 24', type: 'image' },
    ],
    tags: ['tower', 'biophilic', 'commercial', 'tropical'],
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
        { name: 'Rotterdam Centraal', mode: 'drive', minutes: 8 },
        { name: 'Schiphol Airport', mode: 'drive', minutes: 55 },
      ],
    },
    description: {
      tagline: 'Infrastructure as ecology',
      summary: 'A 3.2-hectare linear park built atop a decommissioned rail viaduct on Rotterdam\'s south bank, transforming industrial infrastructure into a biodiverse public landscape.',
      full: 'The park retains the original concrete viaduct as its structural spine, adding a series of steel-and-timber platforms that widen the usable surface to 28 metres. Planted zones alternate with hardscape plazas in a rhythm calibrated to the viaduct\'s existing column grid.',
    },
    details: {
      yearCompleted: 2022,
      siteAreaSqFt: 79500,
      builtUpAreaSqFt: 12000,
      client: 'Municipality of Rotterdam',
      principalArchitect: 'Lena van der Berg',
    },
    specifications: [
      { label: 'Structure', value: 'Existing reinforced concrete viaduct + steel extensions' },
      { label: 'Surface', value: 'Reclaimed hardwood decking, permeable aggregate' },
      { label: 'Planting', value: '42 native species, 1,200 linear metres of bioswale' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', title: 'The Canopy Walk', blurb: 'A 120-metre elevated timber boardwalk threading through a grove of silver birch.' },
      { image: 'https://images.unsplash.com/photo-1511497584788-876761465586?auto=format&fit=crop&w=1200&q=80', title: 'Rain Garden', blurb: 'Planted bioswales double as sculptural landscape features during dry weather.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80', caption: 'Aerial view of the linear park', type: 'image' },
      { url: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1200&q=80', caption: 'Evening on the canopy walk', type: 'image' },
    ],
    tags: ['landscape', 'infrastructure', 'public', 'sustainable'],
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
        { name: 'Cais do Sodré Station', mode: 'walk', minutes: 12 },
        { name: 'Lisbon Airport', mode: 'drive', minutes: 20 },
      ],
    },
    description: {
      tagline: 'A dwelling stitched from ruin and invention',
      summary: 'A 19th-century warehouse on the Lisbon waterfront, converted into a family residence that preserves the original stone shell while inserting a new timber lattice interior.',
      full: 'The existing rubble-stone walls became the fixed parameter. The architects inserted a free-standing timber structure within the shell, assembled using mortise-and-tenon joints.',
    },
    details: {
      yearCompleted: 2023,
      siteAreaSqFt: 2800,
      builtUpAreaSqFt: 4200,
      client: 'Private',
      principalArchitect: 'Sofia Almeida',
    },
    specifications: [
      { label: 'Structure', value: 'Load-bearing stone masonry + free-standing timber frame' },
      { label: 'Timber', value: 'Portuguese maritime pine, mortise-and-tenon joinery' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80', title: 'The Air Gap', blurb: 'A 150mm void between old stone and new timber carries all services invisibly.' },
      { image: 'https://images.unsplash.com/photo-1600566753086-35f13befc792?auto=format&fit=crop&w=1200&q=80', title: 'Mortise & Tenon', blurb: 'Every joint is hand-cut by a master carpenter — no nails, no screws.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', caption: 'Double-height living space', type: 'image' },
      { url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80', caption: 'Timber frame detail', type: 'image' },
    ],
    tags: ['renovation', 'timber', 'heritage', 'craft'],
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
        { name: 'Valle de Bravo Centre', mode: 'drive', minutes: 10 },
        { name: 'Toluca Airport', mode: 'drive', minutes: 45 },
      ],
    },
    description: {
      tagline: 'Above the cloud line, below the canopy',
      summary: 'A 24-room boutique hotel on a volcanic ridge west of Mexico City, where each suite is a discrete pavilion terraced into the slope.',
      full: 'Piers lift each pavilion above the forest floor, leaving the ecosystem intact while offering panoramic mountain views.',
    },
    details: {
      yearCompleted: 2024,
      siteAreaSqFt: 120000,
      builtUpAreaSqFt: 28000,
      client: 'Grupo Habita',
      principalArchitect: 'Carlos Bedoya',
    },
    specifications: [
      { label: 'Structure', value: 'Reinforced concrete piers, CLT pavilion frames' },
      { label: 'Cladding', value: 'Dry-stack volcanic basalt, weathering steel accents' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80', title: 'Basalt Cladding', blurb: 'Dry-stacked volcanic stone — no mortar, gravity only.' },
      { image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80', title: 'Forest Canopy Walkway', blurb: 'Elevated timber paths thread between mature pines.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80', caption: 'Pavilion suite at dawn', type: 'image' },
    ],
    tags: ['hotel', 'landscape', 'volcanic', 'sustainable'],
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
        { name: 'Sloane Square Station', mode: 'walk', minutes: 10 },
      ],
    },
    description: {
      tagline: 'A 200-year-old shell, a timeless interior',
      summary: 'A complete interior transformation of a Grade II-listed Georgian townhouse in Chelsea, threading rooms together with bespoke fumed oak joinery.',
      full: 'A 42-metre-long joinery element rises through five floors, providing display, storage, acoustic damping, and lighting control.',
    },
    details: {
      yearCompleted: 2023,
      siteAreaSqFt: 1800,
      builtUpAreaSqFt: 5400,
      client: 'Private',
      principalArchitect: 'Hannah Blackwood',
    },
    specifications: [
      { label: 'Joinery', value: 'Fumed English oak, raw tussah silk panels' },
      { label: 'Acoustic', value: 'Silk-over-damping panels, 8dB NRC improvement' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80', title: 'The Silk Panel', blurb: 'Raw tussah silk stretched over acoustic foam — quiet and soft.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80', caption: 'Drawing room joinery', type: 'image' },
    ],
    tags: ['interior', 'heritage', 'joinery', 'residential'],
    createdAt: '2023-09-05T10:00:00Z',
    updatedAt: '2024-03-22T10:00:00Z',
  },
  {
    id: '7',
    slug: 'terra-nova-cultural-centre',
    title: 'Terra Nova Cultural Centre',
    subtitle: 'A civic room for a coastal city',
    status: 'published',
    category: 'commercial',
    location: {
      address: 'Avenida Atlântica 1200',
      city: 'Porto',
      country: 'Portugal',
      coordinates: { lat: 41.1496, lng: -8.6109 },
      nearbyPlaces: [
        { name: 'Foz do Douro Beach', mode: 'walk', minutes: 5 },
        { name: 'Porto Airport', mode: 'drive', minutes: 20 },
      ],
    },
    description: {
      tagline: 'Where the city meets the Atlantic',
      summary: 'A 6,000 sq m cultural centre on Porto\'s waterfront, housing an auditorium, gallery spaces, and a public rooftop terrace.',
      full: 'Rammed-earth walls taper from 900mm at the base to 300mm at the roofline, giving the structure a monolithic quality.',
    },
    details: {
      yearCompleted: 2022,
      siteAreaSqFt: 32000,
      builtUpAreaSqFt: 64000,
      client: 'Câmara Municipal do Porto',
      principalArchitect: 'Ricardo Bak Gordon',
    },
    specifications: [
      { label: 'Structure', value: 'Rammed earth bearing walls, steel roof trusses' },
      { label: 'Walls', value: 'Stabilised rammed earth, 900mm–300mm taper' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80', title: 'Rammed Earth Wall', blurb: 'Twelve distinct earth layers visible in cross-section.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80', caption: 'Gallery lighting', type: 'image' },
    ],
    tags: ['cultural', 'rammed-earth', 'public', 'civic'],
    createdAt: '2022-11-20T10:00:00Z',
    updatedAt: '2023-08-15T10:00:00Z',
  },
  {
    id: '8',
    slug: 'shore-house',
    title: 'Shore House',
    subtitle: 'Timber, stone, and the Tasman Sea',
    status: 'published',
    category: 'residential',
    location: {
      address: '42 Great Ocean Road',
      city: 'Apollo Bay',
      country: 'Australia',
      coordinates: { lat: -38.7573, lng: 143.6719 },
      nearbyPlaces: [
        { name: 'Apollo Bay Beach', mode: 'walk', minutes: 3 },
        { name: 'Melbourne CBD', mode: 'drive', minutes: 150 },
      ],
    },
    description: {
      tagline: 'A house that weathers like the coast',
      summary: 'A coastal dwelling on Victoria\'s Great Ocean Road, clad in silvertop ash that greys to match limestone cliffs.',
      full: 'Divided into two volumes: a masonry block of local Otway sandstone and a lightweight silvertop ash timber frame.',
    },
    details: {
      yearCompleted: 2024,
      siteAreaSqFt: 8500,
      builtUpAreaSqFt: 3800,
      client: 'Private',
      principalArchitect: 'James Thornton',
    },
    specifications: [
      { label: 'Structure', value: 'Sandstone masonry + silvertop ash timber frame' },
      { label: 'Cladding', value: 'Untreated silvertop ash, natural silver patina' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80', title: 'View Corridor', blurb: 'Sightline from the front door straight through to the ocean.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80', caption: 'Ocean view deck', type: 'image' },
    ],
    tags: ['coastal', 'timber', 'stone', 'resilient'],
    createdAt: '2024-02-10T10:00:00Z',
    updatedAt: '2024-08-01T10:00:00Z',
  },
  {
    id: '9',
    slug: 'makers-quarter',
    title: 'Makers Quarter',
    subtitle: 'Workshop, studio, marketplace — one building',
    status: 'published',
    category: 'commercial',
    location: {
      address: 'Köpenicker Straße 40-41',
      city: 'Berlin',
      country: 'Germany',
      coordinates: { lat: 52.5096, lng: 13.4280 },
      nearbyPlaces: [
        { name: 'Schlesisches Tor U-Bahn', mode: 'walk', minutes: 7 },
      ],
    },
    description: {
      tagline: 'Production returns to the city centre',
      summary: 'Adaptive reuse of a 1920s industrial complex in Kreuzberg, creating maker workshops and a public market hall.',
      full: 'Strips the 1920s structures back to their concrete frames, creating 36 artist studios under an ETFE atrium canopy.',
    },
    details: {
      yearCompleted: 2023,
      siteAreaSqFt: 42000,
      builtUpAreaSqFt: 86000,
      client: 'Bezirksamt Friedrichshain-Kreuzberg',
      principalArchitect: 'Katrin Müller',
    },
    specifications: [
      { label: 'Structure', value: 'Existing 1920s concrete mushroom columns, new steel mezzanines' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80', title: 'Mushroom Capitals', blurb: 'Original 1920s concrete columns exposed.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80', caption: 'Atrium studio', type: 'image' },
    ],
    tags: ['adaptive-reuse', 'industrial', 'creative', 'market'],
    createdAt: '2023-05-15T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
  },
  {
    id: '10',
    slug: 'courtyard-of-winds',
    title: 'Courtyard of Winds',
    subtitle: 'Climate as the primary building material',
    status: 'published',
    category: 'interior',
    location: {
      address: 'Derb Sidi Ahmed Soussi',
      city: 'Marrakech',
      country: 'Morocco',
      coordinates: { lat: 31.6295, lng: -7.9811 },
      nearbyPlaces: [
        { name: 'Jemaa el-Fnaa', mode: 'walk', minutes: 10 },
      ],
    },
    description: {
      tagline: 'A riad that breathes through its centre',
      summary: 'Renovation of an 18th-century riad in Marrakech with a modern wind-tower ventilation system achieving zero AC cooling.',
      full: 'Badgir wind tower captures prevailing breezes and channels them through subterranean cooling ducts.',
    },
    details: {
      yearCompleted: 2024,
      siteAreaSqFt: 3200,
      builtUpAreaSqFt: 6800,
      client: 'Private',
      principalArchitect: 'Yasmine El-Khatib',
    },
    specifications: [
      { label: 'Ventilation', value: 'Badgir wind tower, evaporative cooling' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80', title: 'Zellige Restoration', blurb: 'Restored 18th-century tilework.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1590059132718-568321614711?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1590059132718-568321614711?auto=format&fit=crop&w=1200&q=80', caption: 'Courtyard view', type: 'image' },
    ],
    tags: ['renovation', 'passive-cooling', 'craft', 'heritage'],
    createdAt: '2024-04-01T10:00:00Z',
    updatedAt: '2024-08-10T10:00:00Z',
  },
  {
    id: '11',
    slug: 'harbor-bridge-residences',
    title: 'Harbor Bridge Residences',
    subtitle: 'Living above the waterline',
    status: 'under_construction',
    category: 'residential',
    location: {
      address: 'Pier 26, Søndre Frihavn',
      city: 'Copenhagen',
      country: 'Denmark',
      coordinates: { lat: 55.6931, lng: 12.6012 },
      nearbyPlaces: [
        { name: 'Nordhavn Metro', mode: 'walk', minutes: 8 },
        { name: 'The Little Mermaid', mode: 'walk', minutes: 15 },
      ],
    },
    description: {
      tagline: 'A bridge you live inside',
      summary: 'A 120-unit residential development in Copenhagen\'s Nordhavn district, conceived as a habitable bridge spanning between two piers.',
      full: 'Spans 140 metres on V-shaped concrete supports with CLT residential modules above.',
    },
    details: {
      yearCompleted: null,
      siteAreaSqFt: 65000,
      builtUpAreaSqFt: 145000,
      client: 'By & Havn',
      principalArchitect: 'Erik Lindqvist',
    },
    specifications: [
      { label: 'Structure', value: 'Post-tensioned concrete span, CLT residential modules' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80', title: 'V-Supports', blurb: 'Concrete legs splay outward to resist currents.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85',
    constructionMilestones: [
      { label: 'Foundation Piling', weightPercent: 15, complete: true },
      { label: 'Concrete Superstructure', weightPercent: 25, complete: true },
      { label: 'CLT Module Installation', weightPercent: 20, complete: true },
      { label: 'Facade Enclosure', weightPercent: 15, complete: false },
      { label: 'MEP & Fit-out', weightPercent: 15, complete: false },
      { label: 'Landscape & Public Realm', weightPercent: 10, complete: false },
    ],
    media: [
      { url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80', caption: 'Render: view from harbour', type: 'image' },
    ],
    tags: ['bridge', 'housing', 'waterfront', 'CLT'],
    createdAt: '2024-06-01T10:00:00Z',
    updatedAt: '2024-08-12T10:00:00Z',
  },
  {
    id: '12',
    slug: 'stone-garden-library',
    title: 'Stone Garden Library',
    subtitle: 'Knowledge grows from the ground',
    status: 'published',
    category: 'commercial',
    location: {
      address: '15 Tivoli Gardens',
      city: 'Cape Town',
      country: 'South Africa',
      coordinates: { lat: -33.9258, lng: 18.4232 },
      nearbyPlaces: [
        { name: 'Company\'s Garden', mode: 'walk', minutes: 5 },
      ],
    },
    description: {
      tagline: 'A library that reads its own landscape',
      summary: 'A community library in Cape Town\'s CBD, built from Table Mountain sandstone around a sunken reading garden.',
      full: 'Terraced reading spaces descend 3 metres around a central fynbos garden.',
    },
    details: {
      yearCompleted: 2023,
      siteAreaSqFt: 16000,
      builtUpAreaSqFt: 24000,
      client: 'City of Cape Town',
      principalArchitect: 'Thabo Mkhize',
    },
    specifications: [
      { label: 'Stone', value: 'Locally quarried sandstone, 400mm coursed ashlar' },
    ],
    highlights: [
      { image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80', title: 'Tree Columns', blurb: 'Concrete tree-form columns support the roof.' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1600&q=85',
    media: [
      { url: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80', caption: 'Library courtyard', type: 'image' },
    ],
    tags: ['library', 'civic', 'sandstone', 'fynbos'],
    createdAt: '2023-12-01T10:00:00Z',
    updatedAt: '2024-05-15T10:00:00Z',
  },
];

// --- API Functions ---

export function getAllProjects(): Project[] {
  return projects.filter(p => p.status !== 'draft');
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function getFeaturedProjects(count = 5): Project[] {
  return projects
    .filter(p => p.status === 'published')
    .slice(0, count);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter(p => p.category === category && p.status !== 'draft');
}

export function getRelatedProjects(currentSlug: string, count = 3): Project[] {
  const current = projects.find(p => p.slug === currentSlug);
  if (!current) return [];
  return projects
    .filter(p => p.slug !== currentSlug && p.category === current.category && p.status !== 'draft')
    .slice(0, count);
}

export function searchProjects(query: string): Project[] {
  const q = query.toLowerCase();
  return projects.filter(p =>
    p.status !== 'draft' && (
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.location.city.toLowerCase().includes(q) ||
      p.location.country.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    )
  );
}

export function getPaginatedProjects(
  page: number,
  perPage: number,
  category?: ProjectCategory,
  sortBy: 'newest' | 'oldest' | 'az' = 'newest'
): ProjectsResponse {
  let filtered = projects.filter(p => p.status !== 'draft');
  
  if (category) {
    filtered = filtered.filter(p => p.category === category);
  }

  switch (sortBy) {
    case 'newest':
      filtered.sort((a, b) => (b.details.yearCompleted || 9999) - (a.details.yearCompleted || 9999));
      break;
    case 'oldest':
      filtered.sort((a, b) => (a.details.yearCompleted || 9999) - (b.details.yearCompleted || 9999));
      break;
    case 'az':
      filtered.sort((a, b) => a.title.localeCompare(b.title));
      break;
  }

  const totalItems = filtered.length;
  const totalPages = Math.ceil(totalItems / perPage);
  const start = (page - 1) * perPage;
  const paginatedProjects = filtered.slice(start, start + perPage);

  return {
    projects: paginatedProjects,
    pagination: {
      currentPage: page,
      totalPages,
      totalItems,
      itemsPerPage: perPage,
    },
  };
}
