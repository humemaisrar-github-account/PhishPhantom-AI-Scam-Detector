import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';

export function GhostMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn('h-9 w-9', className)}
      role="img"
      aria-label="PhishPhantom ghost"
    >
      <defs>
        <linearGradient id="ghost-mark-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffc078" />
          <stop offset="0.55" stopColor="#ff7a18" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <path
        d="M32 9c-10.5 0-17 7.3-17 17.5V47c0 2.2 2.4 3.4 4.2 2l4.2-3.3 4.3 3.4c1.4 1.1 3.4 1.1 4.8 0l4.5-3.5 4.5 3.5c1.4 1.1 3.4 1.1 4.8 0l4.3-3.4 4.2 3.3C54.6 50.4 57 49.2 57 47V26.5C57 16.3 50.5 9 40 9h-8Z"
        fill="url(#ghost-mark-gradient)"
      />
      <ellipse cx="25.5" cy="28" rx="2.7" ry="3.6" fill="#0a0514" />
      <ellipse cx="38.5" cy="28" rx="2.7" ry="3.6" fill="#0a0514" />
      <path
        d="M28 36.5c2.2 2.1 5.8 2.1 8 0"
        stroke="#0a0514"
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function KiroGhost({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 340 360"
      className={cn('h-auto w-full', className)}
      role="img"
      aria-label="A friendly white ghost holding a glowing jack-o'-lantern"
    >
      <defs>
        <linearGradient id="hero-ghost-body" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#f5edff" />
          <stop offset="1" stopColor="#d8c4f8" />
        </linearGradient>
        <radialGradient id="hero-ghost-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#a855f7" stopOpacity="0.55" />
          <stop offset="0.6" stopColor="#7c3aed" stopOpacity="0.16" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-pumpkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffb347" />
          <stop offset="0.5" stopColor="#ff7a18" />
          <stop offset="1" stopColor="#d94f04" />
        </linearGradient>
        <filter id="hero-pumpkin-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="170" cy="180" rx="158" ry="168" fill="url(#hero-ghost-glow)" />

      <g transform="translate(0 8)">
        <path
          d="M170 44c-58 0-94 43-94 108v126c0 13 13 19 23 11l21-16 20 17c8 7 19 7 27 0l19-16 19 16c8 7 19 7 27 0l20-17 21 16c10 8 23 2 23-11V152c0-65-36-108-94-108Z"
          fill="url(#hero-ghost-body)"
          stroke="#ede2ff"
          strokeWidth="2"
        />

        <path
          d="M76 208c-18 6-27 20-23 36 4 13 16 19 29 15"
          fill="url(#hero-ghost-body)"
          stroke="#ede2ff"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M264 208c18 6 27 20 23 36-4 13-16 19-29 15"
          fill="url(#hero-ghost-body)"
          stroke="#ede2ff"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <ellipse cx="137" cy="158" rx="12" ry="16" fill="#150a26" />
        <ellipse cx="203" cy="158" rx="12" ry="16" fill="#150a26" />
        <circle cx="141" cy="152" r="4" fill="#ffffff" opacity="0.9" />
        <circle cx="207" cy="152" r="4" fill="#ffffff" opacity="0.9" />

        <ellipse cx="107" cy="190" rx="17" ry="9" fill="#ff7a18" opacity="0.22" />
        <ellipse cx="233" cy="190" rx="17" ry="9" fill="#a855f7" opacity="0.22" />

        <path
          d="M151 193c6 8 32 8 38 0"
          stroke="#2b1745"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M160 199c3 3 7 4 10 4s7-1 10-4"
          fill="#ff7a18"
          opacity="0.55"
        />

        <path
          d="M118 106c10-13 25-20 42-22"
          stroke="#ffffff"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>

      <g transform="translate(208 262) rotate(6)">
        <ellipse cx="38" cy="46" rx="38" ry="32" fill="url(#hero-pumpkin)" />
        <ellipse cx="20" cy="46" rx="18" ry="30" fill="#ff9f1c" opacity="0.55" />
        <ellipse cx="56" cy="46" rx="18" ry="30" fill="#e85d04" opacity="0.6" />
        <path
          d="M33 17c0-7 6-11 11-11 1 5-2 9-5 12"
          stroke="#5eea3a"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <g filter="url(#hero-pumpkin-glow)" fill="#2a1200">
          <path d="M18 40l12-9 12 9-12 4-12-4Z" />
          <path d="M44 40l12-9 12 9-12 4-12-4Z" />
          <path d="M26 58c4 6 8 8 12 8s8-2 12-8c-5 2-19 2-24 0Z" />
          <path d="M37 58l2 5 2-5h-4Z" fill="#ffc078" />
        </g>
      </g>

      <g fill="#ffc078">
        <path d="M52 96l3.5 9 9 3.5-9 3.5-3.5 9-3.5-9-9-3.5 9-3.5 3.5-9Z" opacity="0.9" />
        <path d="M292 144l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5 2.5-6.5Z" opacity="0.75" />
        <circle cx="290" cy="86" r="3" opacity="0.6" />
        <circle cx="38" cy="222" r="2.5" opacity="0.55" />
      </g>
    </svg>
  );
}

export function Pumpkin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={cn('h-auto w-24', className)} aria-hidden="true">
      <defs>
        <linearGradient id="mini-pumpkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffb347" />
          <stop offset="1" stopColor="#e85d04" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="72" rx="44" ry="36" fill="url(#mini-pumpkin)" />
      <ellipse cx="34" cy="72" rx="18" ry="32" fill="#ff9f1c" opacity="0.5" />
      <ellipse cx="86" cy="72" rx="18" ry="32" fill="#d94f04" opacity="0.5" />
      <path
        d="M54 38c0-8 7-12 13-12 1 6-3 10-6 13"
        stroke="#5eea3a"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M32 66l13-9 13 9-13 4-13-4Z" fill="#2a1200" />
      <path d="M62 66l13-9 13 9-13 4-13-4Z" fill="#2a1200" />
      <path d="M42 84c5 7 9 9 18 9s13-2 18-9c-8 3-28 3-36 0Z" fill="#2a1200" />
    </svg>
  );
}

export function Bat({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 120 46" className={cn('h-auto w-16', className)} style={style} aria-hidden="true">
      <path
        d="M60 21c7-7 14-10 21-10 10 0 19 5 29 12-3 9-12 15-22 15-6 0-11-2-15-6l-6 6-7-6-7 6-6-6c-4 4-9 6-15 6-10 0-19-6-22-15 10-7 19-12 29-12 7 0 14 3 21 10Z"
        fill="currentColor"
      />
      <path d="M58 17l2-8 2 8 3-4-1 7" fill="currentColor" />
    </svg>
  );
}

export function Cobweb({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={cn('h-auto w-40', className)} aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="1.2" opacity="0.5">
        <path d="M0 0h220" />
        <path d="M0 0v220" />
        <path d="M0 0l220 220" />
        <path d="M0 0l156 220" />
        <path d="M0 0l220 156" />
        <path d="M42 0c0 23 19 42 42 42S126 23 126 0" />
        <path d="M88 0c0 49 39 88 88 88s88-39 88-88" />
        <path d="M134 0c0 74 60 134 134 134" />
      </g>
    </svg>
  );
}
