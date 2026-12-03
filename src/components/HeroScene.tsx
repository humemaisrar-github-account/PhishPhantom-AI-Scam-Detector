'use client';

import { LEVEL_META } from '@/lib/risk';
import type { ScanResult } from '@/lib/types';
import { cn } from '@/lib/utils';
import { KiroGhost } from './GhostArt';

interface HeroSceneProps {
  totalScans: number;
  threatsFound: number;
  aiConfigured: boolean;
  latest?: ScanResult;
}

const RADAR_BLIPS = [
  {
    top: '23%',
    left: '69%',
    delay: '0s',
    dot: 'bg-pumpkin-400',
    ping: 'bg-pumpkin-400/50',
  },
  {
    top: '61%',
    left: '19%',
    delay: '1.2s',
    dot: 'bg-witch-400',
    ping: 'bg-witch-400/50',
  },
  {
    top: '75%',
    left: '74%',
    delay: '2.3s',
    dot: 'bg-toxic-400',
    ping: 'bg-toxic-400/50',
  },
];

export function HeroScene({ totalScans, threatsFound, aiConfigured, latest }: HeroSceneProps) {
  const latestMeta = latest ? LEVEL_META[latest.level] : null;
  const threatLabel = threatsFound > 0 ? `${threatsFound} banished` : 'all clear';

  return (
    <div className="relative mx-auto w-full max-w-[500px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle_at_50%_44%,rgba(168,85,247,0.24),transparent_64%)] blur-2xl"
      />

      <div className="relative z-20 mb-1 flex items-center justify-between gap-2 px-1">
        <span className="inline-flex items-center gap-2 rounded-full border border-witch-500/25 bg-midnight-900/70 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.18em] text-witch-300 backdrop-blur">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-toxic-400 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-toxic-400" />
          </span>
          Séance feed live
        </span>
        <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white/45 sm:inline-flex">
          <span className="h-1 w-1 rounded-full bg-pumpkin-400" />
          ghost-os v2.6
        </span>
      </div>

      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <span className="absolute left-1 top-1 h-8 w-8 rounded-tl-2xl border-l border-t border-pumpkin-500/25" />
          <span className="absolute right-1 top-1 h-8 w-8 rounded-tr-2xl border-r border-t border-pumpkin-500/25" />
          <span className="absolute bottom-1 left-1 h-8 w-8 rounded-bl-2xl border-b border-l border-witch-500/25" />
          <span className="absolute bottom-1 right-1 h-8 w-8 rounded-br-2xl border-b border-r border-witch-500/25" />
        </div>

        <div className="relative mx-auto aspect-[1/1.05] w-full">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[43%] h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.3),transparent_68%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-[7%] left-1/2 h-[8%] w-[60%] -translate-x-1/2 rounded-[100%] bg-witch-600/35 blur-xl"
          />

          <div className="absolute left-1/2 top-[43%] aspect-square w-[94%] -translate-x-1/2 -translate-y-1/2">
            <div className="absolute inset-0 rounded-full border border-witch-500/25" />
            <div className="absolute inset-[10%] rounded-full border border-white/[0.06]" />
            <div className="absolute inset-[24%] rounded-full border border-dashed border-pumpkin-500/25" />
            <div className="absolute inset-[39%] rounded-full border border-white/[0.05]" />
            <div className="radar-ticks absolute inset-0 rounded-full" />
            <div className="radar-sweep absolute inset-[4%] rounded-full" />

            <div className="absolute left-1/2 top-[5%] h-[90%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
            <div className="absolute left-[5%] top-1/2 h-px w-[90%] -translate-y-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {RADAR_BLIPS.map((blip) => (
              <span
                key={`${blip.top}-${blip.left}`}
                className="absolute z-10 flex h-2 w-2 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                style={{ top: blip.top, left: blip.left }}
              >
                <span
                  className={cn('absolute h-full w-full animate-ping rounded-full', blip.ping)}
                  style={{ animationDelay: blip.delay }}
                />
                <span className={cn('relative h-1.5 w-1.5 rounded-full', blip.dot)} />
              </span>
            ))}
          </div>

          <div className="absolute left-1/2 top-[43%] aspect-square w-[106%] -translate-x-1/2 -translate-y-1/2">
            <div className="orbit-ring absolute inset-0">
              <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 text-[11px] text-pumpkin-300/80">
                ✦
              </span>
              <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 text-[9px] text-witch-300/70">
                ◈
              </span>
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 text-[10px] text-toxic-300/60">
                ✧
              </span>
            </div>
          </div>

          <div className="absolute inset-x-[9%] top-[13%] z-10">
            <div className="parallax relative">
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[57%] h-[28%] w-[62%] -translate-x-1/2 rounded-full bg-pumpkin-500/10 blur-2xl"
              />
              <KiroGhost className="relative z-10 w-full animate-ghost drop-shadow-[0_30px_60px_rgba(124,58,237,0.4)]" />
              <div
                aria-hidden="true"
                className="scan-beam pointer-events-none absolute inset-x-[7%] h-14 bg-gradient-to-b from-transparent via-toxic-400/20 to-transparent"
              />
            </div>
          </div>

          {latest && latestMeta ? (
            <div className="tilt-card absolute left-0 top-[15%] z-20 w-[9.5rem] rounded-2xl border border-white/10 bg-midnight-900/85 p-3 shadow-2xl backdrop-blur-xl sm:-left-3 sm:top-[16%] sm:w-44">
              <p className="text-[8px] font-extrabold uppercase tracking-[0.2em] text-white/40">
                Last whisper
              </p>
              <p className="mt-1.5 line-clamp-2 text-[11px] font-semibold leading-4 text-bone/90">
                {latest.preview}
              </p>
              <div className="mt-2.5 flex items-center justify-between">
                <span
                  className={cn(
                    'severity-chip',
                    latestMeta.bg,
                    latestMeta.text,
                    latestMeta.border,
                  )}
                >
                  {latestMeta.shortLabel}
                </span>
                <span className="font-mono text-[10px] font-semibold text-white/50">
                  {latest.score}/100
                </span>
              </div>
            </div>
          ) : (
            <div className="tilt-card absolute left-0 top-[15%] z-20 w-[9.5rem] rounded-2xl border border-white/10 bg-midnight-900/85 p-3 shadow-2xl backdrop-blur-xl sm:-left-3 sm:top-[16%] sm:w-44">
              <p className="text-[8px] font-extrabold uppercase tracking-[0.2em] text-white/40">
                The crypt is quiet
              </p>
              <p className="mt-1.5 text-[11px] leading-4 text-white/60">
                Feed me a suspicious message and I’ll listen for the lies.
              </p>
            </div>
          )}

          <div className="absolute bottom-[4%] right-0 z-20 w-36 rounded-2xl border border-white/10 bg-midnight-900/85 p-3 shadow-2xl backdrop-blur-xl sm:-right-2 sm:w-40">
            <div className="flex items-center justify-between">
              <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-pumpkin-300/80">
                Threat radar
              </p>
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pumpkin-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-pumpkin-400" />
              </span>
            </div>
            <div className="mt-2 flex h-8 items-end gap-1" aria-hidden="true">
              {[42, 66, 48, 88, 58, 74, 36].map((height, index) => (
                <span
                  key={index}
                  className="radar-bar w-2 rounded-full bg-gradient-to-t from-pumpkin-600/50 to-pumpkin-300"
                  style={{ height: `${height}%`, animationDelay: `${index * 130}ms` }}
                />
              ))}
            </div>
            <p className="mt-2 font-mono text-[10px] font-semibold text-white/55">
              {threatLabel}
            </p>
          </div>

          <div className="absolute bottom-[8%] left-0 z-20 hidden w-36 rounded-2xl border border-white/10 bg-midnight-900/85 p-3 shadow-2xl backdrop-blur-xl sm:-left-3 sm:block">
            <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-white/40">
              Spirit engine
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-bold text-bone/85">
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full animate-glow-pulse',
                  aiConfigured ? 'bg-toxic-400' : 'bg-witch-400',
                )}
              />
              {aiConfigured ? 'Gemini linked' : 'Local séance'}
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/35">
              {aiConfigured ? 'neural oracle' : 'rule rituals'}
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-20 mt-3 flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-midnight-900/70 px-3 py-2 backdrop-blur-xl">
        <span className="flex min-w-0 items-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/40">
          <span className="text-pumpkin-300">◈</span>
          <span className="truncate">Scanner armed</span>
        </span>
        <div className="flex shrink-0 items-center gap-2.5 font-mono text-[10px] text-white/50">
          <span>
            <b className="font-bold text-bone">{totalScans}</b> scans
          </span>
          <span className="h-3 w-px bg-white/10" />
          <span>
            <b className="font-bold text-pumpkin-300">{threatsFound}</b> threats
          </span>
          <span className="h-3 w-px bg-white/10" />
          <span className={aiConfigured ? 'text-toxic-300' : 'text-witch-300'}>
            {aiConfigured ? 'AI' : 'LOCAL'}
          </span>
        </div>
      </div>
    </div>
  );
}
