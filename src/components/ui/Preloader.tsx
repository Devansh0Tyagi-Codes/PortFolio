import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePortfolioHooks';
import { EASE_OUT_EXPO } from '@/utils/cn';

interface PreloaderProps {
  onComplete: () => void;
}

const MARQUEE_TEXT =
  'devansh—tyagi  ·  full-stack builder  ·  c++ & dsa  ·  quiet craft  ·  ';

export function Preloader({ onComplete }: PreloaderProps) {
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduced) {
      setDone(true);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;
    let finishTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out progress ramp
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishTimer = window.setTimeout(() => {
          setDone(true);
          onComplete();
        }, 280);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
    };
  }, [reduced, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-[120] flex flex-col justify-between overflow-hidden bg-[#0e0e0f] px-6 py-8 sm:px-10"
        >
          {/* Top bar with brand & minimal animated equalizer */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-serif text-lg italic text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              devansh—tyagi
            </span>
            <div className="flex h-5 items-end gap-1" aria-hidden="true">
              <span className="w-[3px] origin-bottom animate-eq-1 rounded-full bg-accent h-4" />
              <span className="w-[3px] origin-bottom animate-eq-2 rounded-full bg-accent-bright h-5" />
              <span className="w-[3px] origin-bottom animate-eq-3 rounded-full bg-accent h-3.5" />
            </div>
          </div>

          {/* Center background marquee */}
          <div className="pointer-events-none select-none overflow-hidden py-6">
            <div className="flex w-max animate-marquee whitespace-nowrap">
              <span className="font-display text-[clamp(3.2rem,8vw,6.8rem)] italic leading-none tracking-tight text-white/[0.06]">
                {MARQUEE_TEXT}
              </span>
              <span className="font-display text-[clamp(3.2rem,8vw,6.8rem)] italic leading-none tracking-tight text-white/[0.06]">
                {MARQUEE_TEXT}
              </span>
            </div>
          </div>

          {/* Bottom progress pill */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <p className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted sm:block">
              Ghaziabad · 2027
            </p>
            <div className="ml-auto flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] px-5 py-2.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_#f97316]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white">
                {progress >= 100 ? 'Ready' : `${String(progress).padStart(2, '0')}%`}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
