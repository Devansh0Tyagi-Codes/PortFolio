import type { ProjectVisualKey } from '@/types/portfolio';
import {
  Calendar,
  CheckCircle2,
  Film,
  HeartPulse,
  MessageSquare,
  Play,
  Search,
  ShieldCheck,
  Star,
  Terminal,
  Ticket,
  TrendingUp,
} from 'lucide-react';

interface ProjectVisualProps {
  visual: ProjectVisualKey;
}

/**
 * Handcrafted dark-studio mini UI previews for every project card.
 * Crisp at any DPI, zero broken external links, zero AI gibberish text.
 */
export function ProjectVisual({ visual }: ProjectVisualProps) {
  switch (visual) {
    case 'cinevault-2':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0b0e16] via-[#10131d] to-[#1a1311] p-4">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold tracking-wide text-white">
              <Film className="h-3 w-3 text-accent" />
              CINEVAULT 2.0
            </span>
            <span className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[9px] text-ink-secondary">
              <Search className="h-2.5 w-2.5" /> Ctrl+K
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { rating: '8.9', grad: 'from-blue-600/40 via-slate-800 to-[#0e0f14]' },
              { rating: '9.1', grad: 'from-accent/45 via-amber-900/40 to-[#0e0f14]' },
              { rating: '8.6', grad: 'from-cyan-600/35 via-slate-800 to-[#0e0f14]' },
            ].map((poster, i) => (
              <div
                key={i}
                className={`relative flex aspect-[2/2.55] flex-col justify-between rounded-md border border-white/10 bg-gradient-to-br ${poster.grad} p-2 transition-transform duration-500 group-hover:-translate-y-0.5`}
              >
                <span className="inline-flex w-fit items-center gap-0.5 rounded bg-black/55 px-1 py-0.5 font-mono text-[8px] text-amber-400">
                  <Star className="h-2 w-2 fill-amber-400" />
                  {poster.rating}
                </span>
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                  <Play className="h-2.5 w-2.5 fill-white text-white" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-[9px] font-mono text-ink-muted">
            <span>TMDB v3 • Supabase RLS</span>
            <span className="text-accent">121 Tests ✓</span>
          </div>
        </div>
      );

    case 'evently':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141316] via-[#1a1512] to-[#111318] p-4">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <Calendar className="h-3 w-3 text-accent" />
              EVENTLY
            </span>
            <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[9px] text-accent">
              3 Live
            </span>
          </div>

          <div className="my-auto space-y-2 pt-2">
            {[
              { title: 'Tech Summit 2026', tag: 'Workshop', date: 'OCT 18' },
              { title: 'Design Sprint Lab', tag: 'UX', date: 'NOV 02' },
            ].map((ev) => (
              <div
                key={ev.title}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 transition-transform duration-500 group-hover:translate-x-0.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent/15 text-accent">
                    <Ticket className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold text-white">{ev.title}</p>
                    <p className="text-[9px] text-ink-muted">{ev.tag}</p>
                  </div>
                </div>
                <span className="font-mono text-[9px] text-accent">{ev.date}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-ink-muted">
            <span>Filter • Book • Favorites</span>
            <span className="text-white/70">React + Vite</span>
          </div>
        </div>
      );

    case 'expense-tracker':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#101417] via-[#13171b] to-[#1a1410] p-4">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <TrendingUp className="h-3 w-3 text-accent" />
              BUDGET LEDGER
            </span>
            <span className="font-mono text-[9px] text-emerald-400">67 Cleaned</span>
          </div>

          <div className="mt-3 flex h-24 items-end gap-2 rounded-lg border border-white/[0.07] bg-black/25 px-3 pb-2.5 pt-4">
            {[42, 68, 54, 86, 61, 74, 48].map((h, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <span
                  style={{ height: `${h}%` }}
                  className={`w-full rounded-t-sm transition-all duration-500 ${
                    i === 3
                      ? 'bg-gradient-to-t from-accent-deep to-accent-amber shadow-[0_0_12px_rgba(249,115,22,0.5)]'
                      : 'bg-white/20 group-hover:bg-white/30'
                  }`}
                />
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-[9px] font-mono text-ink-muted">
            <span>Python • SQL • Power BI</span>
            <span className="text-accent">Jul–Dec 2026</span>
          </div>
        </div>
      );

    case 'medi-mitra':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#101816] via-[#121619] to-[#1a1411] p-4">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <HeartPulse className="h-3 w-3 text-emerald-400" />
              MEDI MITRA
            </span>
            <span className="rounded bg-blue-500/15 px-1.5 py-0.5 font-mono text-[9px] text-blue-300">
              Gemini AI
            </span>
          </div>

          <div className="my-auto rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center gap-2 text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              <span className="text-[11px] font-semibold text-white">Verified Composition</span>
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-1.5 w-4/5 rounded-full bg-white/15" />
              <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
            </div>
            <div className="mt-3 flex gap-1.5 font-mono text-[9px]">
              <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-emerald-300">
                EN
              </span>
              <span className="rounded border border-accent/30 bg-accent/10 px-1.5 py-0.5 text-accent">
                HI
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-ink-muted">
            <span>Bilingual Safety Guide</span>
            <span className="text-white/70">React 19</span>
          </div>
        </div>
      );

    case 'ecommerce-api':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#101013] p-4 font-mono">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-sans font-semibold text-white">
              <Terminal className="h-3 w-3 text-accent" />
              REST API
            </span>
            <span className="text-[9px] text-emerald-400">● 200 OK</span>
          </div>

          <div className="my-auto space-y-1.5 text-[10px]">
            {[
              { method: 'GET', path: '/api/products', tone: 'text-emerald-400' },
              { method: 'POST', path: '/api/products', tone: 'text-amber-400' },
              { method: 'PUT', path: '/api/cart/:id', tone: 'text-blue-400' },
              { method: 'DEL', path: '/api/cart/:id', tone: 'text-rose-400' },
            ].map((ep) => (
              <div
                key={`${ep.method}-${ep.path}`}
                className="flex items-center justify-between rounded border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 transition-colors group-hover:border-accent/25"
              >
                <span className={`font-semibold ${ep.tone}`}>{ep.method}</span>
                <span className="text-ink-secondary">{ep.path}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[9px] text-ink-muted">
            <span>Express 5 • Mongoose</span>
            <span className="text-accent">MongoDB</span>
          </div>
        </div>
      );

    case 'task-manager':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141416] via-[#121316] to-[#1a1510] p-4">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <CheckCircle2 className="h-3 w-3 text-accent" />
              TASK SERVER
            </span>
            <span className="font-mono text-[9px] text-ink-muted">http + fs</span>
          </div>

          <div className="my-auto space-y-2">
            {[
              { label: 'Core Node HTTP Router', done: true },
              { label: 'Express 5 CRUD Layer', done: true },
              { label: 'Automated Test Runner', done: true },
            ].map((task) => (
              <div
                key={task.label}
                className="flex items-center gap-2.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-2"
              >
                <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_#f97316]" />
                <span className="text-[11px] font-medium text-ink">{task.label}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between font-mono text-[9px] text-ink-muted">
            <span>GET • POST • PUT • DELETE</span>
            <span className="text-accent">Verified</span>
          </div>
        </div>
      );

    case 'cinevault-1':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141214] via-[#171412] to-[#101218] p-4">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <Film className="h-3 w-3 text-amber-400" />
              CINEVAULT v1
            </span>
            <span className="font-mono text-[9px] text-ink-muted">Vanilla JS</span>
          </div>

          <div className="my-auto grid grid-cols-2 gap-2.5">
            {['Movies', 'Web Shows'].map((cat, idx) => (
              <div
                key={cat}
                className="rounded-lg border border-white/10 bg-white/[0.04] p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-white">{cat}</span>
                  <Star
                    className={`h-3 w-3 ${idx === 0 ? 'fill-amber-400 text-amber-400' : 'fill-accent text-accent'}`}
                  />
                </div>
                <div className="mt-3 space-y-1.5">
                  <div className="h-1.5 w-full rounded bg-white/15" />
                  <div className="h-1.5 w-2/3 rounded bg-white/10" />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between font-mono text-[9px] text-ink-muted">
            <span>IMDb • RT • Watchlist</span>
            <span className="text-accent">localStorage</span>
          </div>
        </div>
      );

    case 'abtalk':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#151214] via-[#181316] to-[#121214] p-4">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <MessageSquare className="h-3 w-3 text-accent" />
              ABTALK
            </span>
            <span className="rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[9px] text-accent">
              Redesign
            </span>
          </div>

          <div className="my-auto space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-gradient-to-br from-accent to-amber-500" />
              <div className="h-2 w-24 rounded bg-white/20" />
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="h-1.5 w-full rounded bg-white/10" />
              <div className="h-1.5 w-4/5 rounded bg-white/10" />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[9px] text-ink-muted">
            <span>Campus UI Sprint</span>
            <span className="text-white/70">React Router</span>
          </div>
        </div>
      );
  }
}
