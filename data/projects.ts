import { DataProject } from '@/types/project';

export const dataProjects: DataProject[] = [
  {
    id: '1',
    title: 'CES 2026 Coverage',
    description: 'Comprehensive coverage and analysis of French tech presence at CES 2026, featuring startups, innovations, and key trends from the world\'s largest tech event.',
    category: 'research',
    tags: ['CES', 'innovation', 'startups', 'events'],
    imageUrl: 'https://image.thum.io/get/width/800/crop/400/https://ces.frenchtechjournal.com/',
    projectUrl: 'https://ces.frenchtechjournal.com/',
    lastUpdated: '2026-01-18',
    status: 'active'
  },
  {
    id: '2',
    title: 'French Tech Funding 2025',
    description: 'Real-time tracking and analysis of funding rounds in the French tech ecosystem throughout 2025, including deal sizes, investors, and sector trends.',
    category: 'analytics',
    tags: ['funding', 'investment', 'VC', 'startups'],
    imageUrl: 'https://image.thum.io/get/width/800/crop/400/https://funding2025.frenchtechjournal.com/',
    projectUrl: 'https://funding2025.frenchtechjournal.com/',
    lastUpdated: '2026-01-18',
    status: 'active'
  },
  {
    id: '3',
    title: 'French Tech & AI Leaders at Davos 2026',
    description: 'Interactive visualization of France\'s largest tech delegation to the World Economic Forum, mapping 23 companies and government leaders across AI, quantum computing, space technology, cleantech, and more.',
    category: 'visualization',
    tags: ['Davos', 'AI', 'WEF', 'visualization', 'leadership'],
    imageUrl: 'https://image.thum.io/get/width/800/crop/400/https://france-ai-davos.frenchtechjournal.com/',
    projectUrl: 'https://france-ai-davos.frenchtechjournal.com/',
    lastUpdated: '2026-01-24',
    status: 'active'
  }
];
