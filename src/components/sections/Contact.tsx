import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '@/data/profile';

interface ContactProps {
  onNotify: (message: string) => void;
}

export function Contact({ onNotify }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify('Email address copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify(`Copy manually: ${PROFILE.email}`);
    }
  };

  const directSocials = SOCIAL_LINKS.filter((s) => s.kind !== 'email');

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle warm radial glow matching the hero aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.1)_0%,transparent_70%)] blur-3xl"
      />

      <div className="container-page relative z-10">
        <div className="max-w-4xl">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-heading mt-3">
            LET&apos;S <span className="text-accent-gradient">CONNECT.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-[1.7] text-ink-secondary sm:text-[15.5px]">
            Internships, weekend hackathons, feedback on a repo, or just saying hi — reach out
            directly on email or any link below.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-[1.45fr_0.55fr]">
            {/* Email row with click-to-copy */}
            <div className="border-b border-white/[0.1] pb-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                Email
              </p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-w-0 items-center gap-2 truncate text-sm font-medium text-white transition-colors hover:text-accent sm:text-base"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/45 hover:text-accent"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Location row */}
            <div className="border-b border-white/[0.1] pb-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                Location
              </p>
              <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-white sm:text-base">
                <MapPin className="h-4 w-4 text-accent" />
                {PROFILE.location}
              </p>
            </div>
          </div>

          {/* Direct social links with full-width hairlines */}
          <div className="mt-10">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
              Social
            </p>
            <div className="mt-2 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {directSocials.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border-b border-white/[0.09] py-4 text-sm font-medium text-ink transition-colors hover:border-accent/45 hover:text-accent sm:text-base"
                >
                  <span>
                    <span className="font-display text-xl font-extrabold uppercase tracking-[0.02em] text-white transition-colors group-hover:text-accent">
                      {link.label}
                    </span>
                    <span className="ml-2.5 font-mono text-[11px] text-ink-muted group-hover:text-ink-secondary">
                      {link.handle}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
