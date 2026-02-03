# Math IT

Math learning for **kindergarten through 5th grade**, aligned with **Indiana Math Standards**. Games and practice for addition, subtraction, place value, time, and money. Free, no account required.

## Tech stack

- **Next.js 14** (App Router)
- **TypeScript** (strict)
- **Tailwind CSS**
- **Framer Motion**
- **localStorage** for progress (no backend, no auth)

## Getting started

```bash
pnpm install
cp .env.example .env.local   # optional: set NEXT_PUBLIC_SITE_URL for local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | **Production** | Public site URL (no trailing slash). Used for SEO, sitemap, Open Graph. Default in dev: `http://localhost:3000`. |

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` in production (e.g. `https://your-domain.com`).

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Fix lint issues |
| `pnpm typecheck` | TypeScript check (no emit) |

## Routes

| Route | Description |
|-------|-------------|
| `/` | Home |
| `/grades` | Grade selector (K–5) |
| `/grade/[level]` | Grade overview (K, 1, 4 full; others coming soon) |
| `/game/[gameId]` | Interactive math game |
| `/parent-dashboard` | Progress summary (this device) |

## Production checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL` in your hosting env (Vercel, Netlify, etc.).
- [ ] Add Google Search Console verification in `src/app/layout.tsx` (optional).
- [ ] Submit `https://your-domain.com/sitemap.xml` to Google Search Console.
- [ ] Run `pnpm build` and `pnpm start` (or use your host’s build command).

## Project structure

```
src/
  app/           # App Router: pages, layouts, metadata, error/loading
  components/    # UI and game components
  lib/           # Config, constants, env, curriculum, progress store
public/         # Static assets (icon, etc.)
```

## License

Private. No backend, no auth, no payments — kid-safe and parent-friendly.
