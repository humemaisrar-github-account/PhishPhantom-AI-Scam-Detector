'use client';

import { useRef, type PointerEvent } from 'react';
import type { ScanResult } from '@/lib/types';
import { LEVEL_META } from '@/lib/risk';
import { cn } from '@/lib/utils';
import { KiroGhost } from './GhostArt';

interface HeroProps {
  totalScans: number;
  threatsFound: number;
  aiConfigured: boolean;
  latest?: ScanResult;
  onStart: () => void;
}

export function Hero({ totalScans, threatsFound, aiConfigured, latest, onStart }: HeroProps) {
  const latestMeta = latest ? LEVEL_META[latest.level] : null;
  const sceneRef = useRef<HTMLElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const scene = sceneRef.current;
    if (!scene) return;
    const rect = scene.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    scene.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`);
    scene.style.setProperty('--rx', `${(-y * 14).toFixed(2)}deg`);
  }

  function handlePointerLeave() {
    const scene = sceneRef.current;
    if (!scene) return;
    scene.style.setProperty('--rx', '0deg');
    scene.style.setProperty('--ry', '0deg');
  }

  return (
    <section
      id="top"
      ref={sceneRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="scene-3d relative overflow-hidden"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 pt-5 sm:gap-10 sm:px-6 sm:pt-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:pb-20 lg:pt-9">
        <div className="relative z-10">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-pumpkin-400 animate-glow-pulse" />
            Kiroween edition · AI scam detection
          </span>

          <h1 className="mt-5 text-[2.5rem] font-black leading-[0.96] tracking-tight sm:text-6xl xl:text-7xl">
            Don’t trust
            <br />
            the unknown.
            <span className="font-creep mt-2 block text-[1.7rem] leading-[1.1] text-gradient text-glow sm:mt-3 sm:text-[3.5rem] xl:text-[4.4rem]">
              Detect the threat.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-white/60 sm:text-lg">
            PhishPhantom is a haunted cybersecurity assistant that sniffs out phishing messages,
            suspicious links, and digital traps before they sink their teeth in.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={onStart} className="btn-primary group">
              <span className="text-base transition group-hover:-translate-y-0.5" aria-hidden="true">
                👻
              </span>
              Summon the scanner
            </button>
            <a href="#survival" className="btn-secondary">
              Read the survival guide
            </a>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            <span className="chip">🔒 Links are never opened</span>
            <span className="chip">🕯️ {aiConfigured ? 'Gemini AI linked' : 'Local rule séance'}</span>
            <span className="chip">🦇 Private by default</span>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3">
            <div className="panel-soft tilt-card p-3.5">
              <dt className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/40">
                Scans banished
              </dt>
              <dd className="mt-1.5 text-2xl font-black text-bone">{totalScans}</dd>
            </div>
            <div className="panel-soft tilt-card p-3.5">
              <dt className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/40">
                Threats found
              </dt>
              <dd className="mt-1.5 text-2xl font-black text-pumpkin-300">{threatsFound}</dd>
            </div>
            <div className="panel-soft tilt-card p-3.5">
              <dt className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/40">
                Engine
              </dt>
              <dd className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-toxic-300">
                <span className="h-1.5 w-1.5 rounded-full bg-toxic-400 animate-glow-pulse" />
                Online
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[470px]">
          <div className="absolute inset-x-6 top-1/2 aspect-square -translate-y-1/2 rounded-full border border-witch-500/20 animate-spin-slow" />
          <div className="absolute inset-x-14 top-1/2 aspect-square -translate-y-1/2 rounded-full border border-dashed border-pumpkin-500/20 animate-spin-slower" />
          <div className="absolute inset-24 top-1/2 aspect-square -translate-y-1/2 rounded-full bg-witch-600/20 blur-2xl" />

          {latest && latestMeta ? (
            <div className="depth-1 absolute -left-2 top-6 z-20 w-44 rounded-2xl border border-white/10 bg-midnight-900/85 p-3 shadow-2xl backdrop-blur-xl sm:-left-6 sm:top-10">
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
            <div className="depth-1 absolute -left-2 top-6 z-20 w-40 rounded-2xl border border-white/10 bg-midnight-900/85 p-3 shadow-2xl backdrop-blur-xl sm:-left-6 sm:top-10">
              <p className="text-[8px] font-extrabold uppercase tracking-[0.2em] text-white/40">
                The crypt is quiet
              </p>
              <p className="mt-1.5 text-[11px] leading-4 text-white/60">
                Feed me a suspicious message and I’ll listen for the lies.
              </p>
            </div>
          )}

          <div className="parallax relative z-10">
            <KiroGhost className="animate-ghost drop-shadow-[0_30px_60px_rgba(124,58,237,0.35)]" />
          </div>

          <div className="depth-2 absolute -right-1 bottom-8 z-20 rounded-2xl border border-white/10 bg-midnight-900/80 px-3 py-2 shadow-2xl backdrop-blur-xl sm:-right-4">
            <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-pumpkin-300/80">
              Threat radar
            </p>
            <p className="font-mono text-[11px] font-semibold text-white/60">
              {threatsFound > 0 ? `${threatsFound} banish${threatsFound === 1 ? '' : 'ed'}` : 'all clear'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
