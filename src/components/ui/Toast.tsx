import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { EASE_OUT_EXPO } from '@/utils/cn';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          className="fixed left-1/2 top-20 z-[115] flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border border-accent/40 bg-[#1a1a1d]/95 px-5 py-2.5 text-xs font-medium text-white shadow-glow-sm backdrop-blur-md sm:text-sm"
        >
          <CheckCircle2 className="h-4 w-4 text-accent" />
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
