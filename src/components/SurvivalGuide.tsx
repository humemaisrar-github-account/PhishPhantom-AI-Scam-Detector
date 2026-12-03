import { cn } from '@/lib/utils';

interface Tip {
  emoji: string;
  title: string;
  body: string;
  accent: string;
  border: string;
}

const TIPS: Tip[] = [
  {
    emoji: '🧯',
    title: 'Pause the panic',
    body: 'Urgency is the oldest trick in the book. “Act now”, “last warning”, and “within 24 hours” exist to stop you from thinking. Slow down — a real institution will still be there in ten minutes.',
    accent: 'text-pumpkin-300',
    border: 'hover:border-pumpkin-500/40',
  },
  {
    emoji: '🚪',
    title: 'Use a door you opened',
    body: 'Never verify through the link or number in the message. Open the official app, type the known web address yourself, or call the number printed on your card. The message is the suspect, not the source of truth.',
    accent: 'text-witch-300',
    border: 'hover:border-witch-500/40',
  },
  {
    emoji: '🔐',
    title: 'Codes never leave your screen',
    body: 'No bank, courier, or platform needs your OTP, PIN, password, CVV, or recovery phrase. Anyone who asks is stealing. Read the code aloud to no one — not even “support”.',
    accent: 'text-toxic-300',
    border: 'hover:border-toxic-500/40',
  },
  {
    emoji: '🎭',
    title: 'Check who is really talking',
    body: 'Display names are costumes. Look at the actual email address, the sender number, and the real domain after the last dot. Watch for lookalikes such as paypa1.com, micros0ft.net, and hbl-secure.xyz.',
    accent: 'text-pumpkin-300',
    border: 'hover:border-pumpkin-500/40',
  },
  {
    emoji: '💸',
    title: 'Keep money reversible',
    body: 'Gift cards, crypto, wire transfers, and payment apps are scammer favourites because they are hard to reverse. A “fee” to release a prize, parcel, or refund is always a loss, never a gain.',
    accent: 'text-blood-300',
    border: 'hover:border-blood-500/40',
  },
  {
    emoji: '🗣️',
    title: 'Break the spell out loud',
    body: 'Scams depend on silence and embarrassment. Tell a friend, family member, or colleague before you pay or click. Saying it out loud often exposes the trick faster than any tool.',
    accent: 'text-witch-300',
    border: 'hover:border-witch-500/40',
  },
];

const RECOVERY = [
  'Disconnect and stop responding — do not send more money or codes.',
  'From a different device, change the passwords for the affected accounts.',
  'Call your bank or payment provider immediately and ask them to freeze or reverse the transfer.',
  'Enable two-factor authentication and review recent login sessions.',
  'Report the message to the platform and your local cybercrime authority.',
];

export function SurvivalGuide() {
  return (
    <section
      id="survival"
      className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="max-w-2xl">
        <span className="eyebrow">
          <span aria-hidden="true">📜</span> Survival guide
        </span>
        <h2 className="section-title mt-4">Rules for the haunted timeline</h2>
        <p className="section-sub">
          Scanners are a second opinion, not a shield. These six habits keep you alive when the
          message looks convincing and the clock is screaming.
        </p>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TIPS.map((tip, index) => (
          <article
            key={tip.title}
            className={cn(
              'panel tilt-card group relative overflow-hidden p-5 transition duration-300',
              tip.border,
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-xl transition group-hover:scale-105"
              >
                {tip.emoji}
              </span>
              <span className="font-mono text-[10px] font-bold text-white/20">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className={cn('mt-4 text-sm font-extrabold', tip.accent)}>{tip.title}</h3>
            <p className="mt-2 text-xs leading-5 text-white/50">{tip.body}</p>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        <div className="panel panel-3d relative overflow-hidden p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-pumpkin-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-witch-500/10 blur-3xl" />

          <div className="relative flex items-center gap-2">
            <span aria-hidden="true" className="text-xl">
              🚨
            </span>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-blood-300">
              If you already clicked
            </h3>
          </div>
          <p className="relative mt-3 max-w-xl text-sm leading-6 text-white/55">
            Don’t panic and don’t hide it. Speed matters more than embarrassment. Work through this
            checklist in order.
          </p>

          <ol className="relative mt-5 space-y-3">
            {RECOVERY.map((step, index) => (
              <li key={step} className="flex gap-3 text-sm leading-6 text-white/70">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-blood-500/30 bg-blood-500/10 font-mono text-[10px] font-bold text-blood-300">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="tilt-card relative overflow-hidden rounded-3xl border border-pumpkin-500/25 bg-gradient-to-br from-pumpkin-500/[0.14] via-midnight-900/60 to-witch-600/[0.12] p-6 shadow-[0_26px_70px_rgba(0,0,0,0.55)] sm:p-8">
          <div className="pointer-events-none absolute inset-0 bg-stars opacity-30" />
          <div className="relative flex h-full flex-col justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pumpkin-500/30 bg-midnight-950/40 px-3 py-1 text-[9px] font-extrabold uppercase tracking-[0.2em] text-pumpkin-300">
                <span className="h-1.5 w-1.5 rounded-full bg-pumpkin-400 animate-glow-pulse" />
                The oldest rule
              </span>
              <p className="mt-5 font-horror text-[2.35rem] leading-[1.15] text-bone sm:text-[3.15rem]">
                When in doubt,
                <span className="mt-1 block text-gradient text-glow">don’t click.</span>
              </p>
              <p className="mt-4 text-sm leading-6 text-white/55">
                There is no prize, refund, or account alert worth your savings or identity. Close the
                message, open the official app, and let the Phantom scan it first.
              </p>
            </div>

            <a href="#scanner" className="btn-primary relative w-full">
              <span aria-hidden="true">👻</span> Scan something suspicious
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
