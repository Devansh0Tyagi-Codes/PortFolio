import { useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { useHasFinePointer, usePrefersReducedMotion } from '@/hooks/usePortfolioHooks';

/**
 * Extremely subtle cursor-reactive warm amber ambient wash across the matte charcoal canvas.
 */
export function AmbientSpotlight() {
  const hasFine = useHasFinePointer();
  const reduced = usePrefersReducedMotion();
  const enabled = hasFine && !reduced;

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const x = useSpring(rawX, { stiffness: 70, damping: 24 });
  const y = useSpring(rawY, { stiffness: 70, damping: 24 });

  const background = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, rgba(249, 115, 22, 0.065), transparent 68%)`;

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
      style={{ background }}
    />
  );
}
