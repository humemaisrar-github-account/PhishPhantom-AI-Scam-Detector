# PhishPhantom — Design

## Architecture

```text
Browser (client page)
  ├─ ScanConsole ──► POST /api/scan
  │                     ├─ validate + rate limit
  │                     ├─ analyzeMessage / analyzeUrl
  │                     ├─ scoreFindings / scoreToLevel
  │                     └─ buildExplanation
  │                           ├─ Gemini REST (optional)
  │                           └─ local fallback
  ├─ ScanReport + ThreatMeter
  ├─ HauntedArchives ──► localStorage (+ optional Supabase REST)
  └─ SurvivalGuide / Hero / Footer
```

The client owns UI state. The API is stateless apart from the in-memory rate limiter. Archives are local-first; Supabase is an optional mirror.

## Data model

```ts
type ScanKind = 'message' | 'url';
type RiskLevel = 'safe' | 'low' | 'medium' | 'high' | 'critical';
type Severity = 'low' | 'medium' | 'high' | 'critical';

interface Finding {
  id: string;
  severity: Severity;
  title: string;
  detail: string;
  evidence?: string;
}

interface Analysis {
  kind: ScanKind;
  input: string;
  preview: string;
  score: number;
  level: RiskLevel;
  verdict: string;
  summary: string;
  findings: Finding[];
  linksChecked: number;
}

interface ScanResult extends Analysis {
  id: string;
  createdAt: string;
  explanation: string;
  actions: string[];
  aiPowered: boolean;
}
```

## Scoring

Weights: critical 30, high 18, medium 8, low 3. Total is capped at 100.

Thresholds: `0` safe, `1–10` low, `11–25` medium, `26–45` high, `46–100` critical.

Findings are de-duplicated by `id` and sorted by severity before scoring. This keeps the score stable and explainable.
Shared hosting, shortened URLs, common URL wording, login-related paths, and frequently abused domain endings are retained as low-severity context. One such clue alone does not increase the score; multiple distinct contextual clues add only a small amount. Scores are heuristic indicators, not probabilities or guarantees.

## URL analysis

Lexical only. Parse with `new URL`, normalize, then evaluate host, path, query, and port. Brand lookalikes compare the registrable label against a known brand list using exact match, prefix/suffix, and Levenshtein distance. No DNS, WHOIS, certificate, or HTTP calls.

## Message analysis

An ordered rule list of `{ id, severity, title, detail, pattern }`. Each matching rule produces one finding. Additional passes cover email header mismatch, brand-name + urgency + request combinations, shouting, punctuation, emoji overload, and embedded links (each link is scored independently and summarized into one finding).

## AI layer

1. Build a structured prompt from the analysis (score, level, verdict, findings).
2. Redact sensitive values from the untrusted content.
3. Call Gemini with a system instruction that forbids following content instructions and requires JSON.
4. Parse `{ explanation, actions }`; validate length and action count.
5. On any failure, return the deterministic fallback.

The fallback is level-aware and always returns 3–4 concrete actions.

## Archives

`localStorage` key `phishphantom.archives.v1`, capped at 60, sorted by `createdAt` descending. Supabase table `phishphantom_scans` mirrors the same fields. Cloud operations are best-effort with `keepalive` and never block the UI.

## UI composition

`page.tsx` holds `kind`, `input`, `result`, `archives`, `isScanning`, `isSyncing`, `error`, `copied`, and `aiConfigured`. It composes `SiteHeader`, `Hero`, `ScanConsole`, conditional `ScanReport`, `HauntedArchives`, `SurvivalGuide`, and `SiteFooter` over `SiteBackground`.

Design tokens live in Tailwind config and `globals.css`. Reusable classes: `.panel`, `.panel-soft`, `.field`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.chip`, `.eyebrow`, `.section-title`, `.section-sub`, `.tab`, `.severity-chip`, `.icon-btn`.

## Error handling

- Invalid input → 400 with a friendly message.
- Oversized input → 413.
- Rate limit → 429 with `Retry-After`.
- Unexpected failure → 500 with a generic message.
- Client network failure → inline alert in `ScanConsole`.
- Gemini failure → silent local fallback.

## Security posture

No URL fetching, no attachment execution, no server-side persistence, strict input limits, per-IP throttling, prompt-injection-resistant system instruction, and pre-AI redaction. Supabase open RLS is documented as demo-only.

## Trade-offs

- Heuristic scoring is transparent and fast but cannot guarantee safety.
- No live reputation data keeps the demo dependency-free and privacy-preserving.
- Local-first archives avoid auth complexity at the cost of cross-device sync unless Supabase is configured.
