import type { Analysis, Finding, RiskLevel, Severity } from '../types';
import { scoreFindings, scoreToLevel, sortFindings, verdictFor } from '../risk';
import { truncate } from '../utils';
import { analyzeUrl, extractLinks } from './url';

interface Rule {
  id: string;
  severity: Severity;
  title: string;
  detail: string;
  pattern: RegExp;
}

const RULES: Rule[] = [
  {
    id: 'CREDENTIAL_REQUEST',
    severity: 'critical',
    title: 'Asks for credentials or a one-time code',
    detail:
      'No legitimate bank, courier, or platform will ask you to send an OTP, PIN, password, or card security code through a message.',
    pattern:
      /\b(otp|one[- ]time (password|code)|verification code|pin\b|password|passcode|cvv|cvc|card number|seed phrase|recovery phrase|ssn|cnic|bvn|tax id)\b/i,
  },
  {
    id: 'URGENCY_PRESSURE',
    severity: 'high',
    title: 'Creates artificial urgency',
    detail:
      'Pressure to act “now” or within hours is designed to stop you from checking the request through an official channel.',
    pattern:
      /\b(urgent|immediately|act now|right away|within \d+ (hours?|minutes?)|expires? (today|soon|in \d+)|last warning|final notice|don['’]t delay|hurry|abhi|foran|fauran|jaldi|turant)\b/i,
  },
  {
    id: 'THREAT_FEAR',
    severity: 'high',
    title: 'Uses threats or fear',
    detail:
      'Threats of suspension, fines, arrest, or legal action are common scare tactics used to force a rushed response.',
    pattern:
      /\b(account (will be |has been )?(suspended|blocked|closed|locked|deactivated)|legal action|arrest|warrant|fine|penalty|case (filed|registered)|permanently (closed|blocked)|band ho (jayega|gaya)|block ho (jayega|gaya))\b/i,
  },
  {
    id: 'FINANCIAL_BAIT',
    severity: 'high',
    title: 'Promises a prize, refund, or free money',
    detail:
      'Unexpected winnings, refunds, grants, or cash rewards are classic bait. Real prizes do not require you to “claim” through an unfamiliar link.',
    pattern:
      /\b(you('ve| have)? won|you are (a )?winner|congratulations|lottery|jackpot|claim (your|now|it)|free (money|cash|grant|gift)|refund (is )?(pending|approved|waiting)|cash prize|reward|inam|inaam|mubarak ho|jeet(?:a|ay)?)\b/i,
  },
  {
    id: 'TOO_GOOD',
    severity: 'high',
    title: 'Too good to be true',
    detail:
      'Guaranteed profit, risk-free returns, or unusually high earnings are hallmarks of investment and job scams.',
    pattern:
      /\b(guaranteed (returns?|profit|income|approval)|risk[- ]free|100% (free|safe|profit)|double your (money|investment|crypto)|earn \$?\d+(\.\d+)? ?(per|a|each) (day|week|month)|instant (cash|approval|profit)|no risk)\b/i,
  },
  {
    id: 'SECRECY',
    severity: 'high',
    title: 'Asks you to keep it secret',
    detail:
      'Legitimate organisations do not ask you to hide a transaction or conversation from family, staff, or your bank.',
    pattern:
      /\b(do not (tell|share|inform)|don['’]t (tell|share|inform)|keep (this|it) (confidential|secret|between us)|between us only|kisi ko na batayein)\b/i,
  },
  {
    id: 'PAYMENT_RED_FLAG',
    severity: 'high',
    title: 'Demands an unusual payment method',
    detail:
      'Gift cards, crypto transfers, and wire services are hard to reverse and are heavily favoured by scammers.',
    pattern:
      /\b(gift cards?|itunes cards?|google play cards?|steam cards?|western union|moneygram|wire transfer|bank transfer|usdt|bitcoin|crypto wallet|seed phrase)\b/i,
  },
  {
    id: 'CLICK_PRESSURE',
    severity: 'medium',
    title: 'Pushes you to click or open something',
    detail:
      'A message that exists mainly to make you click a link or open an attachment deserves extra scrutiny.',
    pattern:
      /\b(click (here|below|this link)|tap (here|the link)|open (this|the) (link|attachment|file)|download (the )?attachment|follow this link|see attached)\b/i,
  },
  {
    id: 'ATTACHMENT_RISK',
    severity: 'high',
    title: 'Mentions a risky attachment',
    detail:
      'Executable files sent through messages can install malware. Archives can hide executables from simple checks.',
    pattern: /\b[\w-]+\.(exe|apk|scr|bat|cmd|msi|vbs|ps1|jar|iso|img)\b/i,
  },
  {
    id: 'ARCHIVE_ATTACHMENT',
    severity: 'medium',
    title: 'Mentions a compressed attachment',
    detail: 'Archives are sometimes used to smuggle executable files past security filters.',
    pattern: /\b[\w-]+\.(zip|rar|7z)\b/i,
  },
  {
    id: 'AUTHORITY_CLAIM',
    severity: 'medium',
    title: 'Claims to be an authority',
    detail:
      'Government, police, tax, or platform-support names are easy to fake. Confirm through the official website or app, never the message.',
    pattern:
      /\b(irs|fbr|nadra|police|customs|court|interpol|fbi|bank security|microsoft support|apple support|amazon security|paypal security|government of|ministry of|tax department)\b/i,
  },
  {
    id: 'ACCOUNT_VERIFY_LURE',
    severity: 'high',
    title: 'Sends you to “verify” an account',
    detail:
      '“Verify your account” is one of the most common phishing hooks. Open the official app yourself instead of using the supplied link.',
    pattern:
      /\b(verify (your |the )?(account|identity|details|information|profile)|confirm (your |the )?(identity|details|account)|re-?activate (your )?account|unlock (your )?account|update (your )?(billing|payment|account) (details|information))\b/i,
  },
  {
    id: 'SUBSCRIPTION_LURE',
    severity: 'medium',
    title: 'Claims a subscription or payment failed',
    detail:
      'Fake renewal failures are used to send people to credential-harvesting payment pages.',
    pattern:
      /\b((subscription|membership|plan|payment) (has )?(expired|failed|declined|will renew|is due)|renew (your )?(subscription|plan)|billing problem)\b/i,
  },
  {
    id: 'DELIVERY_LURE',
    severity: 'medium',
    title: 'Claims a parcel or delivery needs action',
    detail:
      'Fake delivery notices with a small “redelivery fee” are a widespread smishing pattern.',
    pattern:
      /\b(parcel|package|shipment|courier|delivery) (is |has been )?(held|pending|failed|delayed|waiting)|redelivery fee|pay (a )?(small )?(fee|charge) to (release|receive) (your )?(parcel|package)\b/i,
  },
  {
    id: 'JOB_LURE',
    severity: 'medium',
    title: 'Looks like a too-easy job offer',
    detail:
      'Work-from-home offers that promise daily pay for no experience are often used to recruit money mules or run advance-fee fraud.',
    pattern:
      /\b(work from home|earn (daily|weekly|up to)|no experience (needed|required)|part[- ]time job|simple online job|investment plan)\b/i,
  },
  {
    id: 'CALLBACK_LURE',
    severity: 'medium',
    title: 'Asks you to call a supplied number',
    detail:
      'A number inside the message can connect you to a fake support desk. Look the number up independently.',
    pattern:
      /\b(call (this|our|the) number|call (us )?(immediately|now|today)|contact (this|our) number|whatsapp (us|me) on)\b/i,
  },
  {
    id: 'QR_LURE',
    severity: 'medium',
    title: 'Asks you to scan a QR code',
    detail:
      'QR codes can hide a malicious link. Use the official app or type the known address yourself.',
    pattern: /\b(scan (this|the|our) qr|qr code (below|attached)|scan to (pay|verify|receive|claim))\b/i,
  },
  {
    id: 'WRONG_RECIPIENT',
    severity: 'low',
    title: 'Uses the “was this you?” hook',
    detail:
      '“If this wasn’t you” prompts create doubt and push people to click a convenient link. Verify inside the official app.',
    pattern: /\b(if (this|it) (wasn['’]t|was not|isn['’]t) you|didn['’]t (request|authorize|make) this|not you\?)\b/i,
  },
  {
    id: 'GENERIC_GREETING',
    severity: 'low',
    title: 'Generic greeting',
    detail:
      'A real company usually knows your name. “Dear customer” is a sign the message was sent to a large list.',
    pattern: /^(dear (customer|user|member|client|sir\/?madam)|hello (customer|user|member)|attention:?)/im,
  },
  {
    id: 'MASS_TARGET',
    severity: 'low',
    title: 'Addresses a whole group',
    detail:
      'Messages aimed at “all customers” or “all citizens” are usually mass campaigns rather than personal notices.',
    pattern: /\b(all (customers|users|citizens|account holders)|everyone|valued customers|dear (all|everyone))\b/i,
  },
  {
    id: 'LEGAL_THREAT',
    severity: 'high',
    title: 'Threatens legal consequences',
    detail:
      'Threats of court action, warrants, or police cases are used to panic people into paying or sharing information.',
    pattern: /\b(court (case|notice|summons)|legal (notice|proceedings)|arrest warrant|fir (has been )?(filed|lodged)|case (will be )?(filed|registered)|police complaint)\b/i,
  },
];

const BRANDS = [
  'paypal', 'microsoft', 'apple', 'google', 'amazon', 'netflix', 'whatsapp',
  'facebook', 'instagram', 'twitter', 'linkedin', 'binance', 'coinbase',
  'hbl', 'ubl', 'jazzcash', 'easypaisa', 'nayapay', 'sadapay',
];

const EMOJI_PATTERN = /[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu;

function addFinding(findings: Finding[], finding: Finding): void {
  if (!findings.some((existing) => existing.id === finding.id)) {
    findings.push(finding);
  }
}

function severityFromLevel(level: RiskLevel): Severity {
  if (level === 'critical') return 'critical';
  if (level === 'high') return 'high';
  if (level === 'medium') return 'medium';
  return 'low';
}

function analyzeEmailHeaders(text: string, findings: Finding[]): void {
  const fromMatch = text.match(/^from:\s*(.+)$/im);
  const replyMatch = text.match(/^reply-to:\s*(.+)$/im);

  if (!fromMatch || !replyMatch) return;

  const fromEmail = fromMatch[1].match(/[\w.+-]+@[\w.-]+\.\w+/)?.[0]?.toLowerCase();
  const replyEmail = replyMatch[1].match(/[\w.+-]+@[\w.-]+\.\w+/)?.[0]?.toLowerCase();

  if (fromEmail && replyEmail && fromEmail !== replyEmail) {
    addFinding(findings, {
      id: 'REPLY_TO_MISMATCH',
      severity: 'high',
      title: 'Reply address differs from the sender',
      detail:
        'A mismatched Reply-To header lets the sender show one address while quietly receiving your reply at another.',
      evidence: `From ${fromEmail} → Reply-To ${replyEmail}`,
    });
  }
}

export function analyzeMessage(raw: string): Analysis {
  const text = raw.trim();
  const findings: Finding[] = [];

  for (const rule of RULES) {
    const match = text.match(rule.pattern);
    if (match) {
      addFinding(findings, {
        id: rule.id,
        severity: rule.severity,
        title: rule.title,
        detail: rule.detail,
        evidence: truncate(match[0], 100),
      });
    }
  }

  analyzeEmailHeaders(text, findings);

  const urgency = /\b(urgent|immediately|right away|now|today|expires?|last chance|abhi|foran|jaldi)\b/i.test(text);
  const request = /\b(verify|confirm|update|login|sign in|click|call|send|share|pay|claim)\b/i.test(text);
  for (const brand of BRANDS) {
    const brandPattern = new RegExp(`\\b${brand}\\b`, 'i');
    if (brandPattern.test(text) && urgency && request) {
      addFinding(findings, {
        id: `BRAND_PRESSURE_${brand.toUpperCase()}`,
        severity: 'high',
        title: `Brand name “${brand}” combined with pressure`,
        detail:
          'A trusted brand name is being used together with urgency and a request. Verify by opening the official app or website yourself.',
        evidence: brand,
      });
    }
  }

  const letters = text.replace(/[^A-Za-z]/g, '');
  const capitals = text.replace(/[^A-Z]/g, '');
  if (letters.length >= 40 && capitals.length / letters.length > 0.6) {
    addFinding(findings, {
      id: 'SHOUTING',
      severity: 'low',
      title: 'Heavy use of capital letters',
      detail: 'All-caps formatting is a common pressure tactic in scam messages.',
      evidence: `${Math.round((capitals.length / letters.length) * 100)}% uppercase`,
    });
  }

  if (/[!?]{3,}/.test(text)) {
    addFinding(findings, {
      id: 'EXCESSIVE_PUNCTUATION',
      severity: 'low',
      title: 'Excessive punctuation',
      detail: 'Repeated exclamation marks are used to manufacture excitement or panic.',
      evidence: truncate(text.match(/[!?]{3,}/)?.[0] ?? '', 20),
    });
  }

  const emojiCount = text.match(EMOJI_PATTERN)?.length ?? 0;
  if (emojiCount >= 6) {
    addFinding(findings, {
      id: 'EXCESSIVE_EMOJI',
      severity: 'low',
      title: 'Emoji overload',
      detail: 'Heavy emoji use is often used to make a fake offer feel exciting.',
      evidence: `${emojiCount} emoji detected`,
    });
  }

  const links = extractLinks(text);
  for (const [index, link] of links.entries()) {
    const linkAnalysis = analyzeUrl(link);
    if (linkAnalysis.level === 'safe' || linkAnalysis.level === 'low') continue;

    const topFinding = linkAnalysis.findings[0];
    addFinding(findings, {
      id: `EMBEDDED_LINK_${index + 1}`,
      severity: severityFromLevel(linkAnalysis.level),
      title: `Embedded link flagged as ${linkAnalysis.level} risk`,
      detail: topFinding
        ? `The link scored ${linkAnalysis.score}/100. Strongest signal: ${topFinding.title.toLowerCase()}.`
        : `The link scored ${linkAnalysis.score}/100 on the Phantom's URL checks.`,
      evidence: truncate(linkAnalysis.preview, 120),
    });
  }

  const sorted = sortFindings(findings);
  const score = scoreFindings(sorted);
  const level = scoreToLevel(score);

  return {
    kind: 'message',
    input: text,
    preview: truncate(text, 220),
    score,
    level,
    verdict: verdictFor(level, 'message'),
    summary: `${sorted.length} ${sorted.length === 1 ? 'signal' : 'signals'} surfaced · ${links.length} ${links.length === 1 ? 'link' : 'links'} inspected`,
    findings: sorted,
    linksChecked: links.length,
  };
}
