import { ArrowUp } from 'lucide-react';
import { HoverLink } from '@/components/ui/HoverLink';
import { Magnetic } from '@/components/ui/Magnetic';
import { NAV_ITEMS, PROFILE } from '@/data/profile';
import { scrollToSection } from '@/utils/cn';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#0f0f10] py-10">
      <div className="container-page flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="inline-flex items-center gap-2 font-serif text-lg italic text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {PROFILE.brand}
          </a>
          <p className="mt-1 text-xs text-ink-muted">
            Put together by{' '}
            <span className="font-serif italic text-accent">{PROFILE.name}</span> · {year}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
          {NAV_ITEMS.map((item) => (
            <HoverLink
              key={item.id}
              label={item.label}
              onClick={() => scrollToSection(item.id)}
              className="text-xs sm:text-sm"
            />
          ))}
        </nav>

        <Magnetic strength={0.3}>
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            aria-label="Back to top"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-surface text-ink-secondary transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white hover:shadow-glow-sm"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </Magnetic>
      </div>
    </footer>
  );
}
