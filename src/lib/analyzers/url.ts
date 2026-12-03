import type { Analysis, Finding, Severity } from '../types';
import { scoreFindings, scoreToLevel, sortFindings, verdictFor } from '../risk';
import { truncate } from '../utils';

const SHORTENERS = new Set([
  'bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'is.gd', 'buff.ly', 'ow.ly',
  'rb.gy', 'cutt.ly', 'shorturl.at', 'tiny.cc', 'rebrand.ly', 't.ly',
  'v.gd', 'clck.ru', 's.id', 'lnk.to',
]);

const SUSPICIOUS_TLDS = new Set([
  'xyz', 'top', 'buzz', 'icu', 'tk', 'ml', 'ga', 'cf', 'gq', 'club', 'work',
  'click', 'link', 'download', 'racing', 'win', 'bid', 'stream', 'loan',
  'review', 'accountant', 'science', 'party', 'faith', 'zip', 'mov', 'rest',
  'cam', 'sbs', 'cyou', 'monster', 'quest', 'lol', 'autos', 'boats', 'gdn',
  'men', 'date', 'diet', 'surf', 'bar', 'quest', 'cfd',
]);

const DYNAMIC_DNS = [
  'duckdns.org', 'no-ip.org', 'no-ip.com', 'hopto.org', 'zapto.org',
  'ngrok.io', 'ngrok.app', 'trycloudflare.com', 'serveo.net', 'localtunnel.me',
];

const FREE_HOSTS = [
  'weebly.com', 'wixsite.com', 'blogspot.com', '000webhostapp.com',
  'github.io', 'netlify.app', 'vercel.app', 'web.app', 'firebaseapp.com',
  'glitch.me', 'repl.co', 'replit.app', 'surge.sh',
];

const MULTI_LEVEL_SUFFIXES = [
  'co.uk', 'org.uk', 'ac.uk', 'com.pk', 'org.pk', 'net.pk', 'gov.pk',
  'edu.pk', 'co.in', 'com.au', 'co.jp', 'co.za', 'com.sg', 'com.tr',
  'com.mx', 'co.nz', 'com.br', 'com.bd', 'com.np', 'com.sa', 'com.ae',
  'com.my', 'com.hk', 'com.tw', 'co.id', 'co.th', 'com.ph', 'com.vn',
];

const OFFICIAL_DOMAINS: Record<string, string[]> = {
  paypal: ['paypal.com', 'paypal.me', 'paypal.co.uk', 'paypal.de', 'paypal.in', 'paypal.com.au'],
  microsoft: ['microsoft.com', 'live.com', 'office.com', 'outlook.com', 'microsoftonline.com'],
  apple: ['apple.com', 'icloud.com'],
  google: ['google.com', 'gmail.com', 'youtube.com', 'googleapis.com', 'google.co.uk', 'google.co.in', 'google.com.pk'],
  amazon: ['amazon.com', 'amazon.co.uk', 'amazon.in', 'amazon.com.pk', 'amazon.de', 'amazon.ae', 'amazon.sa'],
  netflix: ['netflix.com'],
  whatsapp: ['whatsapp.com', 'wa.me'],
  facebook: ['facebook.com', 'fb.com', 'fb.me', 'messenger.com'],
  instagram: ['instagram.com'],
  linkedin: ['linkedin.com', 'lnkd.in'],
  twitter: ['twitter.com', 'x.com', 't.co'],
  tiktok: ['tiktok.com'],
  telegram: ['telegram.org', 't.me'],
  binance: ['binance.com'],
  coinbase: ['coinbase.com'],
  hbl: ['hbl.com', 'hbl.com.pk'],
  ubl: ['ubl.com', 'ubl.com.pk'],
  jazzcash: ['jazzcash.com.pk'],
  easypaisa: ['easypaisa.com.pk'],
};

