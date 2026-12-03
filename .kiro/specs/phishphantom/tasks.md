# PhishPhantom — Tasks

## 1. Foundation

- [x] 1.1 Create Next.js + TypeScript + Tailwind app config at the workspace root.
- [x] 1.2 Add Kiroween palette, fonts, shadows, and animations.
- [x] 1.3 Define shared types, risk metadata, and utility helpers.
- [x] 1.4 Add `.env.example` and `.gitignore`.

## 2. Detection engine

- [x] 2.1 Port and refine the lexical URL analyzer.
- [x] 2.2 Port and refine the message rule engine.
- [x] 2.3 Add embedded-link extraction and scoring.
- [x] 2.4 Remove duplicate generic-greeting handling.
- [x] 2.5 Add severity weights, thresholds, and verdicts.
- [x] 2.6 Add email header Reply-To mismatch detection.

## 3. Explanation layer

- [x] 3.1 Add Gemini REST client with timeout and JSON parsing.
- [x] 3.2 Add pre-AI redaction for credentials, tokens, and long numbers.
- [x] 3.3 Add deterministic level-aware fallback explanations and actions.
- [x] 3.4 Degrade gracefully when Gemini is missing or fails.

## 4. API

- [x] 4.1 Add `GET /api/scan` health and AI status.
- [x] 4.2 Add `POST /api/scan` validation, limits, and JSON errors.
- [x] 4.3 Add per-IP in-memory rate limiting.
- [x] 4.4 Verify message and URL scans through the production server.

## 5. Archives

- [x] 5.1 Add `localStorage` load/persist/add/remove/clear with a 60-item cap.
- [x] 5.2 Add optional Supabase REST push/pull/delete/clear.
- [x] 5.3 Add cloud sync merge that never blocks the UI.
- [x] 5.4 Document the Supabase table SQL and demo RLS.

## 6. Interface

- [x] 6.1 Build the site background, header, and footer.
- [x] 6.2 Build the hero with tagline, stats, and ghost mascot.
- [x] 6.3 Build the scan console with tabs, samples, overlay, and errors.
- [x] 6.4 Build the animated 0–100 threat meter.
- [x] 6.5 Build the scan report with explanation, actions, and findings.
- [x] 6.6 Build the haunted archives with stats, filters, reopen, delete, and clear.
- [x] 6.7 Build the survival guide and recovery checklist.
- [x] 6.8 Wire client state, scanning, copy-report, archive actions, and navigation.
- [x] 6.9 Respect reduced motion and add accessible labels/live regions.

## 7. Quality

- [x] 7.1 Run `npm install`.
- [x] 7.2 Run `npm run build` successfully.
- [x] 7.3 Run `npm run lint` with no warnings.
- [x] 7.4 Smoke-test `GET /api/scan`, a critical message scan, and a phishing URL scan.

## 8. Documentation and cleanup

- [x] 8.1 Rewrite `README.md` with setup, env, Supabase SQL, scoring, API, and security.
- [x] 8.2 Add Kiro steering and spec documents.
- [x] 8.3 Move the old EduGuard prototype to a temporary backup and verify the final tree.
- [ ] 8.4 Capture final screenshots and submission notes.
  - Old prototype backup: `C:\Users\WIN 11 PRO\AppData\Local\Temp\opencode\kiroween-eduguard-backup-20261203`
  - Run `npm run dev` and capture the hero, scanner, report, archives, and survival guide.
