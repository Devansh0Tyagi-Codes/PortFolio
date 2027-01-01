import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { HoverLink } from '@/components/ui/HoverLink';
import { Magnetic } from '@/components/ui/Magnetic';
import { NAV_ITEMS, PROFILE } from '@/data/profile';
import { useScrollSpy } from '@/hooks/usePortfolioHooks';
import { cn, EASE_OUT_EXPO, scrollToSection } from '@/utils/cn';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const activeId = useScrollSpy(SECTION_IDS, 200);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-white/[0.07] bg-canvas/92 backdrop-blur-xl py-3.5'
          : 'bg-transparent py-5',
      )}
    >
      <div className="container-page flex items-center justify-between gap-4">
        {/* Brand mark — subtle editorial wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="inline-flex items-center gap-2 font-serif text-[1.12rem] font-normal italic tracking-tight text-white transition-opacity hover:opacity-85"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {PROFILE.brand}
        </a>

        {/* Centered Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex lg:gap-9">
          {NAV_ITEMS.map((item) => (
            <HoverLink
              key={item.id}
              label={item.label}
              active={activeId === item.id}
              onClick={() => handleNav(item.id)}
            />
          ))}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Magnetic className="hidden md:block" strength={0.22}>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-[13px] font-semibold tracking-[0.01em] text-white transition-all duration-300 hover:bg-accent-bright hover:shadow-glow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              Say hello
              <span className="h-1 w-1 rounded-full bg-white/85" aria-hidden="true" />
            </button>
          </Magnetic>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-accent md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-b border-white/10 bg-[#141416]/95 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile" className="container-page flex flex-col gap-1 py-5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={cn(
                      'flex items-center justify-between rounded-lg px-4 py-3 text-left text-base font-medium transition-colors',
                      isActive
                        ? 'bg-accent/10 text-accent'
                        : 'text-ink-secondary hover:bg-white/[0.04] hover:text-white',
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="btn-primary mt-3 w-full"
              >
                Say hello
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
