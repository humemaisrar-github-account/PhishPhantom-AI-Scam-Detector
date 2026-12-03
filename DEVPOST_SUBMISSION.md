# PhishPhantom - Kiroween 2026 Submission Draft

## Recommended category

Costume Contest

## Project name

PhishPhantom - AI Scam Detector

## Tagline

Don't trust the unknown. Detect the threat.

## Short description

PhishPhantom is a haunted cybersecurity assistant that analyzes suspicious messages and URLs with transparent risk scoring, explains scam signals, and recommends practical recovery actions. It works without API keys, never opens submitted links, and stores scans locally by default.

## Full description

Scam messages use urgency, authority, fear, fake rewards, and lookalike links to pressure people into acting quickly. PhishPhantom provides a fast second opinion before a person clicks, shares credentials, or sends money.

Users can paste a message or suspicious link into the Ghost Scanner. The application:

- Detects more than 20 phishing and social-engineering signals.
- Inspects URLs lexically without DNS, HTTP, or browser requests.
- Generates a transparent risk score from 0 to 100.
- Explains findings and provides 3–5 practical next steps.
- Uses Gemini for enhanced explanations when configured.
- Falls back to a deterministic local explanation when Gemini is unavailable.
- Keeps up to 60 scans in local storage.
- Optionally synchronizes archives with Supabase.
- Provides an anti-scam survival guide and incident recovery checklist.

The interface uses a polished Kiroween visual system: midnight purple, pumpkin orange, ghost art, fog, ambient motion, and accessible reduced-motion behavior.

## Potential impact

PhishPhantom is designed for everyday people, students, families, and small teams who need a private, understandable scam check. It makes suspicious patterns visible and reinforces safe behavior instead of presenting an unexplained verdict.

## Technological implementation

PhishPhantom uses Next.js App Router, React, TypeScript, Tailwind CSS, Gemini REST, and optional Supabase REST synchronization.

URL analysis is fully lexical and never fetches submitted addresses. Message rules detect credential requests, urgency, fear, payment bait, secrecy, authority claims, QR lures, delivery scams, callback scams, and embedded links. Findings are weighted and deduplicated before risk scoring.

Gemini prompts treat scanned content as untrusted and redact credentials, token-like parameters, long numbers, and long tokens. Every result has a local fallback.

## How Kiro was used

PhishPhantom was developed through Kiro using spec-driven development. `.kiro/specs/phishphantom/` contains the requirements, architecture, data model, security rules, and implementation tasks. The project used steering documents for consistent product and technical decisions.

- **Steering:** Product and technical steering kept implementation focused on privacy, lexical-only URL analysis, honest uncertainty, and a zero-key fallback.
- **Specifications:** Requirements were translated into a design and task checklist, including scoring, API behavior, Gemini fallback, archives, accessibility, and testing.
- **Iterative implementation:** The spec task list was used to verify one capability at a time, reducing drift between the UI, API, analyzer, and documentation.
- **Quality:** The final project was validated with a production build and lint pass.

Only claim custom agents, hooks, MCP, PBT, or Kiro Powers if they were actually used. Those features can be added to this section after they are confirmed.

## Demo video checklist

Keep the video under three minutes and demonstrate:

1. The haunted landing page.
2. A suspicious message scan.
3. A suspicious URL scan.
4. Risk score, findings, explanation, and recovery actions.
5. Archive creation and reopening.
6. The survival guide.
7. Local-only operation or a fallback when no API key is configured.

## Submission fields still required

- Public YouTube demo URL
- Public GitHub URL
- Working app URL
- Category selection
- Final text description
- Bonus-prize selections, if applicable
