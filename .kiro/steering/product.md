---
inclusion: always
---

# PhishPhantom — Product Steering

## Identity

PhishPhantom is a haunted cybersecurity assistant that detects phishing messages and suspicious links. The tagline is **“Don’t trust the unknown. Detect the threat.”** The visual language is Kiroween: midnight purple, pumpkin orange, witch purple, toxic green, blood red, and a friendly white ghost mascot.

## Who it is for

- Everyday people who receive scam texts, emails, and links and need a fast second opinion.
- Students, families, and small teams who want protection without enterprise tooling.
- Hackathon judges evaluating usefulness, originality, security, and polish.

## Product principles

1. **Actionable over alarming.** Explain what happened, why it matters, and what to do next.
2. **Honest uncertainty.** Never claim something is 100% safe or certainly a scam.
3. **Private by default.** No accounts, no tracking, local-first archives.
4. **Safe analysis.** Never open, fetch, or execute submitted content.
5. **Useful with zero keys.** The local rule engine must fully work offline.
6. **A little haunted.** Copy and visuals should be playful, not frightening or dismissive.

## Scope

In scope: message scanning, URL scanning, 0–100 risk scoring, AI explanation, local/cloud archives, survival guidance, a cohesive Kiroween theme.

Out of scope: authentication, admin panels, education/budget/study tools, live browsing, attachment execution, reputation APIs, and guaranteed security verdicts.

## Success criteria

- A first-time visitor can run a scan in under ten seconds using a sample.
- Every result has a score, a level, a verdict, findings, and next steps.
- The app builds and lints cleanly.
- The app runs without any environment variables.
- The UI is responsive, keyboard-usable, and respects reduced motion.
