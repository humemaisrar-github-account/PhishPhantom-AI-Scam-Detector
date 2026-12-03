import { GhostMark } from './GhostArt';

const LINKS = [
  { href: '#scanner', label: 'Ghost Scanner' },
  { href: '#archives', label: 'Haunted Archives' },
  { href: '#survival', label: 'Survival Guide' },
];

const STACK = ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini', 'Supabase', 'Kiro'];

export function SiteFooter() {
  return (
    <footer className="relative mt-8 overflow-hidden border-t border-white/[0.06]">
      <div className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-gradient-to-b from-witch-600/10 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="group inline-flex items-center gap-2.5">
              <span className="relative grid place-items-center">
                <span className="absolute inset-0 rounded-full bg-pumpkin-500/20 blur-lg transition group-hover:bg-pumpkin-500/35" />
                <GhostMark className="relative h-9 w-9" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl tracking-wide text-bone">PhishPhantom</span>
                <span className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-pumpkin-400/80">
                  AI Scam Detector
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/45">
              Don’t trust the unknown. Detect the threat. A haunted second opinion for phishing
              messages, suspicious links, and digital trickery.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {STACK.map((item) => (
                <span key={item} className="chip normal-case tracking-normal text-white/45">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/35">Wander</p>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-white/50 transition hover:text-pumpkin-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/35">
              A small warning
            </p>
            <p className="mt-4 text-xs leading-5 text-white/40">
              PhishPhantom is a heuristic assistant, not a guarantee. It never opens submitted links
              and cannot see inside images, QR codes, or attachments. Always verify through an
              official channel before you act.
            </p>
            <p className="mt-3 text-xs leading-5 text-white/40">
              Developed by Humema for the Kiroween hackathon. Use responsibly. 🎃
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 sm:flex-row">
          <p className="text-[11px] text-white/30">
            © {new Date().getFullYear()} PhishPhantom. All ghosts reserved.
          </p>
          <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/25">
            <span className="h-1.5 w-1.5 rounded-full bg-toxic-400" />
            No links were harmed in the making of this scan
          </p>
        </div>
      </div>
    </footer>
  );
}
