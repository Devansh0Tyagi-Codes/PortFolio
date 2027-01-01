import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectCard } from '@/components/portfolio/ProjectCard';
import { ProjectModal } from '@/components/portfolio/ProjectModal';
import { CompetitiveStrip } from '@/components/sections/CompetitiveStrip';
import { PROJECT_CATEGORIES, PROJECTS } from '@/data/projects';
import type { ProjectCategory, ProjectItem } from '@/types/portfolio';
import { cn, EASE_OUT_EXPO } from '@/utils/cn';

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="portfolio"
      className="relative border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <span className="section-eyebrow">Archive</span>
            <h2 className="section-heading mt-3">
              Things I&apos;ve <span className="italic text-accent-gradient">shipped.</span>
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Eight builds living on GitHub, Vercel, and GitHub Pages. Filter by lane or open any
              card for the short story behind it.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-1 rounded-full border border-white/[0.08] bg-white/[0.02] p-1 backdrop-blur-sm lg:shrink-0 lg:flex-nowrap"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const selected = activeFilter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(category)}
                  className={cn(
                    'relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-[13px]',
                    selected ? 'text-white' : 'text-ink-secondary hover:text-white',
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="portfolio-filter-pill"
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 rounded-full bg-accent shadow-glow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Competitive Programming Profiles Strip */}
        <CompetitiveStrip />
      </div>

      {/* Case-study detail modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
