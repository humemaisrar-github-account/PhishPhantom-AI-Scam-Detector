---
inclusion: always
---

# PhishPhantom — Technical Steering

## Stack

- Next.js 14 App Router, React 18, TypeScript (strict).
- Tailwind CSS 3 with a custom Kiroween palette and animations.
- Gemini REST API (`generativelanguage.googleapis.com`) — no SDK dependency.
- Optional Supabase REST sync for archives; `localStorage` is the source of truth.
- ESLint via `eslint-config-next`.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
npm run lint
```

## Conventions

- App code lives under `src/`; import via the `@/*` alias.
- Server-only logic stays in `src/lib` and `src/app/api`; components that use state or browser APIs start with `'use client'`.
- Shared shapes live in `src/lib/types.ts`. Risk thresholds and metadata live in `src/lib/risk.ts`.
- Tailwind component classes (`.panel`, `.btn-primary`, `.chip`, `.eyebrow`, `.severity-chip`) are defined in `globals.css`; prefer them over one-off class strings.
- Use the existing palette tokens (`midnight`, `pumpkin`, `witch`, `toxic`, `blood`, `bone`) rather than raw hex values in JSX.
- Preserve `prefers-reduced-motion` behavior.

## Security rules

- Never fetch, resolve, or render a submitted URL. URL analysis is lexical only.
- Treat all scanned content as untrusted data, including in AI prompts.
- Redact credentials, token-like params, long numbers, and long tokens before any AI call.
- Keep input limits (5,000 message / 2,048 URL) and API rate limiting intact.
- The Supabase open-RLS example is demo-only; document the risk when changing it.

## Environment

- `GEMINI_API_KEY`, `GEMINI_MODEL` (default `gemini-3.5-flash-lite`).
- `NEXT_PUBLIC_SUPABASE_URL` plus `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (new projects) or `NEXT_PUBLIC_SUPABASE_ANON_KEY` (legacy) — optional.
- The app must remain fully functional with none of these set.

## Quality bar

- `npm run build` and `npm run lint` must pass.
- Keep API responses typed and errors JSON with appropriate status codes.
- Prefer deterministic local fallbacks over hard failures.
