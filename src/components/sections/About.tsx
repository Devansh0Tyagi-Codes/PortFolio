import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CareerTimeline } from '@/components/sections/CareerTimeline';
import { PROFILE } from '@/data/profile';
import { usePrefersReducedMotion } from '@/hooks/usePortfolioHooks';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const reduced = usePrefersReducedMotion();
  const words = PROFILE.aboutHeadline.split(' ');

  useEffect(() => {
    if (reduced || !headlineRef.current) return;

    const ctx = gsap.context(() => {
      const spans = headlineRef.current?.querySelectorAll('.reveal-word');
      if (!spans?.length) return;

      // Keep starting opacity clearly readable (never invisible/stuck) while illuminating on scroll
      gsap.fromTo(
        spans,
        { opacity: 0.32, y: 10 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.04,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 86%',
            end: 'bottom 58%',
            scrub: 0.45,
          },
        },
      );
    }, headlineRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="about" className="relative border-t border-white/[0.06] py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-14">
          {/* Left: Scroll-illuminated editorial serif statement + bio */}
          <div>
            <span className="section-eyebrow">Story</span>
            <h2
              ref={headlineRef}
              className="mt-4 font-display text-[2.25rem] font-normal leading-[1.12] tracking-[-0.015em] text-white sm:text-[2.75rem] lg:text-[3.15rem]"
            >
              {words.map((word, index) => (
                <span key={`${word}-${index}`} className="reveal-word mr-[0.22em] inline-block">
                  {word}
                </span>
              ))}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-[1.72] text-ink-secondary sm:text-[15.5px]">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-muted">
                Lately I have been focused on
              </p>
              <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PROFILE.currentlyFocusedOn.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Open editorial hairline ledger (no chunky dark card box) */}
          <aside className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-6 shadow-glass backdrop-blur-md sm:p-8">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <span className="font-serif text-base italic text-accent">Field notes</span>
              <span className="font-mono text-[10.5px] text-ink-muted">01 / bio</span>
            </div>

            <dl className="divide-y divide-white/[0.07] text-sm">
              <div className="py-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Who
                </dt>
                <dd className="mt-1 font-serif text-lg text-white">{PROFILE.name}</dd>
              </div>
              <div className="py-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Studying
                </dt>
                <dd className="mt-1 font-medium text-ink">{PROFILE.degree}</dd>
                <dd className="text-xs text-ink-secondary">{PROFILE.college}</dd>
              </div>
              <div className="py-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Timeline
                </dt>
                <dd className="mt-1 font-medium text-ink">{PROFILE.batch}</dd>
              </div>
              <div className="py-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Based in
                </dt>
                <dd className="mt-1 font-medium text-ink">{PROFILE.location}</dd>
              </div>
              <div className="py-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Right now
                </dt>
                <dd className="mt-1 font-serif text-[15px] italic text-accent">
                  {PROFILE.availability}
                </dd>
              </div>
            </dl>

            <a
              href="https://github.com/Devansh0Tyagi-Codes"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-4 py-2.5 text-[13px] font-medium text-white transition-all hover:border-accent/55 hover:text-accent"
            >
              Browse GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </aside>
        </div>

        {/* Vertical glowing Journey Timeline */}
        <CareerTimeline />
      </div>
    </section>
  );
}
