export type ProjectCategory =
  | 'Semua'
  | 'AI & Machine Learning'
  | 'Aplikasi Web'
  | 'Sistem Informasi & IoT';

export type ArticleType = 'news' | 'education';

export type EducationLevel = 'Dasar' | 'Menengah' | 'Lanjutan';

export interface ProjectMetric {
  label: string;
  value: string;
  unit?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  summary: string;
  challenge: string;
  solution: string;
  architectureNotes: string[];
  techStack: string[];
  metrics: ProjectMetric[];
  coverImage?: string;
  coverVariant: 'satellite' | 'datacenter' | 'telemetry' | 'neural-mesh' | 'iot-grid' | 'web-platform';
  featured: boolean;
  liveUrl?: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  codeBlock?: {
    language: string;
    filename: string;
    code: string;
  };
  keyTakeaway?: string;
}

export interface Article {
  id: string;
  slug: string;
  type: ArticleType;
  title: string;
  excerpt: string;
  category: string;
  level?: EducationLevel;
  author: {
    name: string;
    role: string;
  };
  publishedAt: string;
  readTimeMinutes: number;
  coverImage?: string;
  coverVariant: 'quantum' | 'satellite' | 'datacenter' | 'rust-axum' | 'threejs-webgl' | 'llm-rag';
  sections: ArticleSection[];
}

export interface CategoryInfo {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  organization: string;
  topic: 'Konsultasi Proyek AI' | 'Pengembangan Web & Sistem' | 'Kolaborasi Riset' | 'Media & Redaksi';
  message: string;
}

export interface ContactResponse {
  id: string;
  status: 'accepted';
  receivedAt: string;
  message: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  organization?: string;
  message?: string;
}
