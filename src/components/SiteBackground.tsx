import { Bat } from './GhostArt';

export function SiteBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-midnight-950" />
      <div className="absolute inset-0 bg-stars opacity-70" />
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-70" />

      <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-witch-600/25 blur-[130px] animate-fog" />
      <div
        className="absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-pumpkin-600/20 blur-[120px] animate-fog"
        style={{ animationDelay: '-8s' }}
      />
      <div
        className="absolute bottom-[-10rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-witch-600/15 blur-[140px] animate-fog"
        style={{ animationDelay: '-14s' }}
      />

      <div className="absolute inset-x-0 top-[24rem] h-64 bg-gradient-to-b from-transparent via-witch-600/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-midnight-950 via-midnight-950/70 to-transparent" />

      <Bat className="absolute left-0 top-24 w-14 text-black/70 animate-bat" />
      <Bat
        className="absolute left-0 top-64 w-10 text-[#1a0b2e] animate-bat"
        style={{ animationDelay: '-7s', animationDuration: '24s' }}
      />
      <Bat
        className="absolute left-0 top-[34rem] w-12 text-black/50 animate-bat"
        style={{ animationDelay: '-13s', animationDuration: '30s' }}
      />
    </div>
  );
}
