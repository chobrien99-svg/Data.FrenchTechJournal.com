import { DataProject } from '@/types/project';

export const dataProjects: DataProject[] = [
  {
    id: '1',
    title: 'French Tech Startup Ecosystem Analysis',
    description: 'Comprehensive analysis of the French tech startup ecosystem, including funding trends, sector distribution, and growth patterns over the past 5 years.',
    category: 'analytics',
    tags: ['startups', 'funding', 'ecosystem', 'trends'],
    imageUrl: '/projects/ecosystem.jpg',
    projectUrl: '/projects/ecosystem-analysis',
    dataUrl: '/data/ecosystem-data.json',
    lastUpdated: '2026-01-15',
    status: 'active'
  },
  {
    id: '2',
    title: 'AI Adoption in French Companies',
    description: 'Interactive dashboard tracking AI adoption rates across different sectors in France, with insights into implementation challenges and success metrics.',
    category: 'visualization',
    tags: ['AI', 'adoption', 'dashboard', 'sectors'],
    imageUrl: '/projects/ai-adoption.jpg',
    projectUrl: '/projects/ai-adoption',
    dataUrl: '/data/ai-adoption.json',
    lastUpdated: '2026-01-10',
    status: 'active'
  },
  {
    id: '3',
    title: 'European Tech Salary Benchmarks',
    description: 'Data-driven insights into tech salaries across Europe, with a focus on French markets. Includes role-based comparisons and regional variations.',
    category: 'research',
    tags: ['salaries', 'benchmarks', 'tech-jobs', 'europe'],
    imageUrl: '/projects/salaries.jpg',
    projectUrl: '/projects/salary-benchmarks',
    dataUrl: '/data/salary-data.json',
    lastUpdated: '2026-01-12',
    status: 'active'
  },
  {
    id: '4',
    title: 'Venture Capital Flow Tracker',
    description: 'Real-time tracking of venture capital investments in French tech companies, including deal sizes, investors, and sector focus.',
    category: 'tools',
    tags: ['VC', 'investments', 'funding', 'tracking'],
    imageUrl: '/projects/vc-tracker.jpg',
    projectUrl: '/projects/vc-tracker',
    dataUrl: '/data/vc-flow.json',
    lastUpdated: '2026-01-18',
    status: 'active'
  },
  {
    id: '5',
    title: 'Tech Event Impact Study',
    description: 'Analysis of major tech events in France and their impact on networking, deal flow, and community building.',
    category: 'research',
    tags: ['events', 'networking', 'community', 'impact'],
    imageUrl: '/projects/events.jpg',
    projectUrl: '/projects/event-impact',
    dataUrl: '/data/events-data.json',
    lastUpdated: '2026-01-08',
    status: 'in-progress'
  },
  {
    id: '6',
    title: 'Open Source Contributions Map',
    description: 'Visualization of open source contributions from French developers, showing project distributions and community engagement.',
    category: 'visualization',
    tags: ['open-source', 'github', 'contributions', 'developers'],
    imageUrl: '/projects/opensource.jpg',
    projectUrl: '/projects/opensource-map',
    dataUrl: '/data/opensource.json',
    lastUpdated: '2025-12-20',
    status: 'active'
  }
];