const TYPOSQUATS: Record<string, string[]> = {
  paypal: ['paypa1', 'paypai', 'paypal-secure', 'paypal-verify', 'pay-pal'],
  microsoft: ['micros0ft', 'rnicrosoft', 'mircosoft', 'microsoft-security', 'microsoft-verify'],
  apple: ['app1e', '@pple', 'apple-id-verify', 'apple-verification', 'apple-support'],
  google: ['g00gle', 'googie', 'google-verify', 'google-security', 'google-account'],
  amazon: ['arnazon', 'amaz0n', 'amazon-security', 'amazon-verify', 'amazon-prime-secure'],
  netflix: ['netfl1x', 'netfliix', 'netflix-billing', 'netflix-verify', 'netflix-secure'],
  whatsapp: ['whatsaap', 'whats-app', 'whatsapp-verify', 'whatsapp-secure'],
  facebook: ['faceb00k', 'facebool', 'facebook-verify', 'facebook-secure', 'fb-verify'],
  instagram: ['instagrarn', 'instagram-verify', 'instagram-secure', 'insta-verify'],
  linkedin: ['1inkedin', 'linkedln', 'linkedin-verify', 'linkedin-secure'],
  hbl: ['hbl-secure', 'hbl-verify', 'hbl-login', 'hbl-account'],
  ubl: ['ubi-secure', 'ubl-verify', 'ubl-login', 'ubl-account'],
  jazzcash: ['jazzcash-secure', 'jazzcash-verify', 'jazz-cash-secure'],
  easypaisa: ['easypaisa-secure', 'easypaisa-verify', 'easy-paisa'],
};

const SCAM_KEYWORDS: Array<{ word: string; severity: Severity; detail: string }> = [
  { word: 'free-money', severity: 'critical', detail: 'A literal free-money lure in the URL — a classic scam hook.' },
  { word: 'prize', severity: 'critical', detail: 'Prize lures are heavily used to push people into fake claim forms.' },
  { word: 'winner', severity: 'critical', detail: '“Winner” pages are a standard phishing and advance-fee bait.' },
  { word: 'lottery', severity: 'critical', detail: 'Lottery domains are almost never legitimate when they appear unprompted.' },
  { word: 'inheritance', severity: 'critical', detail: 'Inheritance lures are a well-known advance-fee fraud pattern.' },
  { word: 'airdrop', severity: 'high', detail: 'Fake crypto airdrops are used to drain wallets.' },
  { word: 'giveaway', severity: 'high', detail: 'Giveaway lures are commonly used to harvest clicks and credentials.' },
  { word: 'claim', severity: 'high', detail: '“Claim” is a common action word in fake reward pages.' },
  { word: 'cash', severity: 'high', detail: 'Cash-related keywords often signal financial bait.' },
  { word: 'million', severity: 'high', detail: 'Promises involving millions are a common scam fantasy.' },
  { word: 'billion', severity: 'high', detail: 'Promises involving billions are a common scam fantasy.' },
  { word: 'urgent', severity: 'medium', detail: 'Urgency in a URL is a social-engineering pressure tactic.' },
  { word: 'suspend', severity: 'high', detail: 'Account-suspension lures are a phishing staple.' },
  { word: 'expire', severity: 'medium', detail: 'Expiry pressure is used to rush victims into clicking.' },
  { word: 'bitcoin', severity: 'high', detail: 'Crypto themes are frequently used in wallet-draining scams.' },
  { word: 'crypto', severity: 'medium', detail: 'Crypto URLs are often used in investment fraud.' },
  { word: 'wallet', severity: 'high', detail: 'Wallet-themed URLs are used to steal seed phrases or credentials.' },
  { word: 'refund', severity: 'medium', detail: 'Fake refund pages are a common way to harvest bank details.' },
  { word: 'invoice', severity: 'medium', detail: 'Invoice lures are used to deliver credential phishing and malware.' },
  { word: 'gift-card', severity: 'high', detail: 'Gift-card payment demands are a hallmark of scams.' },
  { word: 'usdt', severity: 'high', detail: 'USDT-themed URLs are common in crypto payment scams.' },
  { word: 'bomb', severity: 'high', detail: 'Threatening language is used in extortion scams.' },
  { word: 'arrest', severity: 'high', detail: 'Fake arrest threats are used to create panic.' },
];

const SENSITIVE_PATH_WORDS = [
  'login', 'signin', 'verify', 'verification', 'secure', 'account', 'update',
  'password', 'billing', 'payment', 'confirm', 'unlock', 'recover', 'support',
  'helpdesk', 'customer', 'auth', 'session', 'token', 'otp', 'wallet', 'seed',
];

