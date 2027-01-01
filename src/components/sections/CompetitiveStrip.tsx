import { ArrowUpRight } from 'lucide-react';
import { SiCodechef, SiLeetcode } from 'react-icons/si';
import { COMPETITIVE_PROFILES } from '@/data/projects';

export function CompetitiveStrip() {
  return (
    <div className="mt-16 rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-6 shadow-glass backdrop-blur-md sm:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="section-eyebrow">Practice logs</span>
          <h3 className="mt-2 font-display text-[2.1rem] font-extrabold uppercase leading-[0.98] tracking-[0.005em] text-white sm:text-[2.45rem]">
            WHERE I PRACTICE <span className="text-accent-gradient">C++.</span>
          </h3>
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
          DSA &amp; timed contests
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {COMPETITIVE_PROFILES.map((cp) => (
          <a
            key={cp.platform}
            href={cp.url}
            target="_blank"
            rel="noreferrer"
            data-cursor="expand"
            className="group flex items-start justify-between gap-4 rounded-[18px] border border-white/[0.07] bg-white/[0.02] p-5 transition-all duration-300 hover:border-accent/40 hover:bg-white/[0.04]"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-accent transition-transform duration-300 group-hover:scale-105">
                {cp.kind === 'leetcode' ? (
                  <SiLeetcode className="h-4.5 w-4.5" />
                ) : (
                  <SiCodechef className="h-4.5 w-4.5" />
                )}
              </span>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display text-2xl font-extrabold uppercase tracking-[0.01em] text-white">
                    {cp.platform}
                  </p>
                  <span className="font-mono text-[11px] text-accent">@{cp.handle}</span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-ink-muted">{cp.focus}</p>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">{cp.note}</p>
              </div>
            </div>

            <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </a>
        ))}
      </div>
    </div>
  );
}
