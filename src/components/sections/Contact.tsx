import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { Magnetic } from '@/components/ui/Magnetic';
import { PROFILE, SOCIAL_LINKS } from '@/data/profile';

interface ContactProps {
  onNotify: (message: string) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact({ onNotify }: ContactProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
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

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`,
    );
    const body = encodeURIComponent(
      `Hi Devansh,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`,
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    onNotify('Opening your email client with the message pre-filled.');
    setForm(INITIAL_FORM);
    setErrors({});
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
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Left: Direct info & hairline-underlined socials */}
          <div>
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-heading mt-3">
              Let&apos;s build something <span className="text-accent-gradient">clean</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              Have a project idea, internship opportunity, hackathon team-up, or just want to
              talk code? Reach out anytime.
            </p>

            <div className="mt-8 space-y-5">
              {/* Email row with click-to-copy */}
              <div className="border-b border-white/[0.08] pb-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  Email
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-3">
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
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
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
              <div className="border-b border-white/[0.08] pb-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  Location
                </p>
                <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-white sm:text-base">
                  <MapPin className="h-4 w-4 text-accent" />
                  {PROFILE.location}
                </p>
              </div>

              {/* Social links with full-width hairlines */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  Social
                </p>
                <div className="mt-2 divide-y divide-white/[0.08]">
                  {directSocials.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between py-3 text-sm font-medium text-ink transition-colors hover:text-accent sm:text-base"
                    >
                      <span>
                        {link.label}{' '}
                        <span className="ml-1.5 font-mono text-xs text-ink-muted group-hover:text-ink-secondary">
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

          {/* Right: Minimal dark contact form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-white/[0.08] bg-surface p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
              <h3 className="text-lg font-bold text-white">Send a Message</h3>
              <span className="font-mono text-[11px] text-ink-muted">Replies fast</span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-ink-secondary"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-white/10 bg-canvas px-4 py-3 text-sm text-white placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-ink-secondary"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-white/10 bg-canvas px-4 py-3 text-sm text-white placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium text-ink-secondary"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Internship / Collaboration / Project inquiry"
                className="w-full rounded-lg border border-white/10 bg-canvas px-4 py-3 text-sm text-white placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-ink-secondary"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me a little about what you're building or how we can work together..."
                className="w-full resize-none rounded-lg border border-white/10 bg-canvas px-4 py-3 text-sm text-white placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            <Magnetic className="mt-6 w-full" strength={0.14}>
              <button type="submit" className="btn-primary w-full">
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </Magnetic>
          </form>
        </div>
      </div>
    </section>
  );
}
