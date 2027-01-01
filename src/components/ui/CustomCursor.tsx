import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useHasFinePointer, usePrefersReducedMotion } from '@/hooks/usePortfolioHooks';

export function CustomCursor() {
  const hasFine = useHasFinePointer();
  const reduced = usePrefersReducedMotion();
  const enabled = hasFine && !reduced;

  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 280, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 280, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        setVisible(false);
        return;
      }
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, [data-cursor="expand"]'),
      );
      setHovering(interactive);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') setPressed(true);
    };
    const handleUp = () => setPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled || typeof document === 'undefined') return null;

  return createPortal(
    <>
      {/* Outer soft trailing halo ring */}
      <motion.div
        aria-hidden="true"
        className="custom-cursor-layer pointer-events-none fixed left-0 top-0 z-[9990] rounded-full border border-accent/60 bg-accent/[0.06] mix-blend-screen"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovering ? 46 : pressed ? 24 : 30,
          height: hovering ? 46 : pressed ? 24 : 30,
          opacity: visible ? 1 : 0,
          borderColor: hovering ? 'rgba(249, 115, 22, 0.9)' : 'rgba(249, 115, 22, 0.45)',
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Crisp glowing orange core dot */}
      <motion.div
        aria-hidden="true"
        className="custom-cursor-layer pointer-events-none fixed left-0 top-0 z-[9995] h-2 w-2 rounded-full bg-accent shadow-[0_0_16px_rgba(249,115,22,0.95)]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hovering ? 0.55 : pressed ? 1.4 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
      />
    </>,
    document.body,
  );
}
