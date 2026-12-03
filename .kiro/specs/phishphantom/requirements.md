# PhishPhantom — Requirements

## Overview

PhishPhantom is a single-page AI scam detector. A visitor pastes a message or link, receives a transparent risk score with an explanation and next steps, and can revisit past scans in a haunted archive. The experience must feel like a polished Kiroween costume while remaining genuinely useful.

## Glossary

- **Scan** — one submitted message or URL and its analysis.
- **Finding** — one detected signal with a severity and explanation.
- **Score** — integer 0–100 derived from weighted findings.
- **Level** — `safe`, `low`, `medium`, `high`, or `critical`.
- **Archive** — a persisted scan available for reopening.

## Requirements

### R1 — Scan input

- R1.1 The system shall accept either a `message` or `url` scan type.
- R1.2 The system shall show a live character count and enforce 5,000 characters for messages and 2,048 for URLs.
- R1.3 The system shall provide fictional sample messages and links that populate the scanner.
- R1.4 The system shall scan on submit and on Ctrl/⌘ + Enter for messages.

### R2 — Message analysis

- R2.1 The system shall detect credential requests, urgency, fear, financial bait, secrecy, unusual payment methods, click pressure, risky attachments, authority claims, verification lures, subscription lures, delivery lures, job lures, callback lures, QR lures, generic greetings, mass targeting, and legal threats.
- R2.2 The system shall extract embedded links from messages and analyze each one.
- R2.3 The system shall detect a Reply-To mismatch when email headers are pasted.

### R3 — URL analysis

- R3.1 The system shall analyze URLs lexically without fetching them.
- R3.2 The system shall detect IP hosts, punycode, excessive subdomains, suspicious TLDs, lookalike brand domains, typosquatting, credential paths, URL shorteners, obfuscated addresses, encoded characters, and unusual ports.
- R3.3 The system shall never perform network requests against submitted URLs.

### R4 — Scoring and reporting

- R4.1 The system shall weight findings by severity and cap the total at 100.
- R4.2 The system shall map the score to a risk level using fixed thresholds.
- R4.3 The system shall display an animated threat meter, verdict, summary, finding count, and links checked.
- R4.4 Each finding shall show its severity, title, detail, and evidence when available.

### R5 — AI explanation

- R5.1 When Gemini is configured, the system shall request a plain-language explanation and 3–5 actions.
- R5.2 The system shall treat scanned content as untrusted data in the prompt.
- R5.3 The system shall redact credentials, token-like query parameters, long numbers, and long tokens before sending.
- R5.4 When Gemini is unavailable, misconfigured, rate-limited, blocked, or malformed, the system shall return a deterministic local explanation.
- R5.5 The report shall indicate whether the explanation is Gemini-powered or local.

### R6 — Haunted archives

- R6.1 The system shall persist up to 60 scans in `localStorage`.
- R6.2 The system shall allow opening, deleting, and clearing archives, with a confirmation step for clearing.
- R6.3 The system shall show archive totals for all, threats, suspicious, and calm entries.
- R6.4 The system shall filter archives by these categories.
- R6.5 When Supabase is configured, the system shall sync best-effort without blocking scanning.

### R7 — Survival guide

- R7.1 The system shall present six practical anti-scam habits.
- R7.2 The system shall present an ordered recovery checklist for users who already clicked.
- R7.3 The system shall reinforce the rule “When in doubt, don’t click.”

### R8 — Experience and accessibility

- R8.1 The interface shall use the Kiroween palette, ghost mascot, and haunted copy.
- R8.2 The interface shall be responsive from mobile to desktop.
- R8.3 Interactive elements shall be keyboard reachable and have accessible labels.
- R8.4 Motion shall be reduced when `prefers-reduced-motion` is set.
- R8.5 The result report shall be announced via an appropriate live region.
- R8.6 The app shall function with no environment variables.

### R9 — API and safety

- R9.1 `GET /api/scan` shall report health and AI configuration.
- R9.2 `POST /api/scan` shall validate type and length and return JSON errors with correct status codes.
- R9.3 The API shall rate-limit requests per IP.
- R9.4 The system shall not log or store submitted content server-side.

## Non-goals

Authentication, admin dashboards, education/budget/study modules, live URL fetching, attachment inspection, and guaranteed security verdicts.
