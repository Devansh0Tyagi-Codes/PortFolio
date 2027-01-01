import { cn } from '@/utils/cn';

interface HoverLinkProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  href?: string;
  className?: string;
}

/**
 * Signature rolling double-text hover link inspired by editorial motion portfolios.
 */
export function HoverLink({ label, active, onClick, href, className }: HoverLinkProps) {
  const inner = (
    <span className="relative inline-flex h-[1.25em] overflow-hidden leading-[1.25em]">
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-full inline-block text-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
      >
        {label}
      </span>
    </span>
  );

  const classes = cn(
    'group relative inline-flex items-center text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:text-accent',
    active ? 'text-accent' : 'text-ink-secondary hover:text-white',
    className,
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {inner}
        {active && (
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
          />
        )}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {inner}
      {active && (
        <span
          aria-hidden="true"
          className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
        />
      )}
    </button>
  );
}
