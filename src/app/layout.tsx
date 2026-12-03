import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'PhishPhantom — AI Scam Detector',
    template: '%s · PhishPhantom',
  },
  description:
    'A haunted cybersecurity assistant that uncovers phishing links, scam messages, and digital threats before they bite.',
  keywords: [
    'phishing',
    'scam detector',
    'AI security',
    'phishing link checker',
    'scam message checker',
    'Kiroween',
  ],
  applicationName: 'PhishPhantom',
  authors: [{ name: 'PhishPhantom' }],
  openGraph: {
    title: 'PhishPhantom — AI Scam Detector',
    description: 'Don’t trust the unknown. Detect the threat.',
    type: 'website',
    siteName: 'PhishPhantom',
  },
  twitter: {
    card: 'summary',
    title: 'PhishPhantom — AI Scam Detector',
    description: 'Don’t trust the unknown. Detect the threat.',
  },
  icons: {
    icon: '/icon.svg',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#05020a',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
