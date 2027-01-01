import { forwardRef, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { ProjectVisual } from '@/components/portfolio/ProjectVisual';
import { useHasFinePointer, usePrefersReducedMotion } from '@/hooks/usePortfolioHooks';
import type { ProjectItem } from '@/types/portfolio';
import { EASE_OUT_EXPO } from '@/utils/cn';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCard = forwardRef<HTMLElement, ProjectCardProps>(
  function ProjectCard({ project, onSelect }, forwardedRef) {
    const localRef = useRef<HTMLElement | null>(null);
    const hasFine = useHasFinePointer();
    const reduced = usePrefersReducedMotion();
    const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

    const setRefs = (node: HTMLElement | null) => {
      localRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    const handleMove = (e: React.MouseEvent<HTMLElement>) => {
      if (!hasFine || reduced || !localRef.current) return;
      const rect = localRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setSpot({ x, y, active: true });
    };

    const handleLeave = () => {
      setSpot((prev) => ({ ...prev, active: false }));
    };

    const visibleStack = project.stack.slice(0, 4);
    const remaining = project.stack.length - visibleStack.length;

    return (
      <motion.article
        ref={setRefs}
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        whileHover={reduced ? undefined : { y: -5 }}
        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        data-cursor="expand"
        className="group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-surface transition-colors duration-300 hover:border-accent/40"
      >
        {/* Subtle cursor-following orange spotlight wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: spot.active
              ? `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(249, 115, 22, 0.12), transparent 60%)`
              : undefined,
          }}
        />

        {/* Slim dedicated chrome header so index & badge never collide with preview */}
        <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#141416] px-3.5 py-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-semibold text-accent">
              {project.index}
            </span>
            <span className="h-3 w-px bg-white/10" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {project.category}
            </span>
          </div>
          {project.badge ? (
            <span className="rounded border border-accent/30 bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-accent">
              {project.badge}
            </span>
          ) : (
            <span className="font-mono text-[10px] text-ink-muted">{project.year}</span>
          )}
        </div>

        {/* Clean unobstructed preview thumbnail */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`View case study for ${project.title}`}
          className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        >
          <ProjectVisual visual={project.visual} />
        </button>

        {/* Card body */}
        <div className="relative z-20 flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-bold tracking-tight text-white">
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="text-left transition-colors hover:text-accent focus-visible:outline-none"
              >
                {project.title}
              </button>
            </h3>
            <span className="font-mono text-xs text-ink-muted">{project.year}</span>
          </div>

          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
            {project.tagline}
          </p>

          {/* Stack pills */}
          <div className="mt-4 flex flex-wrap gap-1.5 pb-4">
            {visibleStack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
              >
                {tech}
              </span>
            ))}
            {remaining > 0 && (
              <span className="rounded border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                +{remaining}
              </span>
            )}
          </div>

          {/* Footer links */}
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
            <div className="flex items-center gap-3">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                Code
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent-bright"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-white transition-colors hover:text-accent"
            >
              Details
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </motion.article>
    );
  },
);
