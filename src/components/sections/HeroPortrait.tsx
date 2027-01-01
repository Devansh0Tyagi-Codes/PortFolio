import { motion } from 'framer-motion';
import { PROFILE } from '@/data/profile';
import { usePrefersReducedMotion } from '@/hooks/usePortfolioHooks';
import { EASE_OUT_EXPO } from '@/utils/cn';

/**
 * Editorial monochrome studio portrait frame matching the minimalist circular
 * hero silhouette with a delicate orbital orange accent ring.
 */
export function HeroPortrait() {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT_EXPO }}
      className="relative mx-auto flex w-full max-w-[360px] items-center justify-center sm:max-w-[420px] lg:max-w-[470px]"
    >
      {/* Subtle warm radial ambient aura behind circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.12)_0%,rgba(249,115,22,0.03)_45%,transparent_72%)] blur-2xl"
      />

      {/* Delicate rotating orbital arc (minimal Rohit-inspired motion accent) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 460 460"
        className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] animate-orbit-slow opacity-70"
      >
        <circle
          cx="230"
          cy="230"
          r="220"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
          strokeDasharray="4 10"
        />
        <circle
          cx="230"
          cy="230"
          r="220"
          fill="none"
          stroke="url(#heroOrbitGrad)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray="110 1280"
        />
        <circle cx="230" cy="10" r="4" fill="#F97316" />
        <defs>
          <linearGradient id="heroOrbitGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.05" />
          </linearGradient>
        </defs>
      </svg>

      {/* Matte circular studio backdrop + portrait */}
      <div
        data-cursor="expand"
        className="portrait-frame group relative aspect-square w-full overflow-hidden rounded-full border border-white/[0.08] bg-[#1a1a1c] shadow-[0_32px_90px_-30px_rgba(0,0,0,0.85)]"
      >
        <img
          src={PROFILE.portraitSrc}
          alt={`${PROFILE.name} — studio portrait`}
          className="portrait-monochrome h-full w-full object-cover object-top"
          loading="eager"
          decoding="async"
        />

        {/* Smooth edge & bottom vignette to merge studio photo seamlessly into circle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_46%,transparent_42%,rgba(18,18,18,0.62)_80%,rgba(18,18,18,0.95)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#121212]/95 via-[#121212]/35 to-transparent"
        />

        {/* Subtle warm orange rim light on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-accent/0 transition-all duration-500 group-hover:ring-accent/40"
        />
      </div>

      {/* Minimal floating glass availability badge */}
      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55, ease: EASE_OUT_EXPO }}
        className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.12] bg-[#161618]/85 px-4 py-1.5 font-sans text-xs font-medium text-ink shadow-glass backdrop-blur-md sm:bottom-5 sm:left-2 sm:translate-x-0"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
        Available for internships
      </motion.div>
    </motion.div>
  );
}
