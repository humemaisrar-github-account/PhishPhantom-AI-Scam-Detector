'use client';

import type { FormEvent } from 'react';
import { SAMPLES } from '@/lib/samples';
import type { ScanKind } from '@/lib/types';
import { cn } from '@/lib/utils';
import { GhostMark } from './GhostArt';

interface ScanConsoleProps {
  kind: ScanKind;
  onKindChange: (kind: ScanKind) => void;
  input: string;
  onInputChange: (value: string) => void;
  isScanning: boolean;
  error: string | null;
  onScan: () => void;
}

const MAX = 5000;

export function ScanConsole({
  kind,
  onKindChange,
  input,
  onInputChange,
  isScanning,
  error,
  onScan,
}: ScanConsoleProps) {
  const isUrl = kind === 'url';

  function handleSample(sampleId: string) {
    const sample = SAMPLES.find((item) => item.id === sampleId);
    if (!sample) return;
    onKindChange(sample.kind);
    onInputChange(sample.content);
    document.getElementById('scan-input')?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (input.trim() && !isScanning) onScan();
  }

  return (
    <section id="scanner" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">
            <span aria-hidden="true">🕯️</span> Ghost scanner
          </span>
          <h2 className="section-title mt-4">Summon the scanner</h2>
          <p className="section-sub">
            Paste a suspicious message or link. The Phantom reads it for pressure tactics, impersonation,
            credential traps, and other scam fingerprints — without opening a single link.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pumpkin-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pumpkin-400" />
          </span>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/50">
            Rule engine armed
          </span>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <form onSubmit={submit} className="relative tilt-3d">
          <div className="panel panel-3d overflow-hidden">
            <div className="flex items-center gap-2 border-b border-white/[0.06] bg-midnight-950/60 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-blood-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-pumpkin-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-toxic-500/70" />
              <span className="ml-2 font-mono text-[10px] font-medium text-white/35">
                phantom://{isUrl ? 'link-hunter' : 'ghost-scanner'}
              </span>
              <span className="ml-auto hidden items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white/30 sm:flex">
                <span className={cn('h-1.5 w-1.5 rounded-full', isScanning ? 'bg-pumpkin-400 animate-pulse' : 'bg-toxic-400')} />
                {isScanning ? 'Listening' : 'Idle'}
              </span>
            </div>

            <div className="p-4 sm:p-5">
              <div className="mb-4 grid grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-midnight-950/60 p-1" role="tablist" aria-label="Scan type">
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isUrl}
                  onClick={() => onKindChange('message')}
                  className={cn('tab', !isUrl && 'tab-active')}
                >
                  <span aria-hidden="true">💬</span> Message
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isUrl}
                  onClick={() => onKindChange('url')}
                  className={cn('tab', isUrl && 'tab-active')}
                >
                  <span aria-hidden="true">🔗</span> Link
                </button>
              </div>

              {isUrl ? (
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/30">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  </span>
                  <input
                    id="scan-input"
                    type="text"
                    inputMode="url"
                    autoComplete="off"
                    spellCheck={false}
                    maxLength={2048}
                    value={input}
                    onChange={(event) => onInputChange(event.target.value)}
                    placeholder="https://paypa1-verify.xyz/login…"
                    className="field pl-11 font-mono text-[13px]"
                    aria-label="Suspicious link to analyze"
                    disabled={isScanning}
                  />
                </div>
              ) : (
                <textarea
                  id="scan-input"
                  value={input}
                  onChange={(event) => onInputChange(event.target.value)}
                  onKeyDown={(event) => {
                    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
                      event.preventDefault();
                      if (input.trim() && !isScanning) onScan();
                    }
                  }}
                  maxLength={MAX}
                  rows={7}
                  placeholder={
                    'Paste the message you don’t trust…\n\nExample: “URGENT: your account will be closed. Verify now at http://…”'
                  }
                  className="field min-h-[190px] resize-y leading-6"
                  aria-label="Suspicious message to analyze"
                  disabled={isScanning}
                />
              )}

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[10px] font-medium text-white/30">
                  {isUrl
                    ? 'Paste the full address if you have it. We never visit it.'
                    : 'Tip: press Ctrl/⌘ + Enter to scan.'}
                </p>
                <span className={cn('font-mono text-[10px]', input.length > (isUrl ? 2048 : MAX) * 0.9 ? 'text-blood-400' : 'text-white/30')}>
                  {input.length.toLocaleString()} / {(isUrl ? 2048 : MAX).toLocaleString()}
                </span>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-2xl border border-blood-500/30 bg-blood-500/10 px-4 py-3 text-sm text-blood-300"
                >
                  <span aria-hidden="true">⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                <button type="submit" disabled={!input.trim() || isScanning} className="btn-primary flex-1 sm:flex-none">
                  {isScanning ? (
                    <>
                      <span className="inline-flex items-center gap-1" aria-hidden="true">
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-midnight-950 [animation-delay:-0.2s]" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-midnight-950 [animation-delay:-0.1s]" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-midnight-950" />
                      </span>
                      Summoning…
                    </>
                  ) : (
                    <>
                      <GhostMark className="h-4 w-4" />
                      Scan for threats
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onInputChange('')}
                  disabled={isScanning || !input}
                  className="btn-secondary px-5 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          {isScanning && (
            <div className="pointer-events-none absolute inset-0 z-20 grid place-items-center overflow-hidden rounded-3xl bg-midnight-950/55 backdrop-blur-[2px]">
              <div className="flex flex-col items-center gap-3">
                <div className="relative">
                  <span className="absolute inset-0 rounded-full bg-pumpkin-500/30 blur-xl animate-glow-pulse" />
                  <GhostMark className="relative h-14 w-14 animate-ghost" />
                </div>
                <p className="font-display text-2xl tracking-wide text-bone">Listening to the other side…</p>
                <div className="flex gap-1.5">
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-pumpkin-400"
                      style={{ animationDelay: `${dot * 150}ms` }}
                    />
                  ))}
                </div>
              </div>
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-pumpkin-500/20 to-transparent animate-sweep" />
            </div>
          )}
        </form>

        <aside className="panel panel-3d h-fit p-5">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/40">
            Haunted examples
          </p>
          <p className="mt-1.5 text-xs leading-5 text-white/45">
            Tap a sample to load it into the scanner. All samples are fictional.
          </p>
          <div className="mt-4 space-y-2">
            {SAMPLES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSample(sample.id)}
                disabled={isScanning}
                className="tilt-card group flex w-full items-center gap-3 rounded-xl border border-white/[0.07] bg-midnight-900/50 px-3 py-2.5 text-left transition hover:border-pumpkin-500/30 hover:bg-pumpkin-500/[0.06] disabled:opacity-50"
              >
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/5 text-sm transition group-hover:bg-pumpkin-500/15"
                >
                  {sample.emoji}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-bone/85">{sample.label}</span>
                  <span className="block text-[10px] uppercase tracking-wider text-white/30">
                    {sample.kind === 'url' ? 'Link sample' : 'Message sample'}
                  </span>
                </span>
                <span className="ml-auto text-white/20 transition group-hover:text-pumpkin-400" aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-toxic-500/20 bg-toxic-500/[0.05] p-3">
            <p className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-toxic-300">
              <span aria-hidden="true">🛡️</span> Safe scanning
            </p>
            <p className="mt-1.5 text-[11px] leading-4 text-white/45">
              Links are inspected as text only — never fetched. Never paste live passwords, OTPs, or
              card numbers.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
