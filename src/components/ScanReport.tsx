'use client';

import type { ScanResult, Severity } from '@/lib/types';
import { LEVEL_META } from '@/lib/risk';
import { cn, truncate } from '@/lib/utils';
import { GhostMark } from './GhostArt';
import { ThreatMeter } from './ThreatMeter';

interface ScanReportProps {
  result: ScanResult;
  copied: boolean;
  onCopy: () => void;
  onClear: () => void;
  onRescan: () => void;
}

const SEVERITY_STYLES: Record<Severity, string> = {
  critical: 'border-blood-500/40 bg-blood-500/10 text-blood-300',
  high: 'border-orange-500/40 bg-orange-500/10 text-orange-300',
  medium: 'border-pumpkin-500/40 bg-pumpkin-500/10 text-pumpkin-300',
  low: 'border-witch-500/40 bg-witch-500/10 text-witch-300',
};

export function ScanReport({ result, copied, onCopy, onClear, onRescan }: ScanReportProps) {
  const meta = LEVEL_META[result.level];

  return (
    <section
      id="report"
      className="relative mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-6 lg:px-8"
      aria-live="polite"
    >
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">
            <span aria-hidden="true">🔮</span> Scan result
          </span>
          <h2 className="section-title mt-4">The Phantom has spoken</h2>
        </div>
        <p className="text-xs text-white/35">
          {new Date(result.createdAt).toLocaleString(undefined, {
            dateStyle: 'medium',
            timeStyle: 'short',
          })}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,330px)_minmax(0,1fr)]">
        <aside className="space-y-4">
          <div className={cn('panel panel-3d overflow-hidden', meta.glow)}>
            <div className={cn('h-1.5 w-full bg-gradient-to-r', meta.bar)} />
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="chip">{result.kind === 'url' ? '🔗 Link scan' : '💬 Message scan'}</span>
                <span
                  className={cn(
                    'chip',
                    result.aiPowered ? 'border-witch-500/30 text-witch-300' : 'border-white/10 text-white/40',
                  )}
                >
                  {result.aiPowered ? '✨ Gemini' : '🕯️ Local'}
                </span>
              </div>

              <div className="meter-3d mt-4 flex justify-center">
                <ThreatMeter score={result.score} level={result.level} />
              </div>

              <p className="mt-4 text-base font-bold leading-6 text-bone">{result.verdict}</p>
              <p className="mt-2 text-xs leading-5 text-white/45">{result.summary}</p>

              <dl className="mt-5 grid grid-cols-2 gap-2 text-[10px]">
                <div className="rounded-xl border border-white/[0.07] bg-midnight-950/50 px-3 py-2">
                  <dt className="flex items-center gap-1 font-bold uppercase tracking-wider text-white/35">
                    <span aria-hidden="true">👁️</span> Signals
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-bone/85">{result.findings.length}</dd>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-midnight-950/50 px-3 py-2">
                  <dt className="flex items-center gap-1 font-bold uppercase tracking-wider text-white/35">
                    <span aria-hidden="true">🔗</span> Links read
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-bone/85">{result.linksChecked}</dd>
                </div>
              </dl>

              <div className="mt-5 space-y-2">
                <button type="button" onClick={onCopy} className="btn-secondary w-full px-4 py-2.5 text-xs">
                  {copied ? '✓ Report copied' : 'Copy report'}
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={onRescan} className="btn-ghost justify-center border border-white/[0.07]">
                    Re-open input
                  </button>
                  <button
                    type="button"
                    onClick={onClear}
                    className="btn-ghost justify-center border border-white/[0.07] text-white/40 hover:text-blood-300"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white/40">
              <span aria-hidden="true">🛡️</span> Remember
            </p>
            <p className="mt-2 text-[11px] leading-5 text-white/40">
              A scan is a second opinion, not a guarantee. When money or credentials are involved,
              verify through an official channel you find yourself.
            </p>
          </div>
        </aside>

        <div className="space-y-5">
          <div className="panel panel-3d relative overflow-hidden p-5 sm:p-6">
            <div className="pointer-events-none absolute -right-6 -top-6 opacity-[0.06]">
              <GhostMark className="h-40 w-40" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-bone">
                <span aria-hidden="true">👻</span> AI threat explanation
              </h3>
              <span
                className={cn(
                  'chip',
                  result.aiPowered ? 'border-witch-500/30 bg-witch-500/10 text-witch-300' : 'text-white/35',
                )}
              >
                {result.aiPowered ? 'Gemini-powered' : 'Local séance'}
              </span>
            </div>

            <div className="relative mt-4 whitespace-pre-line text-sm leading-7 text-white/70">
              {result.explanation}
            </div>

            <div className="mt-6 rounded-2xl border border-pumpkin-500/20 bg-pumpkin-500/[0.05] p-4">
              <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-pumpkin-300">
                <span aria-hidden="true">🕯️</span> What to do next
              </p>
              <ol className="mt-3 space-y-2.5">
                {result.actions.map((action, index) => (
                  <li key={`${index}-${action.slice(0, 24)}`} className="flex gap-3 text-sm leading-6 text-white/70">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-pumpkin-500/30 bg-pumpkin-500/10 font-mono text-[10px] font-bold text-pumpkin-300">
                      {index + 1}
                    </span>
                    <span>{action}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="panel panel-3d p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-bone">
                <span aria-hidden="true">🔎</span> Signals from the other side
              </h3>
              <span className="chip">{result.findings.length}</span>
            </div>

            {result.findings.length === 0 ? (
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-toxic-500/20 bg-toxic-500/[0.05] p-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-toxic-500/10 text-lg" aria-hidden="true">
                  🌿
                </span>
                <div>
                  <p className="text-sm font-bold text-toxic-300">No red flags surfaced</p>
                  <p className="mt-0.5 text-xs text-white/40">
                    The rule engine found nothing to pin on this one. Stay cautious anyway.
                  </p>
                </div>
              </div>
            ) : (
              <ul className="mt-4 space-y-3">
                {result.findings.map((finding) => (
                  <li
                    key={finding.id}
                    className="tilt-card rounded-2xl border border-white/[0.07] bg-midnight-900/40 p-3.5 transition hover:border-white/15"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={cn('severity-chip', SEVERITY_STYLES[finding.severity])}>
                        {finding.severity}
                      </span>
                      <h4 className="text-xs font-bold text-bone/90">{finding.title}</h4>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-white/50">{finding.detail}</p>
                    {finding.evidence && (
                      <code className="mt-2 block overflow-hidden text-ellipsis whitespace-nowrap rounded-lg border border-white/[0.05] bg-black/25 px-2.5 py-1.5 font-mono text-[10px] text-white/35">
                        {truncate(finding.evidence, 150)}
                      </code>
                    )}
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-5 text-[10px] leading-4 text-white/25">
              Scanned content is treated as untrusted text. PhishPhantom never opens submitted links.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
