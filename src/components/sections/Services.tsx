import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Code2, Layers, LayoutTemplate, Server } from 'lucide-react';
import { SERVICES } from '@/data/experience';
import type { ServiceItem } from '@/types/portfolio';
import { cn, EASE_OUT_EXPO } from '@/utils/cn';

function ServiceIcon({ kind }: { kind: ServiceItem['icon'] }) {
  const cls = 'h-5 w-5';
  switch (kind) {
    case 'layers':
      return <Layers className={cls} />;
    case 'layout':
      return <LayoutTemplate className={cls} />;
    case 'server':
      return <Server className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
  }
}

export function Services() {
  const [openId, setOpenId] = useState<string>(SERVICES[0].id);

  return (
    <section id="services" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">What I Do</span>
          <h2 className="section-heading mt-3">Services &amp; Capabilities</h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Clean engineering across frontend interfaces, full-stack products, APIs, and core
            computer science fundamentals. Click any card to inspect the tools.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SERVICES.map((service, idx) => {
            const isOpen = openId === service.id;

            return (
              <motion.article
                key={service.id}
                data-open={isOpen}
                data-cursor="expand"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                className={cn(
                  'corner-card group rounded-xl border border-dashed p-6 transition-all duration-300 sm:p-7',
                  isOpen
                    ? 'border-accent/45 bg-surface-elevated'
                    : 'border-white/15 bg-surface/60 hover:border-white/30 hover:bg-surface',
                )}
              >
                {/* Signature L-shaped corner brackets */}
                <span className="corner-bracket -left-px -top-px rounded-tl-sm border-l-2 border-t-2" />
                <span className="corner-bracket -right-px -top-px rounded-tr-sm border-r-2 border-t-2" />
                <span className="corner-bracket -bottom-px -left-px rounded-bl-sm border-b-2 border-l-2" />
                <span className="corner-bracket -bottom-px -right-px rounded-br-sm border-b-2 border-r-2" />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : service.id)}
                  className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={cn(
                        'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300',
                        isOpen
                          ? 'border-accent/40 bg-accent/15 text-accent'
                          : 'border-white/10 bg-white/[0.03] text-ink-secondary group-hover:border-accent/30 group-hover:text-accent',
                      )}
                    >
                      <ServiceIcon kind={service.icon} />
                    </span>

                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-accent">{service.index}</span>
                        <span className="text-xs uppercase tracking-[0.14em] text-ink-muted">
                          {service.subtitle}
                        </span>
                      </div>
                      <h3 className="mt-1 text-lg font-bold tracking-tight text-white sm:text-xl">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <ChevronDown
                    className={cn(
                      'mt-1 h-5 w-5 shrink-0 text-ink-muted transition-transform duration-300',
                      isOpen && 'rotate-180 text-accent',
                    )}
                  />
                </button>

                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {service.summary}
                </p>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 border-t border-white/[0.08] pt-4">
                        <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                          Skillset &amp; Tools
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {service.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
