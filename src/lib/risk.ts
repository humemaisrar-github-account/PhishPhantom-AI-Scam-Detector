import type { Finding, RiskLevel, ScanKind, Severity } from './types';

export const SEVERITY_WEIGHT: Record<Severity, number> = {
  critical: 30,
  high: 18,
  medium: 8,
  low: 3,
};

export const SEVERITY_ORDER: Record<Severity, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

export const CONTEXT_ONLY_FINDING_IDS = new Set([
  'FREE_HOSTING',
  'SCAM_KEYWORDS',
  'SENSITIVE_PATH',
  'SUSPICIOUS_TLD',
  'URL_SHORTENER',
]);

export function hasOnlyContextualFindings(findings: Finding[]): boolean {
  return findings.length > 0 && findings.every((finding) => CONTEXT_ONLY_FINDING_IDS.has(finding.id));
}

export function scoreFindings(findings: Finding[]): number {
  if (hasOnlyContextualFindings(findings)) return findings.length > 1 ? SEVERITY_WEIGHT.low : 0;

  const total = findings.reduce((sum, finding) => sum + SEVERITY_WEIGHT[finding.severity], 0);
  return Math.min(100, total);
}

export function scoreToLevel(score: number): RiskLevel {
  if (score <= 0) return 'safe';
  if (score <= 10) return 'low';
  if (score <= 25) return 'medium';
  if (score <= 45) return 'high';
  return 'critical';
}

export function sortFindings(findings: Finding[]): Finding[] {
  return [...findings].sort((a, b) => SEVERITY_ORDER[b.severity] - SEVERITY_ORDER[a.severity]);
}

interface LevelMeta {
  label: string;
  shortLabel: string;
  accent: string;
  text: string;
  bg: string;
  border: string;
  bar: string;
  glow: string;
  hex: string;
}

export const LEVEL_META: Record<RiskLevel, LevelMeta> = {
  safe: {
    label: 'Safe-ish',
    shortLabel: 'SAFE',
    accent: 'text-toxic-400',
    text: 'text-toxic-300',
    bg: 'bg-toxic-500/10',
    border: 'border-toxic-500/30',
    bar: 'from-toxic-500 to-toxic-300',
    glow: 'shadow-glow-toxic',
    hex: '#5eea3a',
  },
  low: {
    label: 'Low risk',
    shortLabel: 'LOW',
    accent: 'text-toxic-400',
    text: 'text-toxic-300',
    bg: 'bg-toxic-500/10',
    border: 'border-toxic-500/30',
    bar: 'from-toxic-500 to-toxic-300',
    glow: 'shadow-glow-toxic',
    hex: '#8bff6a',
  },
  medium: {
    label: 'Suspicious',
    shortLabel: 'MEDIUM',
    accent: 'text-pumpkin-400',
    text: 'text-pumpkin-300',
    bg: 'bg-pumpkin-500/10',
    border: 'border-pumpkin-500/30',
    bar: 'from-pumpkin-500 to-pumpkin-300',
    glow: 'shadow-glow-pumpkin',
    hex: '#ffa142',
  },
  high: {
    label: 'High risk',
    shortLabel: 'HIGH',
    accent: 'text-orange-400',
    text: 'text-orange-300',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/30',
    bar: 'from-orange-500 to-pumpkin-400',
    glow: 'shadow-glow-pumpkin',
    hex: '#ff7a18',
  },
  critical: {
    label: 'Critical',
    shortLabel: 'CRITICAL',
    accent: 'text-blood-400',
    text: 'text-blood-300',
    bg: 'bg-blood-500/10',
    border: 'border-blood-500/30',
    bar: 'from-blood-500 to-orange-400',
    glow: 'shadow-glow-blood',
    hex: '#ff5d73',
  },
};

const VERDICTS: Record<RiskLevel, Record<ScanKind, string>> = {
  safe: {
    message: 'The spirits swept this message and found no clear trickery.',
    url: 'The spirits walked this link and sensed nothing hostile.',
  },
  low: {
    message: 'A faint chill — a few small oddities, but nothing damning.',
    url: 'A faint chill — this link has minor quirks worth noting.',
  },
  medium: {
    message: 'Something is lurking beneath the surface of this message.',
    url: 'Something is lurking behind this link. Tread carefully.',
  },
  high: {
    message: 'The Phantom senses a likely scam. Do not act on this message.',
    url: 'The Phantom senses a likely phishing link. Do not open it.',
  },
  critical: {
    message: 'Danger. This message carries the markings of an active attack.',
    url: 'Danger. This link is dressed like a trap. Stay away.',
  },
};

export function verdictFor(level: RiskLevel, kind: ScanKind): string {
  return VERDICTS[level][kind];
}
