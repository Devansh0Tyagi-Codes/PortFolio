# Devansh Tyagi — Developer Portfolio

A simple, minimal dark-studio portfolio website built for **Devansh Tyagi** (`B.Tech CSE @ ABES Engineering College, Ghaziabad`) — combining a clean matte charcoal & burnt-orange editorial layout with smooth interactive motion effects.

## Highlights & Interactive Effects

- **Minimal Editorial Layout** — Matte charcoal canvas (`#121212`), warm burnt-orange/amber accents (`#F97316` → `#F59E0B`), monochrome studio portrait inside a soft circular frame, and balanced 3-column stats bar.
- **Kinetic Minimal Preloader** — Background marquee, animated equalizer bars, and crisp loading progress pill with smooth wipe transition.
- **Custom Glowing Cursor** — Desktop pointer dot and trailing halo ring that reacts to links, buttons, and cards (auto-disabled on touch devices & reduced-motion).
- **Rolling Double-Text Nav Links** — Smooth vertical text-roll hover animation with active scroll-spy indicator and responsive mobile slide-down menu.
- **GSAP ScrollTrigger Animations** — Scroll-illuminated About headline and animated glowing vertical timeline spine.
- **Expandable Corner-Bracket Service Cards** — Clickable accordion cards with L-shaped orange corner brackets revealing toolsets.
- **Responsive Tech Stack** — Filterable stack grid that works cleanly on mobile, tablet, and desktop (never hidden below `1024px`).
- **Filterable Project Showcase + Case-Study Modal** — 8 real GitHub projects with handcrafted dark-UI mini previews, cursor-following spotlight hover, category filters (`All`, `Full-Stack`, `Frontend`, `Backend & API`, `AI & Data`), and detailed modals.
- **Working Contact Form & Printable CV** — Copy-email button, validated contact form with toast feedback, and an interactive CV modal paired with a print-to-PDF resume (`/resume.html`).

## Featured Projects

| Project | Category | Links |
| :--- | :--- | :--- |
| **CineVault 2.0** | Full-Stack | [Live](https://cinevault-2-0.vercel.app) · [Code](https://github.com/Devansh0Tyagi-Codes/cinevault-2.0) |
| **Evently** | Frontend | [Live](https://evently-urcai.vercel.app) · [Code](https://github.com/Devansh0Tyagi-Codes/Evently) |
| **Personal Expense Tracker** | AI & Data | [Live](https://devansh0tyagi-codes.github.io/Personal_Expense_Tracker/) · [Code](https://github.com/Devansh0Tyagi-Codes/Personal_Expense_Tracker) |
| **Medi Mitra** | AI & Data | [Code](https://github.com/Devansh0Tyagi-Codes/hackathon-project) |
| **E-Commerce REST API** | Backend & API | [Code](https://github.com/Devansh0Tyagi-Codes/FSD-MT2_CSE15_2500320100441) |
| **Employee Task Manager** | Backend & API | [Code](https://github.com/Devansh0Tyagi-Codes/MT1-LABEXAM) |
| **CineVault v1** | Frontend | [Live](https://cinevault-project-three.vercel.app/) · [Code](https://github.com/Devansh0Tyagi-Codes/CineVault) |
| **ABTalk Redesign** | Frontend | [Code](https://github.com/Devansh0Tyagi-Codes/abtalk-redesign-hackathon) |

## Tech Stack

- **Framework:** React 18, TypeScript, Vite 6
- **Styling:** Tailwind CSS 3, custom editorial tokens, `Plus Jakarta Sans` & `JetBrains Mono`
- **Motion:** Framer Motion, GSAP + ScrollTrigger
- **Icons:** Lucide React, React Icons

## Running Locally

```bash
npm install
npm run dev
```

Build and type-check:

```bash
npm run lint
npm run build
npm run preview
```

## Customization

Edit personal info, links, stats, projects, and timeline in `src/data/`:

- `src/data/profile.ts` — Name, roles, bio, stats, email, social links
- `src/data/experience.ts` — Services & career/education milestones
- `src/data/projects.ts` — Projects, tech stack, and competitive programming handles
- `public/images/devansh-portrait.jpg` — Hero portrait photo
- `public/resume.html` — Printable CV (Save as PDF)

## License

MIT © Devansh Tyagi
