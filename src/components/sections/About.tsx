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

      gsap.fromTo(
        spans,
        { opacity: 0.34, y: 10 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.05,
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
    <section id="about" className="relative border-t border-white/[0.06] py-20 sm:py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="section-eyebrow">About</span>
          <h2
            ref={headlineRef}
            className="mt-3 font-display text-[2.6rem] font-extrabold uppercase leading-[0.96] tracking-[0.005em] text-white sm:text-[3.3rem] lg:text-[3.85rem]"
          >
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className="reveal-word mr-[0.22em] inline-block">
                {word}
              </span>
            ))}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {PROFILE.aboutParagraphs[0]}
          </p>
        </div>

        {/* Vertical glowing Journey Timeline */}
        <CareerTimeline />
      </div>
    </section>
  );
}
