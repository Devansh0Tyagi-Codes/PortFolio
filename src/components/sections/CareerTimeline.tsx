import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { JOURNEY } from '@/data/experience';
import { usePrefersReducedMotion } from '@/hooks/usePortfolioHooks';

gsap.registerPlugin(ScrollTrigger);

export function CareerTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !containerRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.6,
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={containerRef} className="relative mt-16 lg:mt-20">
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="section-eyebrow">Journey</span>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Education &amp; <span className="text-accent-gradient">Milestones</span>
          </h3>
        </div>
        <p className="text-sm text-ink-muted">2025 — Present</p>
      </div>

      <div className="relative pl-7 sm:pl-10">
        {/* Static track line */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[9px] top-2 w-[2px] rounded-full bg-white/[0.08] sm:left-[13px]"
        />
        {/* Animated ScrollTrigger burnt-orange glowing line */}
        <div
          ref={lineRef}
          aria-hidden="true"
          style={{ transformOrigin: 'top center' }}
          className="absolute bottom-2 left-[9px] top-2 w-[2px] rounded-full bg-gradient-to-b from-accent via-accent-bright to-accent-amber shadow-[0_0_12px_rgba(249,115,22,0.75)] sm:left-[13px]"
        />

        <div className="space-y-8">
          {JOURNEY.map((item) => (
            <div
              key={item.title}
              className="group relative rounded-xl border border-white/[0.07] bg-surface/70 p-5 transition-all duration-300 hover:border-accent/35 hover:bg-surface sm:p-6"
            >
              {/* Timeline node dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-7 h-3 w-3 rounded-full border-2 border-accent bg-canvas transition-all duration-300 group-hover:scale-125 group-hover:bg-accent group-hover:shadow-[0_0_14px_rgba(249,115,22,0.9)] sm:-left-[33px]"
              />

              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <h4 className="text-base font-bold text-white sm:text-lg">{item.title}</h4>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-secondary sm:text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <GraduationCap className="h-3.5 w-3.5 text-accent" />
                      {item.organization}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-ink-muted">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-xs font-medium text-accent">
                  {item.period === 'NOW' && <Sparkles className="h-3 w-3" />}
                  {item.period}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
