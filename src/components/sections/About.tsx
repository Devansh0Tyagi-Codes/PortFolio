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
          {/* Left: Scroll-illuminated statement + bio */}
          <div>
            <span className="section-eyebrow">About Me</span>
            <h2
              ref={headlineRef}
              className="mt-4 text-2xl font-bold leading-[1.28] tracking-tight text-white sm:text-3xl lg:text-[2.15rem]"
            >
              {words.map((word, index) => (
                <span key={`${word}-${index}`} className="reveal-word mr-[0.28em] inline-block">
                  {word}
                </span>
              ))}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                Currently Focused On
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PROFILE.currentlyFocusedOn.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Clean profile specs card */}
          <aside className="rounded-xl border border-white/[0.08] bg-surface p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Snapshot
              </span>
              <span className="font-mono text-[11px] text-ink-muted">profile.yaml</span>
            </div>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Name
                </dt>
                <dd className="font-semibold text-white">{PROFILE.name}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Education
                </dt>
                <dd className="font-medium text-ink">{PROFILE.degree}</dd>
                <dd className="text-xs text-ink-secondary">{PROFILE.college}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Year &amp; Batch
                </dt>
                <dd className="font-medium text-ink">{PROFILE.batch}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Location
                </dt>
                <dd className="font-medium text-ink">{PROFILE.location}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Status
                </dt>
                <dd className="font-medium text-accent">{PROFILE.availability}</dd>
              </div>
            </dl>

            <a
              href="https://github.com/Devansh0Tyagi-Codes"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white transition-all hover:border-accent/50 hover:text-accent"
            >
              Visit GitHub Profile
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </aside>
        </div>

        {/* Vertical glowing Journey Timeline */}
        <CareerTimeline />
      </div>
    </section>
  );
}
