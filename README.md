# French Tech Journal - Data Projects Landing Page

A modern, dynamic landing page for showcasing data projects at data.frenchtechjournal.com.

## Features

- **Dynamic Project Showcase**: Browse through all data projects with rich metadata
- **Interactive Filtering**: Filter projects by category (Analytics, Visualization, Research, Tools)
- **Search Functionality**: Search projects by title, description, or tags
- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI**: Built with Tailwind CSS and includes dark mode support
- **Type-Safe**: Written in TypeScript for better developer experience

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI**: React 19

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── FilterBar.tsx     # Category and search filters
│   ├── Header.tsx        # Site header
│   └── ProjectCard.tsx   # Project display card
├── data/                  # Data files
│   └── projects.ts       # Data projects collection
├── types/                 # TypeScript type definitions
│   └── project.ts        # Project types
└── public/               # Static assets

```

## Adding New Projects

To add a new data project, edit the `data/projects.ts` file and add a new entry to the `dataProjects` array:

```typescript
{
  id: 'unique-id',
  title: 'Project Title',
  description: 'Project description...',
  category: 'analytics', // analytics, visualization, research, or tools
  tags: ['tag1', 'tag2'],
  imageUrl: '/projects/image.jpg', // optional
  projectUrl: '/projects/slug', // optional
  dataUrl: '/data/file.json', // optional
  lastUpdated: '2026-01-18',
  status: 'active' // active, in-progress, or archived
}
```

## License

© 2026 French Tech Journal. All rights reserved.
