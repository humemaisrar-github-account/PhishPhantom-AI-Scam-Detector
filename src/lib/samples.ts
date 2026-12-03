import type { ScanKind } from './types';

export interface Sample {
  id: string;
  label: string;
  emoji: string;
  kind: ScanKind;
  content: string;
}

export const SAMPLES: Sample[] = [
  {
    id: 'bank-scare',
    label: 'Bank scare',
    emoji: '🏦',
    kind: 'message',
    content:
      'URGENT: Your HBL account has been suspended for unusual activity. Verify your identity within 24 hours at http://hbl-secure-login.xyz/verify or your account will be permanently closed. Reply with your OTP and PIN to restore access.',
  },
  {
    id: 'prize-lure',
    label: 'Prize lure',
    emoji: '🎁',
    kind: 'message',
    content:
      'Congratulations!!! You have won Rs 50,000 in the Independence Day giveaway. Claim your cash prize now at bit.ly/free-prize-2026 — offer expires today!!! Send a gift card to release the funds.',
  },
  {
    id: 'safe-note',
    label: 'Safe note',
    emoji: '📚',
    kind: 'message',
    content:
      'Hey, are we still meeting at the library at 5? I will bring the notes from today’s class. Let me know if you want me to grab coffee on the way.',
  },
  {
    id: 'paypal-twin',
    label: 'Fake PayPal',
    emoji: '🪞',
    kind: 'url',
    content: 'http://paypa1-verify.xyz/login?account=confirm&session=8f3a2b',
  },
  {
    id: 'short-link',
    label: 'Shortened link',
    emoji: '✂️',
    kind: 'url',
    content: 'https://bit.ly/3xYzAbC',
  },
  {
    id: 'safe-url',
    label: 'Official site',
    emoji: '🌐',
    kind: 'url',
    content: 'https://www.google.com/search?q=phishing+examples',
  },
];
