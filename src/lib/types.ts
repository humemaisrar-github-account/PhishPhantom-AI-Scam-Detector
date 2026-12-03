export type ScanKind = 'message' | 'url';

export type RiskLevel = 'safe' | 'low' | 'medium' | 'high' | 'critical';

export type Severity = 'low' | 'medium' | 'high' | 'critical';

export interface Finding {
  id: string;
  severity: Severity;
  title: string;
  detail: string;
  evidence?: string;
}

export interface Analysis {
  kind: ScanKind;
  input: string;
  preview: string;
  score: number;
  level: RiskLevel;
  verdict: string;
  summary: string;
  findings: Finding[];
  linksChecked: number;
}

export interface ScanResult extends Analysis {
  id: string;
  createdAt: string;
  explanation: string;
  actions: string[];
  aiPowered: boolean;
}

export interface Explanation {
  explanation: string;
  actions: string[];
  aiPowered: boolean;
}

export interface ScanRequestBody {
  kind?: ScanKind;
  content?: string;
}
