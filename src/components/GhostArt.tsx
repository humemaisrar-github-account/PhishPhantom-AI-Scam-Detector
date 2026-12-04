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
      aria-label="A friendly white ghost in a purple witch hat holding a glowing jack-o'-lantern"
    >
      <defs>
        <linearGradient id="hero-ghost-body" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.38" stopColor="#faf8ff" />
          <stop offset="0.76" stopColor="#e9e0f6" />
          <stop offset="1" stopColor="#c5b3df" />
        </linearGradient>
        <linearGradient id="hero-ghost-shadow" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="0.58" stopColor="#b6a0d4" stopOpacity="0.02" />
          <stop offset="1" stopColor="#715695" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="hero-ghost-hat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#51298a" />
          <stop offset="0.55" stopColor="#26123f" />
          <stop offset="1" stopColor="#12091f" />
        </linearGradient>
        <radialGradient id="hero-ghost-eye" cx="0.3" cy="0.22" r="0.9">
          <stop offset="0" stopColor="#3b2457" />
          <stop offset="1" stopColor="#10091b" />
        </radialGradient>
        <radialGradient id="hero-ghost-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#a855f7" stopOpacity="0.55" />
          <stop offset="0.6" stopColor="#7c3aed" stopOpacity="0.16" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hero-pumpkin-body" cx="0.34" cy="0.26" r="0.82">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="0.24" stopColor="#ffb347" />
          <stop offset="0.55" stopColor="#f9780f" />
          <stop offset="0.82" stopColor="#c94e04" />
          <stop offset="1" stopColor="#8a2f01" />
        </radialGradient>
        <linearGradient id="hero-pumpkin-stem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b7e77f" />
          <stop offset="0.45" stopColor="#6fae3c" />
          <stop offset="1" stopColor="#2f5e1a" />
        </linearGradient>
        <radialGradient id="hero-pumpkin-face" cx="0.5" cy="0.42" r="0.62">
          <stop offset="0" stopColor="#ffe6a8" />
          <stop offset="0.5" stopColor="#ff9f1c" />
          <stop offset="1" stopColor="#7a2a00" />
        </radialGradient>
        <radialGradient id="hero-pumpkin-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ff7a18" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#ff7a18" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ff7a18" stopOpacity="0" />
        </radialGradient>
        <filter id="hero-pumpkin-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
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
          d="M170 44c-58 0-94 43-94 108v126c0 13 13 19 23 11l21-16 20 17c8 7 19 7 27 0l19-16 19 16c8 7 19 7 27 0l20-17 21 16c10 8 23 2 23-11V152c0-65-36-108-94-108Z"
          fill="url(#hero-ghost-shadow)"
        />
        <path
          d="M91 127c-8 28-9 61-5 88"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.58"
        />
        <path
          d="M247 119c9 24 12 52 9 77"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.28"
        />
        <path
          d="M117 236c-4 14-3 29 2 42M220 236c5 13 6 25 3 37M146 269c8 5 17 6 25 3"
          fill="none"
          stroke="#9378b7"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.2"
        />

        <g transform="rotate(-7 170 49)">
          <path
            d="M143 52 159 14c8 17 21 24 47 28l3 11c-17-4-48-2-66 3Z"
            fill="url(#hero-ghost-hat)"
            stroke="#7142a5"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M149 43c16-5 38-3 54 1l2 7c-17-5-38-5-59 0Z"
            fill="#f9780f"
          />
          <path
            d="M128 54c21-13 65-13 85 1-21 11-63 12-85-1Z"
            fill="#1a0d2b"
            stroke="#7142a5"
            strokeWidth="2"
          />
          <rect x="190" y="44" width="7" height="6" rx="1" fill="#ffd27a" />
          <rect x="192" y="45.5" width="3" height="3" rx="0.5" fill="#3a1c53" />
          <path
            d="M139 55c19-7 49-7 68-1"
            fill="none"
            stroke="#bd9cdb"
            strokeWidth="1.5"
            strokeDasharray="2 4"
            opacity="0.55"
          />
        </g>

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

        <path
          className="hero-ghost-lid"
          d="M125 158c7 7 17 7 24 0m42 0c7 7 17 7 24 0"
          fill="none"
          stroke="#7d649b"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g className="hero-ghost-blink">
          <ellipse cx="137" cy="158" rx="12" ry="16" fill="url(#hero-ghost-eye)" />
          <ellipse cx="203" cy="158" rx="12" ry="16" fill="url(#hero-ghost-eye)" />
          <circle cx="138" cy="163" r="3" fill="#c084fc" opacity="0.9" />
          <circle cx="204" cy="163" r="3" fill="#c084fc" opacity="0.9" />
          <circle cx="141" cy="152" r="4" fill="#ffffff" opacity="0.9" />
          <circle cx="207" cy="152" r="4" fill="#ffffff" opacity="0.9" />
        </g>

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

      <g transform="translate(204 258) rotate(6)">
        <ellipse cx="38" cy="46" rx="54" ry="50" fill="url(#hero-pumpkin-halo)" />
        <ellipse cx="38" cy="80" rx="27" ry="4.5" fill="#1a0b2e" opacity="0.4" />

        <path
          d="M38 11c20 0 34 13 34 35s-14 35-34 35S4 68 4 46 18 11 38 11Z"
          fill="url(#hero-pumpkin-body)"
        />

        <path
          d="M24 14c-5 9-6 22-3 34 3 12 3 22-1 32"
          stroke="#9c3b02"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />
        <path
          d="M38 11c-4 9-5 22-4 35 1 13 1 25 2 35"
          stroke="#a63a02"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.35"
        />
        <path
          d="M52 14c5 9 6 22 3 34-3 12-3 22 1 32"
          stroke="#9c3b02"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />

        <path
          d="M15 33c-2 7-2 14 0 20"
          stroke="#ffd99a"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
        <path
          d="M29 20c-1 5-1 10 0 14"
          stroke="#ffe3b0"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.35"
        />
        <ellipse
          cx="20"
          cy="24"
          rx="3.2"
          ry="5"
          fill="#ffe3b0"
          opacity="0.3"
          transform="rotate(-22 20 24)"
        />

        <path
          d="M37 13c-1.5-5 0-10 4-13 1.5 1.5 2.2 3.2 2.2 5.2 2-1.8 4.4-2.8 7-2.8-.2 3.4-1.8 6.2-4.6 8.2-2.2 1.6-5.4 2.6-8.6 2.4Z"
          fill="url(#hero-pumpkin-stem)"
        />
        <path
          d="M39 11c0-3 .8-6 2.6-8.2"
          stroke="#d5f5a6"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <path
          d="M44 6c1.6-.6 3.2-.8 4.8-.6"
          stroke="#2f5e1a"
          strokeWidth="1.1"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />

        <path
          d="M49 5c3.4-1.8 6.6-1 8 1.6 1.2 2.2.2 4.6-2.2 5.2 1.8-1.8 1.2-3.8-.6-4.4-1.8-.6-3.6.2-5 1.6"
          fill="none"
          stroke="#6fae3c"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M55 1.4c2.8-1.4 5.6-.8 7.4 1.2-2.5 1.6-5.2 1.1-7.4-1.2Z"
          fill="#8ecf5a"
        />

        <g filter="url(#hero-pumpkin-glow)" fill="url(#hero-pumpkin-face)">
          <path d="M15 41 27 30l1 14-13-3Z" />
          <path d="M61 41 49 30l-1 14 13-3Z" />
          <path d="M39 47l-4.5 9h9L39 47Z" />
          <path d="M22 58c4 6 10 9 16 9s12-3 16-9c-6 2.5-10.5 3.5-16 3.5S28 60.5 22 58Z" />
        </g>

        <g fill="#331500">
          <path d="M17 41.5 27 32l.7 10.5-10.7-1Z" />
          <path d="M59 41.5 49 32l-.7 10.5 10.7-1Z" />
          <path d="M39 49l-3.2 6.5h6.4L39 49Z" />
          <path d="M24 58.6c4 4.6 9 6.9 14 6.9s10-2.3 14-6.9c-5 2-9.2 2.9-14 2.9s-9-.9-14-2.9Z" />
        </g>

        <g stroke="#ffc078" strokeWidth="1.2" strokeLinecap="round" opacity="0.85">
          <path d="M31 60v4.2M38 60.6v5.4M45 60v4.2" />
        </g>
        <path
          d="M33.5 63.5c1.4 1 3 1.5 4.5 1.5s3.1-.5 4.5-1.5"
          stroke="#ff7a18"
          strokeWidth="1.1"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />

        <g
          stroke="#ffd99a"
          strokeWidth="1.1"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        >
          <path d="M17 40.5 27 31.5" />
          <path d="M59 40.5 49 31.5" />
          <path d="M22.5 58.5c4 3.8 9 5.8 16.5 5.8" />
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
