'use client';

import { useRef, type PointerEvent } from 'react';
import type { ScanResult } from '@/lib/types';
import { HeroScene } from './HeroScene';

interface HeroProps {
  totalScans: number;
  threatsFound: number;
  aiConfigured: boolean;
  latest?: ScanResult;
  onStart: () => void;
}

export function Hero({ totalScans, threatsFound, aiConfigured, latest, onStart }: HeroProps) {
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

        <HeroScene
          totalScans={totalScans}
          threatsFound={threatsFound}
          aiConfigured={aiConfigured}
          latest={latest}
        />
      </div>
    </section>
  );
}
