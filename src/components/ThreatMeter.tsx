'use client';

import { useId } from 'react';
import { LEVEL_META } from '@/lib/risk';
import type { RiskLevel } from '@/lib/types';

interface ThreatMeterProps {
  score: number;
  level: RiskLevel;
  compact?: boolean;
}

const RADIUS = 74;
const CENTER_X = 100;
const CENTER_Y = 100;
const ARC = Math.PI * RADIUS;

export function ThreatMeter({ score, level, compact = false }: ThreatMeterProps) {
  const meta = LEVEL_META[level];
  const gradientId = `threat-gradient-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const clamped = Math.min(100, Math.max(0, score));
  const offset = ARC * (1 - clamped / 100);
  const angle = Math.PI - (clamped / 100) * Math.PI;
  const dotX = CENTER_X + RADIUS * Math.cos(angle);
  const dotY = CENTER_Y - RADIUS * Math.sin(angle);

  return (
    <div className={compact ? 'w-28' : 'w-full max-w-[270px]'}>
      <svg viewBox="0 0 200 148" className="w-full" role="img" aria-label={`Threat score ${clamped} out of 100, ${meta.label}`}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor={meta.hex} />
            <stop offset="0.55" stopColor={meta.hex} />
            <stop offset="1" stopColor="#f4efe6" />
          </linearGradient>
        </defs>

        <path
          d={`M ${CENTER_X - RADIUS} ${CENTER_Y} A ${RADIUS} ${RADIUS} 0 0 1 ${CENTER_X + RADIUS} ${CENTER_Y}`}
          fill="none"
          stroke="#241536"
          strokeWidth="13"
          strokeLinecap="round"
        />

        <path
          d={`M ${CENTER_X - RADIUS} ${CENTER_Y} A ${RADIUS} ${RADIUS} 0 0 1 ${CENTER_X + RADIUS} ${CENTER_Y}`}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="13"
          strokeLinecap="round"
          strokeDasharray={`${ARC} ${ARC}`}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-1000 ease-out"
          style={{ filter: `drop-shadow(0 0 7px ${meta.hex}99)` }}
        />

        <circle
          cx={dotX}
          cy={dotY}
          r="4.5"
          fill="#f4efe6"
          stroke={meta.hex}
          strokeWidth="3"
          style={{ filter: `drop-shadow(0 0 8px ${meta.hex})` }}
          className="transition-all duration-1000 ease-out"
        />

        <text
          x={CENTER_X}
          y={84}
          textAnchor="middle"
          className="fill-bone font-mono text-[38px] font-bold"
          style={{ fontFamily: 'JetBrains Mono, Consolas, monospace' }}
        >
          {clamped}
        </text>
        <text
          x={CENTER_X}
          y={101}
          textAnchor="middle"
          fill="rgba(244,239,230,0.4)"
          style={{ fontSize: 9, letterSpacing: 2 }}
        >
          OUT OF 100
        </text>

        <text x={CENTER_X - RADIUS} y={127} textAnchor="middle" fill="rgba(244,239,230,0.28)" style={{ fontSize: 9 }}>
          0
        </text>
        <text x={CENTER_X + RADIUS} y={127} textAnchor="middle" fill="rgba(244,239,230,0.28)" style={{ fontSize: 9 }}>
          100
        </text>
      </svg>

      <div className="-mt-1 text-center">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] ${meta.bg} ${meta.text} ${meta.border}`}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: meta.hex }} />
          {meta.label}
        </span>
      </div>
    </div>
  );
}
