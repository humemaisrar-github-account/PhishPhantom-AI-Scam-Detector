# PhishPhantom — AI Scam Detector

> **Don’t trust the unknown. Detect the threat.**

PhishPhantom is an AI-assisted cybersecurity application for identifying phishing messages, suspicious links, and social-engineering patterns. It combines a fast local rule engine with an optional Gemini-powered explanation layer, presented through a polished Kiroween-themed interface.

Developed by **Humema** for the **Kiroween hackathon** using Next.js, TypeScript, Tailwind CSS, Gemini, Supabase, and Kiro.

---

## Features

| Capability | Description |
| --- | --- |
| **Ghost Scanner** | Analyzes messages for urgency, fear tactics, credential theft, prize bait, fake deliveries, risky attachments, and more than 20 additional scam indicators. |
| **Phantom Link Hunter** | Performs lexical URL inspection for punycode, lookalike brands, suspicious TLDs, credential-harvesting paths, URL shorteners, obfuscated addresses, and embedded links. |
| **Smart Threat Meter** | Generates a transparent 0–100 risk score from weighted findings, mapped to Safe, Low, Medium, High, or Critical. |
| **AI Threat Explanation** | Uses Gemini to provide plain-language explanations and recommended next steps. When no API key is configured, a deterministic local explanation is used. |
| **Haunted Archives** | Stores the most recent 60 scans in `localStorage`, with optional Supabase REST synchronization. |
| **Survival Guide** | Provides practical anti-scam guidance, including recovery steps for users who may have already interacted with a suspicious message or link. |

### Security by Design

- **No URL fetching:** Submitted links are never opened or requested. Analysis is performed lexically to reduce SSRF and drive-by risk.
- **Untrusted input handling:** Scanned content is treated as untrusted data, including in AI prompts.
- **Pre-AI redaction:** Sensitive values such as URL credentials, token-like query parameters, long numbers, and long tokens are redacted before any AI request.
- **Operational controls:** Inputs are length-limited (5,000 characters for messages, 2,048 for URLs), and the API includes rate limiting.
- **Privacy-first operation:** No authentication, database, or tracking is required. The application functions without external API keys.

---

## Quick Start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The local rule engine is available immediately, with no `.env.local` configuration required.

### Production

```bash
npm run build
npm run start
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run Next.js ESLint checks |

---

## Environment Configuration

Copy `.env.example` to `.env.local` and configure only the services you plan to use:

```bash
cp .env.example .env.local
```

```env
# Optional — enables the Gemini explanation layer
GEMINI_API_KEY=""
GEMINI_MODEL="gemini-3.5-flash-lite"

# Optional — enables cloud archive sync
NEXT_PUBLIC_SUPABASE_URL=""

# Newer Supabase projects: publishable key (sb_publishable_...)
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=""

# Legacy Supabase projects: anon public key (eyJ...)
NEXT_PUBLIC_SUPABASE_ANON_KEY=""

# Optional branding
NEXT_PUBLIC_APP_NAME="PhishPhantom"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Get a Gemini key at <https://aistudio.google.com/app/apikey>.

If `GEMINI_API_KEY` is missing or the request fails, PhishPhantom automatically falls back to the local explanation engine. The interface indicates whether the result is AI-generated or locally generated.

### Where to find the Supabase values

1. Open your project at <https://supabase.com/dashboard>.
2. Go to **Project Settings → API** (or **API Keys** / **Data API**).
3. Copy **Project URL** into `NEXT_PUBLIC_SUPABASE_URL`. Use the base URL only, for example `https://your-project.supabase.co` — do **not** append `/rest/v1/`, because the app adds the REST path itself.
4. Copy **anon public** (legacy) or **publishable** (newer projects, `sb_publishable_...`) into the matching key variable.

PhishPhantom uses the Supabase REST API directly, so `@supabase/supabase-js` and `@supabase/ssr` are **not required**.

> Never place a `service_role` or secret key in a `NEXT_PUBLIC_` variable.

---

## Optional Supabase Archive Sync

Create the table and policies in the Supabase SQL editor. This schema matches `src/lib/history.ts`.

```sql
create table if not exists public.phishphantom_scans (
  id text primary key,
  kind text not null check (kind in ('message', 'url')),
  input text not null,
  preview text not null,
  score integer not null check (score between 0 and 100),
  level text not null,
  verdict text not null,
  summary text not null,
  findings jsonb not null default '[]'::jsonb,
  explanation text not null,
  actions jsonb not null default '[]'::jsonb,
  ai_powered boolean not null default false,
  links_checked integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists phishphantom_scans_created_at_idx
  on public.phishphantom_scans (created_at desc);

alter table public.phishphantom_scans enable row level security;

create policy "anon can read scans"
  on public.phishphantom_scans for select to anon using (true);

create policy "anon can insert scans"
  on public.phishphantom_scans for insert to anon with check (true);

create policy "anon can delete scans"
  on public.phishphantom_scans for delete to anon using (true);
```

> **Important:** These policies are intentionally open to support a demonstration without authentication. For production use, enable authentication, scope records to `auth.uid()`, and avoid exposing a shared archive to all visitors.

Archives always operate locally first. Cloud synchronization is best-effort and does not block scanning.

---

## Risk Scoring

Findings carry severity weights:

| Severity | Weight |
| --- | --- |
| Critical | 30 |
| High | 18 |
| Medium | 8 |
| Low | 3 |

The total is capped at 100, then mapped to a level:

