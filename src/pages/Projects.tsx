import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { useProjects } from '../hooks/usePortfolioData';
import { ProjectCard } from '../components/cards/ProjectCard';
import { Project } from '../types';

const FILTER_TABS = [
  'All',
  'Websites',
  'E-Commerce',
  'Business Software',
  'AI Applications',
  'Automation Systems',
  'Mobile Applications',
];

function matchesWorkFilter(project: Project, filter: string): boolean {
  if (filter === 'All') return true;
  const hay = `${project.category} ${project.subtitle || ''} ${project.shortDescription} ${project.description} ${(project.technologies || []).join(' ')}`.toLowerCase();

  switch (filter) {
    case 'E-Commerce':
      return hay.includes('e-commerce') || hay.includes('ecommerce') || hay.includes('store') || hay.includes('fashion') || hay.includes('shopping');
    case 'Websites':
      return hay.includes('website') || hay.includes('rental') || hay.includes('design') || hay.includes('accesories') || hay.includes('accessories') || hay.includes('portfolio');
    case 'Business Software':
      return hay.includes('erp') || hay.includes('crm') || hay.includes('billing') || hay.includes('software') || hay.includes('inventory') || hay.includes('dashboard') || hay.includes('pos');
    case 'AI Applications':
      return hay.includes('ai') || hay.includes('chatbot') || hay.includes('gemini') || hay.includes('openai') || hay.includes('ocr');
    case 'Automation Systems':
      return hay.includes('automation') || hay.includes('n8n') || hay.includes('whatsapp') || hay.includes('workflow') || hay.includes('webhook');
    case 'Mobile Applications':
      return hay.includes('mobile') || hay.includes('android') || hay.includes('ios') || hay.includes('pwa') || hay.includes('react native');
    default:
      return true;
  }
}

export const Projects: React.FC = () => {
  const { projects, loading } = useProjects();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (!matchesWorkFilter(project, selectedFilter)) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        (project.shortDescription || '').toLowerCase().includes(q) ||
        (project.technologies || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, selectedFilter, searchQuery]);

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#040711]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium tracking-wider uppercase text-sky-400 mb-3">
            Our Work
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] text-balance font-['Outfit']">
            Live Websites, Platforms & Digital Builds
          </h1>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Explore real-world websites and e-commerce platforms engineered and deployed by VP
            Creations. New software, AI, and automation case studies added via the admin portal
            appear here in real time.
          </p>
        </div>

        {/* Filter Bar + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-800/80">
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedFilter(tab)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer border whitespace-nowrap shrink-0 ${
                  selectedFilter === tab
                    ? 'bg-sky-400 text-slate-950 border-sky-400'
                    : 'bg-[#080d1a] text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#080d1a] border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
            />
          </div>
        </div>

        {loading && projects.length === 0 ? (
          <div className="py-20 text-center text-sm text-slate-400">
            Loading projects...
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-20 px-6 text-center rounded-2xl bg-[#080d1a] border border-slate-800/80 space-y-3">
            <p className="text-base font-medium text-white">
              No published projects in "{selectedFilter}" yet.
            </p>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Switch back to All Projects to browse our live builds, or reach out to discuss a
              custom solution in this category.
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedFilter('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium cursor-pointer"
              >
                Show All Projects
              </button>
              <Link
                to={`/contact?service=${encodeURIComponent(selectedFilter)}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-semibold"
              >
                Discuss a Project
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
