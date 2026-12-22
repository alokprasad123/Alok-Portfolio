import { useMemo, useState } from 'react';
import { ExternalLink, Search, SearchX, X } from 'lucide-react';
import {
  PORTFOLIO_DATA,
  PROJECT_CATEGORIES,
  PROJECT_TECH_FILTERS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ModalShell } from './ModalShell';
import { SafeImage } from './SafeImage';

export function Projects() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [activeTech, setActiveTech] = useState<string>('All Tech');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const hasActiveFilters =
    searchQuery.trim() !== '' || activeCategory !== 'All' || activeTech !== 'All Tech';

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PORTFOLIO_DATA.projects.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
      const allStack = [...project.tech, ...project.tags];
      const matchesTech =
        activeTech === 'All Tech' ||
        allStack.some((item) => item.toLowerCase() === activeTech.toLowerCase());
      const searchable = [
        project.title,
        project.status,
        project.category,
        project.summary,
        ...allStack,
      ]
        .join(' ')
        .toLowerCase();
      const matchesSearch = q === '' || searchable.includes(q);
      return matchesCategory && matchesTech && matchesSearch;
    });
  }, [searchQuery, activeCategory, activeTech]);

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setActiveTech('All Tech');
  };

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-xs font-medium text-tertiary">
              03. Featured Projects
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] font-bold text-on-surface text-balance">
              Selected Engineering Work
            </h2>
          </div>
          <p className="font-mono text-xs text-on-surface-variant">
            Click any project card or View Details to inspect architecture
          </p>
        </div>

        {/* Search, Category & Stack Filters */}
        <div className="p-6 rounded-xl bg-surface-low border border-outline-variant flex flex-col gap-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <label className="relative flex items-center flex-1">
              <Search
                className="w-4 h-4 absolute left-3 text-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by title, stack, or keyword..."
                aria-label="Search projects"
                className="w-full pl-10 pr-4 py-2.5 rounded-md bg-surface-lowest text-on-surface placeholder:text-outline border border-outline-variant text-[15px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by category">
                {PROJECT_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-primary text-on-primary dark:bg-primary-container dark:text-on-primary-container'
                          : 'bg-surface-lowest border border-outline-variant text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-surface-high border border-outline-variant text-xs font-semibold text-error hover:bg-surface-highest transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear Filters</span>
                </button>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-outline-variant">
            <span className="font-mono text-xs text-on-surface-variant mr-1">Stack:</span>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by technology">
              {PROJECT_TECH_FILTERS.map((tech) => {
                const isActive = activeTech === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveTech(tech)}
                    className={`px-3 py-1.5 rounded-md font-mono text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-high border border-outline-variant text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={(event) => {
                  const target = event.target as HTMLElement;
                  if (target.closest('a') || target.closest('button[disabled]')) return;
                  setSelectedProject(project);
                }}
                className="cursor-pointer flex flex-col justify-between gap-5 p-6 rounded-lg bg-surface-container border border-outline-variant transition-all duration-150 hover:-translate-y-1 hover:border-primary h-full"
              >
                <div className="flex flex-col gap-4">
                  <div className="rounded-md overflow-hidden aspect-video bg-surface-high">
                    <SafeImage
                      src={project.image}
                      alt={`${project.title} interface preview`}
                      fallbackLabel={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <header className="flex flex-col gap-1">
                    <span className="font-mono text-xs font-medium text-tertiary">
                      {project.category} · {project.status}
                    </span>
                    <h3 className="font-headline text-xl font-semibold text-on-surface">
                      {project.title}
                    </h3>
                  </header>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">
                    {project.summary}
                  </p>
                  <p className="font-mono text-xs text-on-surface-variant">
                    {project.tech.join(' · ')}
                  </p>
                </div>

                <footer className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary dark:bg-primary-container dark:text-on-primary-container text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Details
                  </button>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-surface-high border border-outline-variant text-xs font-semibold text-secondary hover:border-secondary transition-colors whitespace-nowrap shrink-0"
                    >
                      GitHub
                    </a>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-surface-high border border-outline-variant text-xs font-semibold text-on-surface hover:border-primary transition-colors whitespace-nowrap shrink-0"
                      >
                        Live Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        title="Live deployment URL not yet configured"
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-surface-low border border-outline-variant text-xs font-semibold text-on-surface-variant opacity-60 cursor-not-allowed whitespace-nowrap shrink-0"
                      >
                        Demo Pending
                      </button>
                    )}
                  </div>
                </footer>
              </article>
            ))}
          </div>
        ) : (
          <div className="p-10 rounded-xl bg-surface-low border border-outline-variant flex flex-col items-center justify-center text-center gap-4">
            <SearchX className="w-8 h-8 text-on-surface-variant" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-xl font-semibold text-on-surface">
                No matching projects
              </h3>
              <p className="text-[15px] text-on-surface-variant">
                Try adjusting your search query or clearing the active technology filters.
              </p>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-md bg-primary text-on-primary dark:bg-primary-container dark:text-on-primary-container text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <ModalShell
        open={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        labelledBy="project-modal-title"
        maxWidthClass="max-w-2xl"
      >
        {selectedProject ? (
          <>
            <header className="flex items-start justify-between gap-4 p-6 border-b border-outline-variant">
              <div className="flex flex-col gap-1 min-w-0">
                <span className="font-mono text-xs font-medium text-tertiary">
                  {selectedProject.category} · {selectedProject.status}
                </span>
                <h2
                  id="project-modal-title"
                  className="font-headline text-2xl font-bold text-on-surface"
                >
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md text-on-surface-variant hover:bg-surface-high transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>

            <div className="p-6 flex flex-col gap-5 overflow-y-auto">
              <div className="rounded-lg overflow-hidden aspect-video bg-surface-high">
                <SafeImage
                  src={selectedProject.image}
                  alt={`${selectedProject.title} preview`}
                  fallbackLabel={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-[15px] leading-relaxed text-on-surface">
                {selectedProject.summary}
              </p>
              <div className="flex flex-col gap-2">
                <h3 className="text-xs font-semibold text-on-surface">
                  Key Engineering Highlights
                </h3>
                <ul className="list-disc pl-5 flex flex-col gap-1.5 text-[15px] leading-relaxed text-on-surface-variant">
                  {selectedProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-2 border-t border-outline-variant">
                <span className="font-mono text-xs text-secondary">
                  {selectedProject.tech.join(' · ')}
                </span>
              </div>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-3 p-6 border-t border-outline-variant">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary dark:bg-primary-container dark:text-on-primary-container text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  <span>View on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-surface-high border border-outline-variant text-on-surface text-sm font-semibold whitespace-nowrap shrink-0"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-surface-low border border-outline-variant text-on-surface-variant text-xs font-semibold opacity-60 cursor-not-allowed whitespace-nowrap shrink-0"
                  >
                    Demo Pending
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-md bg-surface-high text-on-surface text-sm font-semibold hover:bg-surface-highest transition-colors cursor-pointer"
              >
                Close
              </button>
            </footer>
          </>
        ) : null}
      </ModalShell>
    </section>
  );
}