const PRIVATE_IP = /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|0\.)/;

function addFinding(findings: Finding[], finding: Finding): void {
  if (!findings.some((existing) => existing.id === finding.id)) {
    findings.push(finding);
  }
}

function editDistance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const rows = b.length + 1;
  let previous = Array.from({ length: rows }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(current[j - 1] + 1, previous[j] + 1, previous[j - 1] + cost);
    }
    previous = current;
  }
  return previous[b.length];
}

function splitHostname(hostname: string) {
  const labels = hostname.toLowerCase().replace(/\.$/, '').split('.').filter(Boolean);
  const multi = MULTI_LEVEL_SUFFIXES.find(
    (suffix) => hostname.endsWith(`.${suffix}`) || hostname === suffix,
  );
  const suffixLength = multi ? multi.split('.').length : 1;
  const suffix = labels.slice(-suffixLength).join('.');
  const domainIndex = labels.length - suffixLength - 1;
  const domain = domainIndex >= 0 ? labels[domainIndex] : '';
  const subdomain = labels.slice(0, Math.max(0, domainIndex)).join('.');
  return {
    labels,
    domain,
    suffix,
    subdomain,
    root: [domain, suffix].filter(Boolean).join('.'),
  };
}

function extractRawHost(raw: string): string {
  const refanged = raw.trim().replace(/^hxxp/i, 'http');
  const match = refanged.match(/^(?:[a-z][a-z0-9+.-]*:\/\/)?([^/?#]+)/i);
  return (match?.[1] ?? '').replace(/^.*@/, '').toLowerCase();
}

export function normalizeUrl(raw: string): URL | null {
  const cleaned = raw
    .trim()
    .replace(/^['"<(\[]+/, '')
    .replace(/[>'")\]}.,;]+$/, '');
  if (!cleaned || cleaned.length > 2048) return null;

  const refanged = cleaned
    .replace(/^hxxp/i, 'http')
    .replace(/\[\.\]|\(\.\)|\{\.\}/g, '.')
    .replace(/\[:\]/g, ':');

  const candidate = /^[a-z][a-z0-9+.-]*:\/\//i.test(refanged)
    ? refanged
    : `https://${refanged}`;

  try {
    const url = new URL(candidate);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    if (!url.hostname || !url.hostname.includes('.')) return null;
    if (url.hostname.length > 253) return null;
    return url;
  } catch {
    return null;
  }
}

export function analyzeUrl(raw: string): Analysis {
  const input = raw.trim();
  const url = normalizeUrl(input);

  if (!url) {
    const findings: Finding[] = [
      {
        id: 'INVALID_URL',
        severity: 'high',
        title: 'This does not look like a usable link',
        detail:
          'The Phantom could not parse this as an HTTP or HTTPS address. Broken or masked links are worth treating with suspicion.',
        evidence: truncate(input, 120),
      },
    ];
    return {
      kind: 'url',
      input,
      preview: truncate(input),
      score: 35,
      level: 'high',
      verdict: verdictFor('high', 'url'),
      summary: '1 signal surfaced · the address could not be parsed',
      findings,
      linksChecked: 1,
    };
  }

  const findings: Finding[] = [];
  const hostname = url.hostname.toLowerCase().replace(/\.$/, '');
  const rawHost = extractRawHost(input);
  const { domain, suffix, subdomain, root, labels } = splitHostname(hostname);
  const pathAndQuery = `${url.pathname}${url.search}`.toLowerCase();

  if (!url.protocol.startsWith('https')) {
    addFinding(findings, {
      id: 'NO_HTTPS',
      severity: 'low',
      title: 'No HTTPS encryption',
      detail: 'The link uses plain HTTP, so anything entered on the page can travel in the clear.',
      evidence: `Protocol: ${url.protocol}`,
    });
  }

  if (/[\\]|%5c/i.test(input)) {
    addFinding(findings, {
      id: 'URL_BACKSLASH',
      severity: 'high',
      title: 'Backslash obfuscation',
      detail:
        'Backslashes can make a link look like it points to one site while browsers resolve it to another.',
      evidence: truncate(input, 120),
    });
  }

  if (url.username || url.password) {
    addFinding(findings, {
      id: 'CREDENTIALS_IN_URL',
      severity: 'high',
      title: 'Credentials embedded in the link',
      detail:
        'The address includes a username or password section. This is a common trick for disguising the real destination.',
      evidence: `Username: ${url.username ? 'present' : 'none'} · Password: ${url.password ? 'present' : 'none'}`,
    });
  }

  if (url.pathname.includes('@')) {
    addFinding(findings, {
      id: 'AT_IN_PATH',
      severity: 'medium',
      title: 'Obfuscation character in the path',
      detail: 'An @ symbol inside the path can be used to confuse where the link actually leads.',
      evidence: truncate(url.pathname, 120),
    });
  }

  const blockedHost =
    ['localhost', '0.0.0.0', '[::1]', 'metadata.google.internal', '169.254.169.254'].includes(hostname) ||
    PRIVATE_IP.test(hostname);

  if (blockedHost) {
    addFinding(findings, {
      id: 'BLOCKED_HOST',
      severity: 'critical',
      title: 'Internal or restricted host',
      detail:
        'This address targets a private or local host. Links in messages should never point into an internal network.',
      evidence: hostname,
    });
  } else if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname) || hostname.startsWith('[')) {
    addFinding(findings, {
      id: 'IP_HOST',
      severity: 'high',
      title: 'Raw IP address instead of a domain',
      detail:
        'Legitimate brands rarely send people to bare IP addresses. It removes the reputation checks a domain normally gets.',
      evidence: hostname,
    });
  }

  if (url.port && !['80', '443'].includes(url.port)) {
    addFinding(findings, {
      id: 'UNUSUAL_PORT',
      severity: 'medium',
      title: 'Unusual network port',
      detail: 'A non-standard port is uncommon for public login or payment pages.',
      evidence: `Port ${url.port}`,
    });
  }

  if (hostname.includes('xn--') || /[^\x00-\x7F]/.test(rawHost)) {
    addFinding(findings, {
      id: 'IDN_HOST',
      severity: 'high',
      title: 'Lookalike or encoded domain',
      detail:
        'The hostname uses international or encoded characters. Attackers use these to imitate familiar brands visually.',
      evidence: hostname,
    });
  }

  if (SHORTENERS.has(root) || SHORTENERS.has(hostname)) {
    addFinding(findings, {
      id: 'URL_SHORTENER',
      severity: 'medium',
      title: 'Shortened link hides its destination',
      detail:
        'URL shorteners are not automatically malicious, but they hide the final destination until clicked.',
      evidence: hostname,
    });
  }

  if (SUSPICIOUS_TLDS.has(suffix)) {
    addFinding(findings, {
      id: 'SUSPICIOUS_TLD',
      severity: 'medium',
      title: `Cheap or heavily abused .${suffix} domain`,
      detail: `The .${suffix} extension is frequently used for disposable phishing domains.`,
      evidence: root,
    });
  }

  const dynamicHost = DYNAMIC_DNS.find((entry) => hostname === entry || hostname.endsWith(`.${entry}`));
  if (dynamicHost) {
    addFinding(findings, {
      id: 'DYNAMIC_DNS',
      severity: 'high',
      title: 'Temporary dynamic DNS host',
      detail:
        'Dynamic DNS services let anyone point a hostname at a throwaway server. They are common in short-lived phishing campaigns.',
      evidence: dynamicHost,
    });
  } else {
    const freeHost = FREE_HOSTS.find((entry) => hostname === entry || hostname.endsWith(`.${entry}`));
    if (freeHost) {
      addFinding(findings, {
        id: 'FREE_HOSTING',
        severity: 'low',
        title: 'Shared hosting platform',
        detail:
          'This platform hosts both legitimate projects and user-created sites. Shared hosting alone is not evidence that a link is malicious.',
        evidence: freeHost,
      });
    }
  }

  const extension = url.pathname.toLowerCase().match(/\.([a-z0-9]+)$/)?.[1] ?? '';
  if (['exe', 'apk', 'scr', 'bat', 'cmd', 'msi', 'vbs', 'ps1', 'jar'].includes(extension)) {
    addFinding(findings, {
      id: 'EXECUTABLE_DOWNLOAD',
      severity: 'high',
      title: 'Direct download of an executable file',
      detail: `The link ends in .${extension}. Opening it can install malware.`,
      evidence: truncate(url.pathname, 120),
    });
  } else if (['zip', 'rar', '7z', 'iso', 'img'].includes(extension)) {
    addFinding(findings, {
      id: 'ARCHIVE_DOWNLOAD',
      severity: 'medium',
      title: 'Download of a compressed archive',
      detail: 'Archives are often used to hide executable files from security checks.',
      evidence: truncate(url.pathname, 120),
    });
  }

  if (labels.length > 4 || subdomain.split('.').filter((part) => part && part !== 'www').length >= 3) {
    addFinding(findings, {
      id: 'MANY_SUBDOMAINS',
      severity: 'medium',
      title: 'Deeply nested subdomain',
      detail:
        'Long chains of subdomains are sometimes used to bury a brand name and hide the real registered domain.',
      evidence: hostname,
    });
  }

  if ((domain.match(/-/g) ?? []).length >= 2) {
    addFinding(findings, {
      id: 'HYPHENATED_DOMAIN',
      severity: 'low',
      title: 'Hyphen-heavy domain',
      detail: 'Scammers often combine hyphens and security words to look official.',
      evidence: root,
    });
  }

  if (hostname.length > 45) {
    addFinding(findings, {
      id: 'LONG_HOSTNAME',
      severity: 'low',
      title: 'Unusually long hostname',
      detail: 'Long hostnames can push the real domain out of view on small screens.',
      evidence: hostname,
    });
  }

  if ((domain.match(/\d/g) ?? []).length >= 4) {
    addFinding(findings, {
      id: 'NUMERIC_DOMAIN',
      severity: 'low',
      title: 'Digit-heavy domain name',
      detail: 'Digit substitutions are a common way to imitate a trusted brand.',
      evidence: root,
    });
  }

  const lowerUrl = input.toLowerCase();
  let keywordCount = 0;
  for (const keyword of SCAM_KEYWORDS) {
    if (lowerUrl.includes(keyword.word) && keywordCount < 6) {
      keywordCount += 1;
      addFinding(findings, {
        id: `SCAM_KEYWORD_${keyword.word.toUpperCase().replace(/[^A-Z0-9]/g, '_')}`,
        severity: keyword.severity,
        title: `Scam keyword: “${keyword.word}”`,
        detail: keyword.detail,
        evidence: truncate(input, 140),
      });
    }
  }

  const typosquatBrands = new Set<string>();
  for (const [brand, variations] of Object.entries(TYPOSQUATS)) {
    if (variations.some((variation) => hostname.includes(variation))) {
      typosquatBrands.add(brand);
      addFinding(findings, {
        id: `TYPOSQUAT_${brand.toUpperCase()}`,
        severity: 'critical',
        title: `Typosquat pattern imitating ${brand}`,
        detail:
          'The hostname contains a known misspelling or add-on pattern used to impersonate this brand.',
        evidence: hostname,
      });
    }
  }

  const collapsedDomain = domain.replace(/[^a-z0-9]/g, '');
  for (const brand of Object.keys(OFFICIAL_DOMAINS)) {
    if (brand.length < 5 || collapsedDomain === brand) continue;
    if (editDistance(collapsedDomain, brand) === 1) {
      typosquatBrands.add(brand);
      addFinding(findings, {
        id: `TYPOSQUAT_EDIT_${brand.toUpperCase()}`,
        severity: 'critical',
        title: `One-character imitation of ${brand}`,
        detail:
          'The registered domain differs from this brand by a single character — a classic lookalike trick.',
        evidence: `${domain} vs ${brand}`,
      });
    }
  }

  for (const [brand, officialDomains] of Object.entries(OFFICIAL_DOMAINS)) {
    if (typosquatBrands.has(brand)) continue;
    const mentionsBrand = hostname.includes(brand);
    if (!mentionsBrand) continue;

    const isOfficial = officialDomains.some(
      (official) => hostname === official || hostname.endsWith(`.${official}`),
    );
    if (isOfficial) continue;

    addFinding(findings, {
      id: `BRAND_IMPERSONATION_${brand.toUpperCase()}`,
      severity: 'high',
      title: `Brand name “${brand}” on an unofficial domain`,
      detail:
        'A trusted brand appears in the hostname, but the registered domain does not belong to that brand.',
      evidence: root || hostname,
    });
  }

  let pathWordCount = 0;
  for (const word of SENSITIVE_PATH_WORDS) {
    if (pathAndQuery.includes(word) && pathWordCount < 5) {
      pathWordCount += 1;
      addFinding(findings, {
        id: `SENSITIVE_PATH_${word.toUpperCase()}`,
        severity: 'medium',
        title: `Sensitive word in the link path: “${word}”`,
        detail:
          'Credential and account words in the path are common in phishing pages designed to look like a login flow.',
        evidence: truncate(url.pathname + url.search, 120),
      });
    }
  }

  if (url.search.length > 150) {
    addFinding(findings, {
      id: 'LONG_QUERY',
      severity: 'low',
      title: 'Long query string',
      detail: 'Very long query strings can hide tracking, redirects, or injected content.',
      evidence: `${url.search.length} characters`,
    });
  }

  if ((input.match(/%/g) ?? []).length >= 6) {
    addFinding(findings, {
      id: 'HEAVY_ENCODING',
      severity: 'low',
      title: 'Heavy percent-encoding',
      detail: 'Excessive encoding can be used to hide the true characters in a link.',
      evidence: truncate(input, 120),
    });
  }

  const sorted = sortFindings(findings);
  const score = scoreFindings(sorted);
  const level = scoreToLevel(score);

  return {
    kind: 'url',
    input,
    preview: truncate(url.href),
    score,
    level,
    verdict: verdictFor(level, 'url'),
    summary: `${sorted.length} ${sorted.length === 1 ? 'signal' : 'signals'} surfaced · domain ${root || hostname}`,
    findings: sorted,
    linksChecked: 1,
  };
}

const URL_PATTERN = /\b(?:https?:\/\/|hxxps?:\/\/|www\.)[^\s<>"'`]+/gi;

const BARE_DOMAIN_PATTERN =
  /\b(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:com|net|org|edu|gov|io|co|app|dev|ai|xyz|top|online|site|shop|store|info|biz|club|link|click|live|icu|buzz|tk|ml|ga|cf|gq|pk|in|uk|us|ca|au|de|fr|ru|cn|br|jp|za|ae|sa|tr|bd|np|me|tv|cc|ws|fit|fun|work|blog|page|space|website|tech|world|today|life|news|pro|mobi|name|cloud|host|finance|money|capital|bank|health|care|academy|school|education|study|courses|training|jobs|careers|apply|portal|account|secure|verify|login|signin|update|billing|payment|invoice|refund|wallet|claim|gift|prize|winner|lottery|bonus|deal|offer|discount|sale|coupon|voucher|ticket|booking|delivery|parcel|courier|track|shipment|order|receipt|support|help)(?:\/[^\s<>"'`]*)?/gi;

function cleanCandidate(value: string): string {
  return value
    .replace(/^[\s("'<]+/, '')
    .replace(/[\s)"'>.,;:!?]+$/, '');
}

export function extractLinks(text: string): string[] {
  const results: string[] = [];
  const seen = new Set<string>();

  const collect = (value: string, index: number) => {
    const cleaned = cleanCandidate(value);
    if (!cleaned) return;
    const before = text[index - 1] ?? '';
    if (before === '@' || before === '.') return;

    // The same destination can match both the full-URL and bare-domain patterns.
    // Normalize away the scheme and a leading www. so it is only analyzed once.
    const key = cleaned
      .toLowerCase()
      .replace(/^[a-z][a-z0-9+.-]*:\/\//, '')
      .replace(/^www\./, '')
      .replace(/\/+$/, '');

    if (seen.has(key)) return;
    seen.add(key);
    results.push(cleaned);
  };

  URL_PATTERN.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = URL_PATTERN.exec(text)) !== null) {
    collect(match[0], match.index);
    if (results.length >= 5) return results;
  }

  BARE_DOMAIN_PATTERN.lastIndex = 0;
  while ((match = BARE_DOMAIN_PATTERN.exec(text)) !== null) {
    collect(match[0], match.index);
    if (results.length >= 5) return results;
  }

  return results;
}
