export interface DataProject {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  imageUrl?: string;
  projectUrl?: string;
  dataUrl?: string;
  lastUpdated: string;
  status: 'active' | 'archived' | 'in-progress';
}

export type ProjectCategory = 'all' | 'analytics' | 'visualization' | 'research' | 'tools';
