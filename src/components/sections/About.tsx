import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
        { opacity: 0.34, y: 10 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.035,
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
        <div className="max-w-4xl">
          <span className="section-eyebrow">My journey into code</span>
          <h2
            ref={headlineRef}
            className="mt-4 font-display text-[2.4rem] font-extrabold uppercase leading-[0.98] tracking-[0.005em] text-white sm:text-[3.15rem] lg:text-[3.7rem]"
          >
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className="reveal-word mr-[0.22em] inline-block">
                {word}
              </span>
            ))}
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-6 text-sm leading-[1.72] text-ink-secondary sm:text-[15.5px] md:grid-cols-2">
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
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Vertical glowing Journey Timeline */}
        <CareerTimeline />
      </div>
    </section>
  );
}
