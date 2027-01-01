import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SiCplusplus,
  SiExpress,
  SiFramer,
  SiGit,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from 'react-icons/si';
import { TECH_CATEGORIES, TECH_STACK } from '@/data/projects';
import type { TechCategory, TechItem } from '@/types/portfolio';
import { cn, EASE_OUT_EXPO } from '@/utils/cn';

function TechGlyph({ iconKey }: { iconKey: TechItem['iconKey'] }) {
  const cls = 'h-5 w-5';
  switch (iconKey) {
    case 'cpp':
      return <SiCplusplus className={cls} />;
    case 'ts':
      return <SiTypescript className={cls} />;
    case 'js':
      return <SiJavascript className={cls} />;
    case 'python':
      return <SiPython className={cls} />;
    case 'sql':
      return <SiPostgresql className={cls} />;
    case 'react':
      return <SiReact className={cls} />;
    case 'tailwind':
      return <SiTailwindcss className={cls} />;
    case 'vite':
      return <SiVite className={cls} />;
    case 'framer':
      return <SiFramer className={cls} />;
    case 'html':
      return <SiHtml5 className={cls} />;
    case 'node':
      return <SiNodedotjs className={cls} />;
    case 'express':
      return <SiExpress className={cls} />;
    case 'mongo':
      return <SiMongodb className={cls} />;
    case 'supabase':
      return <SiSupabase className={cls} />;
    case 'git':
      return <SiGit className={cls} />;
    case 'postman':
      return <SiPostman className={cls} />;
    case 'vercel':
      return <SiVercel className={cls} />;
    case 'gemini':
      return <SiGooglegemini className={cls} />;
  }
}

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<TechCategory>('All');

  const items =
    activeCategory === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === activeCategory);

  return (
    <section id="stack" className="relative border-t border-white/[0.06] py-20 sm:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <span className="section-eyebrow">Workbench</span>
            <h2 className="section-heading mt-3">
              Tools I <span className="italic text-accent-gradient">reach for.</span>
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              The languages, frameworks, and databases I actually use — on every screen size.
            </p>
          </div>

          {/* Pill filter tabs on a single clean row on desktop */}
          <div
            role="tablist"
            aria-label="Filter tech stack"
            className="flex flex-wrap gap-1 rounded-full border border-white/[0.08] bg-white/[0.02] p-1 backdrop-blur-sm lg:shrink-0 lg:flex-nowrap"
          >
            {TECH_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-[13px]',
                    selected ? 'text-white' : 'text-ink-secondary hover:text-white',
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="stack-filter-pill"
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

        {/* Softer frosted glass tiles (never hidden below 1024px) */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
        >
          {items.map((tech) => (
            <motion.div
              layout
              key={tech.name}
              data-cursor="expand"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="group relative flex flex-col items-center justify-center rounded-[18px] border border-white/[0.07] bg-white/[0.02] px-3 py-5 text-center shadow-glass backdrop-blur-sm transition-colors duration-300 hover:border-accent/40 hover:bg-white/[0.04]"
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] transition-all duration-300 group-hover:scale-110 group-hover:border-accent/35"
                style={{ color: tech.accent }}
              >
                <TechGlyph iconKey={tech.iconKey} />
              </span>
              <p className="mt-3 text-[13.5px] font-medium text-white">{tech.name}</p>
              <p className="mt-0.5 font-serif text-xs italic text-ink-muted">{tech.level}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
