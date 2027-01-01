import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ExternalLink, Github, X } from 'lucide-react';
import { ProjectVisual } from '@/components/portfolio/ProjectVisual';
import type { ProjectItem } from '@/types/portfolio';
import { EASE_OUT_EXPO } from '@/utils/cn';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="dark-scroll relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-white/12 bg-[#141416]/95 shadow-2xl backdrop-blur-xl"
          >
            {/* Dedicated modal top bar so close button never overlaps preview content */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#161618]/95 px-5 py-3.5 backdrop-blur-md">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-accent">{project.index}</span>
                <span className="text-ink-muted">/</span>
                <span className="uppercase tracking-[0.14em] text-ink-secondary">
                  {project.category}
                </span>
                {project.badge && (
                  <span className="ml-1 rounded border border-accent/35 bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent">
                    {project.badge}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Visual banner */}
            <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-white/10">
              <ProjectVisual visual={project.visual} />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="text-ink-muted">{project.year}</span>
                <span className="text-ink-muted">•</span>
                <span className="text-ink-secondary">{project.role}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-[2.4rem] font-extrabold uppercase leading-[0.98] tracking-[0.005em] text-white sm:text-[2.85rem]"
              >
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-accent">{project.tagline}</p>

              <p className="mt-4 text-sm leading-[1.72] text-ink-secondary sm:text-[15px]">
                {project.description}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-muted">
                  What went into it
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Visit Live Demo
                  </a>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <Github className="h-4 w-4" />
                  View Source Code
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
