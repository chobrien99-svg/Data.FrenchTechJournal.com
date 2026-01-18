'use client';

import { useState, useMemo } from 'react';
import { dataProjects } from '@/data/projects';
import { ProjectCategory } from '@/types/project';
import ProjectCard from '@/components/ProjectCard';
import FilterBar from '@/components/FilterBar';
import Header from '@/components/Header';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return dataProjects.filter(project => {
      const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
      const matchesSearch = searchQuery === '' ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen relative">
      <div className="bg-effects"></div>

      <Header />

      <main className="container mx-auto px-4 py-8 max-w-7xl relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-violet)] bg-clip-text text-transparent">
            Data Projects
          </h1>
          <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>
            Explore our comprehensive collection of data-driven insights into the French tech ecosystem
          </p>
        </div>

        <FilterBar
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <div className="mb-6 text-sm" style={{ color: 'var(--text-muted)' }}>
          Showing <strong style={{ color: 'var(--text-primary)' }}>{filteredProjects.length}</strong> {filteredProjects.length === 1 ? 'project' : 'projects'}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 pb-12">
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center" style={{ background: 'var(--bg-card)' }}>
              <svg className="w-8 h-8" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-xl mb-4" style={{ color: 'var(--text-secondary)' }}>
              No projects found matching your criteria
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-6 py-2 rounded-lg transition-all"
              style={{
                background: 'rgba(59,130,246,0.15)',
                border: '1px solid rgba(59,130,246,0.3)',
                color: '#93c5fd'
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>

      <footer className="relative z-10 py-8 mt-16" style={{ borderTop: '1px solid var(--border-subtle)', background: 'rgba(0,0,0,0.2)' }}>
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © 2026 French Tech Journal. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
