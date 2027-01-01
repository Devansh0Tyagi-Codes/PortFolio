import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, FileText, Printer, X } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import { EASE_OUT_EXPO } from '@/utils/cn';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const topProjects = PROJECTS.slice(0, 4);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-[105] flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="dark-scroll relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-white/12 bg-[#141416]/95 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/35 bg-accent/15 text-accent">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <h3 id="resume-modal-title" className="font-display text-3xl font-extrabold uppercase tracking-[0.01em] text-white">
                    {PROFILE.name} — CV
                  </h3>
                  <p className="text-xs text-ink-secondary">
                    {PROFILE.degree} · {PROFILE.college}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume preview"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  Education
                </h4>
                <p className="mt-1.5 font-semibold text-white">{PROFILE.college}</p>
                <p className="text-xs text-ink-secondary">
                  {PROFILE.degree} ({PROFILE.batch})
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  Core Technical Skills
                </h4>
                <p className="mt-1.5 leading-relaxed text-ink-secondary">
                  C++, TypeScript, JavaScript, Python, SQL / PL/SQL, React, Vite, Tailwind CSS,
                  Framer Motion, Node.js, Express 5, MongoDB, Mongoose, Supabase (Auth &amp; RLS),
                  Git, GitHub, Postman, Vercel, Gemini AI SDK.
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  Selected Projects
                </h4>
                <div className="mt-2 space-y-2.5">
                  {topProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-lg border border-white/[0.07] bg-canvas/70 px-4 py-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-white">{proj.title}</span>
                        <span className="font-mono text-[11px] text-ink-muted">{proj.year}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-ink-secondary">{proj.tagline}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  Competitive Programming
                </h4>
                <p className="mt-1.5 text-xs text-ink-secondary">
                  LeetCode: <span className="font-mono text-white">devansh_codex</span> · CodeChef:{' '}
                  <span className="font-mono text-white">devansh_codex0</span>
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <Printer className="h-4 w-4" />
                Open Printable CV (Save as PDF)
              </a>
              <a
                href={PROFILE.resumePath}
                download="Devansh-Tyagi-CV.html"
                className="btn-secondary"
              >
                <ExternalLink className="h-4 w-4" />
                Download HTML Copy
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
