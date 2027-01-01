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
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="text-base font-medium text-ink-secondary sm:text-lg"
          >
            {PROFILE.greeting}
          </motion.p>

          <motion.h2
            initial={reduced ? undefined : { opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="mt-1.5 text-2xl font-semibold tracking-tight text-white/95 sm:text-3xl"
          >
            {PROFILE.name}
          </motion.h2>

          {/* Animated burnt-orange gradient headline with smooth role rotation */}
          <div className="mt-3 min-h-[1.25em] overflow-hidden sm:mt-4">
            <AnimatePresence mode="wait">
              <motion.h1
                key={currentRole}
                initial={reduced ? undefined : { y: '92%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={reduced ? undefined : { y: '-92%', opacity: 0 }}
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                className="text-accent-gradient pb-1 text-[clamp(2.35rem,5.4vw,4.35rem)] font-extrabold leading-[1.08] tracking-[-0.03em]"
              >
                {currentRole}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Circular outlined social buttons */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            {SOCIAL_LINKS.map((link) => (
              <Magnetic key={link.id} strength={0.32}>
                <a
                  href={link.url}
                  target={link.kind === 'email' ? undefined : '_blank'}
                  rel={link.kind === 'email' ? undefined : 'noreferrer'}
                  aria-label={`${link.label} (${link.handle})`}
                  title={`${link.label} — ${link.handle}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] text-ink-secondary transition-all duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent hover:shadow-glow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <SocialIconGlyph kind={link.kind} className="h-4 w-4" />
                </a>
              </Magnetic>
            ))}
          </motion.div>

          {/* Primary CTAs */}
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
                className="btn-primary min-w-[140px]"
              >
                Hire Me
              </button>
            </Magnetic>
            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-secondary min-w-[160px]"
              >
                <Download className="h-4 w-4" />
                Download CV
              </button>
            </Magnetic>
          </motion.div>

          {/* Translucent 3-column stats bar (matches reference image) */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.75, delay: 0.34, ease: EASE_OUT_EXPO }}
            className="mt-10 grid w-full max-w-[490px] grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/[0.07] bg-[#1a1a1c]/80 py-5 backdrop-blur-sm"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="px-4 sm:px-6">
                <p className="text-xl font-extrabold tracking-tight text-accent sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-ink-secondary sm:text-[13px]">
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
