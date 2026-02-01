# Indiana K–5 Math Learning Website (MVP)

K–5 math learning site aligned with **Indiana Math Standards**. Grade 1 is fully implemented; architecture is ready to expand to K–5.

## Tech stack

- **Next.js** (App Router)
- **pnpm**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **localStorage** for progress (no backend, no auth)

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage — “Learn Math the Fun Way” |
| `/grades` | Grade selector (K–5) |
| `/grade/[level]` | Grade overview (Grade 1 full; others “Coming Soon”) |
| `/game/[gameId]` | Interactive math game |
| `/parent-dashboard` | Read-only progress summary |

## Grade 1 games

1. **Build the Number** — Place value with tens and ones blocks  
2. **Math Race** — Timed addition/subtraction; correct answers move the character forward  
3. **Coin Shop** — Select pennies, nickels, dimes to match a value  

## Progress & difficulty

- Progress is stored in **localStorage** (games completed, accuracy %, time spent per skill).
- **Adaptive difficulty**: 2 wrong in a row → easier; 3 correct in a row → harder (used in Math Race).

## Deploy (Vercel)

```bash
pnpm build
```

Connect the repo to Vercel; no env vars or backend required.

## Project structure

- `src/app/` — App Router pages and layout  
- `src/components/` — UI and game components  
- `src/lib/` — Constants, progress store, difficulty logic  

No backend, no authentication, no payments — kid-safe and parent-friendly.
