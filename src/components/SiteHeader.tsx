import { GhostMark } from './GhostArt';

const links = [
  { href: '#scanner', label: 'Ghost Scanner' },
  { href: '#archives', label: 'Haunted Archives' },
  { href: '#survival', label: 'Survival Guide' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-midnight-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="relative grid place-items-center">
            <span className="absolute inset-0 rounded-full bg-pumpkin-500/25 blur-lg transition group-hover:bg-pumpkin-500/45" />
            <GhostMark className="relative h-8 w-8 transition duration-300 group-hover:-translate-y-0.5 sm:h-9 sm:w-9" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.4rem] tracking-wide text-bone sm:text-[1.6rem]">PhishPhantom</span>
            <span className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-pumpkin-400/80">
              AI Scam Detector
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.18em] text-white/40 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-toxic-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-toxic-400" />
            </span>
            Séance live
          </span>
          <a
            href="#scanner"
            className="inline-flex items-center gap-2 rounded-full bg-pumpkin-500 px-3.5 py-2 text-xs font-extrabold text-midnight-950 shadow-glow-pumpkin transition hover:bg-pumpkin-400 sm:px-4"
          >
            Scan now
            <span aria-hidden="true">👻</span>
          </a>
        </div>
      </div>
    </header>
  );
}