| Score | Level | Meaning |
| --- | --- | --- |
| 0 | Safe | No scam signatures surfaced |
| 1–10 | Low | Minor oddities |
| 11–25 | Medium | Suspicious patterns worth checking |
| 26–45 | High | Likely scam / phishing |
| 46–100 | Critical | Active attack markings |

The score is intended as a **second opinion, not a guarantee**. The interface communicates this limitation clearly.
Low-confidence context (shared hosting, a shortened URL, common URL wording, login-related paths, or a frequently abused domain ending) is shown as a low-severity observation. One such clue alone does not raise the risk score; multiple distinct clues add only a small amount. A text-only scan cannot verify site ownership, reputation, or live page contents.

---

## Project Structure

```text
src/
├─ app/
│  ├─ api/scan/route.ts     # GET engine status + POST scan (rate-limited)
│  ├─ globals.css           # Kiroween theme tokens, panels, animations
│  ├─ layout.tsx            # Metadata and viewport
│  ├─ icon.svg              # Ghost favicon
│  └─ page.tsx              # Client state, scanning, archives, navigation
├─ components/
│  ├─ GhostArt.tsx          # Ghost mascot, pumpkin, bats, cobwebs
│  ├─ HauntedArchives.tsx   # Archive stats, filters, reopen/delete/clear
│  ├─ Hero.tsx              # Tagline, live stats, mascot
│  ├─ ScanConsole.tsx       # Message/link tabs, samples, scanning overlay
│  ├─ ScanReport.tsx        # Threat meter, explanation, findings, actions
│  ├─ SiteBackground.tsx    # Fog, stars, grid, flying bats
│  ├─ SiteFooter.tsx        # Links, stack, warnings
│  ├─ SiteHeader.tsx        # Sticky navigation
│  ├─ SurvivalGuide.tsx     # Tips and recovery checklist
│  └─ ThreatMeter.tsx       # Animated SVG 0–100 gauge
└─ lib/
   ├─ analyzers/message.ts  # Message rules + embedded link analysis
   ├─ analyzers/url.ts      # Lexical URL heuristics and link extraction
   ├─ explain.ts            # Gemini prompt, redaction, local fallback
   ├─ gemini.ts             # REST client + JSON parser
   ├─ history.ts            # localStorage + optional Supabase sync
   ├─ rate-limit.ts         # In-memory per-IP limiter
   ├─ risk.ts               # Weights, thresholds, verdicts, level meta
   ├─ samples.ts            # Fictional demo samples
   ├─ types.ts              # Shared types
   └─ utils.ts              # Small helpers
```

---

## API Reference

### `GET /api/scan`

Returns service health and AI configuration status.

```json
{ "status": "ok", "app": "PhishPhantom", "aiConfigured": false }
```

### `POST /api/scan`

```json
{ "kind": "message", "content": "URGENT: verify your account at ..." }
```

`kind` is `"message"` or `"url"`. Returns a `ScanResult`:

```json
{
  "id": "uuid",
  "kind": "message",
  "input": "...",
  "preview": "...",
  "score": 100,
  "level": "critical",
  "verdict": "Danger. This message carries the markings of an active attack.",
  "summary": "7 signals surfaced · 2 links inspected",
  "findings": [
    {
      "id": "CREDENTIAL_REQUEST",
      "severity": "critical",
      "title": "Asks for credentials or a one-time code",
      "detail": "...",
      "evidence": "..."
    }
  ],
  "linksChecked": 2,
  "explanation": "...",
  "actions": ["...", "..."],
  "aiPowered": false,
  "createdAt": "2026-12-03T00:00:00.000Z"
}
```

Errors return `{ "error": "..." }` with 400, 413, 429, or 500. The rate limit is 24 requests per minute per IP.

---

## Kiroween Design System

- **Palette:** midnight `#05020a`, pumpkin `#ff7a18`, witch `#a855f7`, toxic `#5eea3a`, blood `#e63950`, and bone `#f4efe6`.
- **Typography:** Creepster for display headings, Inter for body text, and JetBrains Mono for scan data.
- **Motion:** floating ghost, drifting fog, flying bats, glow pulses, and scan sweeps, all disabled when `prefers-reduced-motion` is enabled.
- **Mascot:** a friendly white Kiro-style ghost holding a glowing jack-o’-lantern.
- **Interface copy:** themed language is used throughout while keeping actions and guidance clear and practical.

---

## Security and Privacy

- Links are analyzed as strings only. No `fetch`, `curl`, headless browser, or DNS lookup is performed against submitted URLs.
- Gemini requests include redacted input and structured findings. If no key is configured, no content leaves the server.
- Supabase synchronization uses the public anon key from the browser. Treat a shared table as public data; the open RLS example is intended for demonstrations only.
- Rate limiting is in-memory and per-instance. For public deployments, use a durable limiter such as Upstash, Redis, or platform edge controls.
- Scans are stored in the browser by default. Clearing site data clears the archive.

### Known Limitations

- Cannot inspect images, QR codes, attachments, or live page content.
- URL detection is heuristic; a clean domain can still be compromised.
- No WHOIS, DNS, reputation, or certificate lookups are performed.
- AI explanations are advisory and may occasionally be incorrect.

---

## Project Background

PhishPhantom builds on the fraud-detection concepts explored in an earlier hackathon prototype. The education, budgeting, study-planning, administration, and authentication modules were intentionally excluded. The remaining capabilities — URL heuristics, message rules, risk scoring, and AI-assisted explanation — were rebuilt for this focused security application.

---

## License

MIT License. Copyright (c) 2026 Humema Israr. 🎃
