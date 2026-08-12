export type ProjectCategory = 'residential' | 'commercial' | 'landscape' | 'interior';
export type ProjectStatus = 'published' | 'draft' | 'under_construction';

export interface NearbyPlace {
  name: string;
  mode: 'walk' | 'drive';
  minutes: number;
}

export interface ProjectLocation {
  address: string;
  city: string;
  country: string;
  coordinates: { lat: number; lng: number };
  nearbyPlaces: NearbyPlace[];
}

export interface ProjectDescription {
  tagline: string;
  summary: string;
  full: string;
}

export interface ProjectDetails {
  yearCompleted: number | null;
  siteAreaSqFt: number;
  builtUpAreaSqFt: number;
  client: string;
  principalArchitect: string;
}

export interface ProjectSpecification {
  label: string;
  value: string;
}

export interface ProjectHighlight {
  image: string;
  title: string;
  blurb: string;
}

export interface ProjectMedia {
  url: string;
  caption?: string;
  type: 'image' | 'video' | 'drawing';
}

export interface ConstructionMilestone {
  label: string;
  weightPercent: number;
  complete: boolean;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  category: ProjectCategory;
  location: ProjectLocation;
  description: ProjectDescription;
  details: ProjectDetails;
  specifications: ProjectSpecification[];
  highlights: ProjectHighlight[];
  coverImage: string;
  coverVideo?: string;
  media: ProjectMedia[];
  constructionMilestones?: ConstructionMilestone[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export interface ProjectsResponse {
  projects: Project[];
  pagination: PaginationInfo;
}
