import type { ScanResult } from './types';

const STORAGE_KEY = 'phishphantom.archives.v1';
const CLOUD_TABLE = 'phishphantom_scans';
const LIMIT = 60;

interface CloudRow {
  id: string;
  kind: string;
  input: string;
  preview: string;
  score: number;
  level: string;
  verdict: string;
  summary: string;
  findings: unknown;
  explanation: string;
  actions: unknown;
  ai_powered: boolean;
  links_checked: number;
  created_at: string;
}

function isScanResult(value: unknown): value is ScanResult {
  if (!value || typeof value !== 'object') return false;
  const scan = value as Partial<ScanResult>;
  return (
    typeof scan.id === 'string' &&
    (scan.kind === 'message' || scan.kind === 'url') &&
    typeof scan.score === 'number' &&
    typeof scan.createdAt === 'string' &&
    Array.isArray(scan.findings)
  );
}

function sortAndLimit(items: ScanResult[]): ScanResult[] {
  return [...items]
    .filter(isScanResult)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, LIMIT);
}

export function loadArchives(): ScanResult[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return sortAndLimit(parsed.filter(isScanResult));
  } catch {
    return [];
  }
}

export function persistArchives(items: ScanResult[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sortAndLimit(items)));
  } catch {
    // Storage may be full or blocked (private mode). Archives still work in memory.
  }
}

export function addArchive(scan: ScanResult): ScanResult[] {
  const next = sortAndLimit([scan, ...loadArchives().filter((item) => item.id !== scan.id)]);
  persistArchives(next);
  void pushCloudArchive(scan);
  return next;
}

export function removeArchive(id: string): ScanResult[] {
  const next = loadArchives().filter((item) => item.id !== id);
  persistArchives(next);
  void deleteCloudArchive(id);
  return next;
}

export function clearArchives(): ScanResult[] {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }
  void clearCloudArchives();
  return [];
}

function cloudConfig(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, '');
  // Support both the legacy anon key and the newer publishable key
  // (sb_publishable_...) shown by current Supabase projects.
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !key || !/^https?:\/\//i.test(url)) return null;
  return { url, key };
}

function cloudHeaders(key: string): Record<string, string> {
  const headers: Record<string, string> = {
    apikey: key,
    'Content-Type': 'application/json',
  };

  // Legacy anon keys are JWTs and are also sent as bearer tokens.
  // New publishable keys only need the apikey header.
  if (key.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${key}`;
  }

  return headers;
}

export async function pushCloudArchive(scan: ScanResult): Promise<void> {
  const config = cloudConfig();
  if (!config) return;

  try {
    await fetch(`${config.url}/rest/v1/${CLOUD_TABLE}`, {
      method: 'POST',
      headers: {
        ...cloudHeaders(config.key),
        Prefer: 'resolution=merge-duplicates,return=minimal',
      },
      body: JSON.stringify([
        {
          id: scan.id,
          kind: scan.kind,
          input: scan.input,
          preview: scan.preview,
          score: scan.score,
          level: scan.level,
          verdict: scan.verdict,
          summary: scan.summary,
          findings: scan.findings,
          explanation: scan.explanation,
          actions: scan.actions,
          ai_powered: scan.aiPowered,
          links_checked: scan.linksChecked,
          created_at: scan.createdAt,
        },
      ]),
      keepalive: true,
    });
  } catch {
    // Cloud sync is optional — local archives remain the source of truth.
  }
}

export async function deleteCloudArchive(id: string): Promise<void> {
  const config = cloudConfig();
  if (!config) return;
  try {
    await fetch(`${config.url}/rest/v1/${CLOUD_TABLE}?id=eq.${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: cloudHeaders(config.key),
      keepalive: true,
    });
  } catch {
    // ignore
  }
}

export async function clearCloudArchives(): Promise<void> {
  const config = cloudConfig();
  if (!config) return;
  try {
    await fetch(`${config.url}/rest/v1/${CLOUD_TABLE}?id=not.is.null`, {
      method: 'DELETE',
      headers: cloudHeaders(config.key),
      keepalive: true,
    });
  } catch {
    // ignore
  }
}

export async function pullCloudArchives(): Promise<ScanResult[]> {
  const config = cloudConfig();
  if (!config) return [];

  try {
    const response = await fetch(
      `${config.url}/rest/v1/${CLOUD_TABLE}?select=*&order=created_at.desc&limit=${LIMIT}`,
      { headers: cloudHeaders(config.key), cache: 'no-store' },
    );
    if (!response.ok) return [];

    const rows = (await response.json()) as CloudRow[];
    if (!Array.isArray(rows)) return [];

    return rows
      .map((row) => ({
        id: row.id,
        kind: row.kind === 'url' ? ('url' as const) : ('message' as const),
        input: row.input,
        preview: row.preview,
        score: Number(row.score),
        level: row.level as ScanResult['level'],
        verdict: row.verdict,
        summary: row.summary,
        findings: Array.isArray(row.findings) ? (row.findings as ScanResult['findings']) : [],
        explanation: row.explanation,
        actions: Array.isArray(row.actions) ? (row.actions as string[]) : [],
        aiPowered: Boolean(row.ai_powered),
        linksChecked: Number(row.links_checked) || 0,
        createdAt: row.created_at,
      }))
      .filter(isScanResult);
  } catch {
    return [];
  }
}

export async function syncCloudArchives(): Promise<ScanResult[]> {
  const cloud = await pullCloudArchives();
  if (cloud.length === 0) return loadArchives();

  const merged = new Map<string, ScanResult>();
  for (const scan of [...loadArchives(), ...cloud]) merged.set(scan.id, scan);

  const next = sortAndLimit(Array.from(merged.values()));
  persistArchives(next);
  return next;
}
