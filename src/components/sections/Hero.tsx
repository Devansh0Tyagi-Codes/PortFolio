import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { Magnetic } from '@/components/ui/Magnetic';
import { SocialIconGlyph } from '@/components/ui/SocialIconGlyph';
import { HeroPortrait } from '@/components/sections/HeroPortrait';
import { HERO_STATS, PROFILE, SOCIAL_LINKS } from '@/data/profile';
import { usePrefersReducedMotion } from '@/hooks/usePortfolioHooks';
import { EASE_OUT_EXPO, scrollToSection } from '@/utils/cn';

interface HeroProps {
  onOpenResume: () => void;
  ready: boolean;
}

export function Hero({ onOpenResume, ready }: HeroProps) {
  const reduced = usePrefersReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [reduced]);

  const currentRole = PROFILE.roles[roleIndex];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-x-clip pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-24"
    >
      {/* Subtle warm amber atmospheric glow behind headline (matches reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.14)_0%,rgba(249,115,22,0.04)_44%,transparent_72%)] blur-3xl"
      />

      <div className="container-page relative z-20 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Left editorial column */}
        <div className="flex flex-col items-start">
          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="font-serif text-base italic text-ink-secondary sm:text-lg"
          >
            {PROFILE.greeting}{' '}
            <span className="not-italic text-white/95">{PROFILE.name}</span>
          </motion.p>

          {/* Animated editorial serif display headline */}
          <div className="mt-3 min-h-[1.18em] overflow-hidden sm:mt-4">
            <AnimatePresence mode="wait">
              <motion.h1
                key={currentRole}
                initial={reduced ? undefined : { y: '88%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={reduced ? undefined : { y: '-88%', opacity: 0 }}
                transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
                className="font-display text-accent-gradient pb-1 text-[clamp(3.05rem,6.8vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.02em]"
              >
                {currentRole}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Grounded, human short note */}
          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="mt-5 max-w-[460px] text-[14.5px] leading-[1.68] text-ink-secondary sm:text-[15.5px]"
          >
            {PROFILE.heroNote}
          </motion.p>

          {/* Circular outlined social buttons */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="mt-6 flex flex-wrap items-center gap-2.5"
          >
            {SOCIAL_LINKS.map((link) => (
              <Magnetic key={link.id} strength={0.32}>
                <a
                  href={link.url}
                  target={link.kind === 'email' ? undefined : '_blank'}
                  rel={link.kind === 'email' ? undefined : 'noreferrer'}
                  aria-label={`${link.label} (${link.handle})`}
                  title={`${link.label} — ${link.handle}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.13] bg-white/[0.02] text-ink-secondary backdrop-blur-sm transition-all duration-300 hover:border-accent/70 hover:bg-accent/10 hover:text-accent hover:shadow-glow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <SocialIconGlyph kind={link.kind} className="h-4 w-4" />
                </a>
              </Magnetic>
            ))}
          </motion.div>

          {/* Primary editorial pill CTAs */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.26, ease: EASE_OUT_EXPO }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="btn-primary min-w-[144px]"
              >
                Say hello
                <span className="h-1 w-1 rounded-full bg-white/85" aria-hidden="true" />
              </button>
            </Magnetic>
            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-secondary min-w-[148px]"
              >
                <Download className="h-3.5 w-3.5" />
                Read CV
              </button>
            </Magnetic>
          </motion.div>

          {/* Open editorial hairline stats strip (softer, less boxy) */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.75, delay: 0.34, ease: EASE_OUT_EXPO }}
            className="mt-10 grid w-full max-w-[490px] grid-cols-3 divide-x divide-white/[0.08] border-y border-white/[0.09] py-4"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="pr-4 first:pl-0 [&:not(:first-child)]:pl-5">
                <p className="font-display text-3xl font-normal leading-none tracking-tight text-accent sm:text-[2.15rem]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[11.5px] leading-snug text-ink-secondary sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right circular monochrome portrait */}
        <div className="w-full pt-4 lg:pt-0">
          <HeroPortrait />
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <button
        type="button"
        onClick={() => scrollToSection('services')}
        aria-label="Scroll to services"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-muted transition-colors hover:text-accent lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.26em]">Scroll</span>
        <span className="h-8 w-[1px] bg-gradient-to-b from-accent/80 to-transparent transition-transform duration-300 group-hover:translate-y-1" />
      </button>
    </section>
  );
}
