'use client';

import { useMemo, useState } from 'react';
import type { ScanResult } from '@/lib/types';
import { LEVEL_META } from '@/lib/risk';
import { cn, timeAgo, truncate } from '@/lib/utils';
import { GhostMark } from './GhostArt';

type ArchiveFilter = 'all' | 'threats' | 'suspicious' | 'safe';

interface HauntedArchivesProps {
  archives: ScanResult[];
  onOpen: (scan: ScanResult) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
  isSyncing?: boolean;
}

const FILTERS: Array<{ id: ArchiveFilter; label: string; emoji: string }> = [
  { id: 'all', label: 'All', emoji: '🗂️' },
  { id: 'threats', label: 'Threats', emoji: '🩸' },
  { id: 'suspicious', label: 'Odd', emoji: '🕯️' },
  { id: 'safe', label: 'Calm', emoji: '🌿' },
];

function matchesFilter(scan: ScanResult, filter: ArchiveFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'threats') return scan.level === 'high' || scan.level === 'critical';
  if (filter === 'suspicious') return scan.level === 'medium';
  return scan.level === 'safe' || scan.level === 'low';
}

export function HauntedArchives({
  archives,
  onOpen,
  onDelete,
  onClear,
  isSyncing = false,
}: HauntedArchivesProps) {
  const [filter, setFilter] = useState<ArchiveFilter>('all');
  const [confirmingClear, setConfirmingClear] = useState(false);

  const stats = useMemo(() => {
    const threats = archives.filter((scan) => scan.level === 'high' || scan.level === 'critical').length;
    const suspicious = archives.filter((scan) => scan.level === 'medium').length;
    const safe = archives.length - threats - suspicious;
    return { total: archives.length, threats, suspicious, safe };
  }, [archives]);

  const visible = useMemo(
    () => archives.filter((scan) => matchesFilter(scan, filter)),
    [archives, filter],
  );

  function handleClear() {
    if (!confirmingClear) {
      setConfirmingClear(true);
      return;
    }
    onClear();
    setConfirmingClear(false);
  }

  return (
    <section
      id="archives"
      className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">
            <span aria-hidden="true">⚰️</span> Haunted archives
          </span>
          <h2 className="section-title mt-4">Every whisper, remembered</h2>
          <p className="section-sub">
            Your past scans rest here. Reopen a report, banish an entry, or clear the crypt. Archives
            live in your browser and never leave it unless you connect Supabase.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="chip">
            <span
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                isSyncing ? 'animate-pulse bg-pumpkin-400' : 'bg-toxic-400',
              )}
            />
            {isSyncing ? 'Syncing…' : 'Stored locally'}
          </span>
          {archives.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              onBlur={() => setConfirmingClear(false)}
              className={cn(
                'btn-ghost border',
                confirmingClear
                  ? 'border-blood-500/40 bg-blood-500/10 text-blood-300'
                  : 'border-white/[0.07] text-white/40 hover:text-blood-300',
              )}
            >
              {confirmingClear ? 'Tap again to clear all' : 'Clear crypt'}
            </button>
          )}
        </div>
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Scans kept', value: stats.total, accent: 'text-bone', emoji: '👻' },
          { label: 'Threats', value: stats.threats, accent: 'text-blood-300', emoji: '🩸' },
          { label: 'Suspicious', value: stats.suspicious, accent: 'text-pumpkin-300', emoji: '🕯️' },
          { label: 'Calm', value: stats.safe, accent: 'text-toxic-300', emoji: '🌿' },
        ].map((stat) => (
          <div key={stat.label} className="panel-soft p-4">
            <dt className="flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/40">
              <span aria-hidden="true">{stat.emoji}</span>
              {stat.label}
            </dt>
            <dd className={cn('mt-1.5 font-mono text-2xl font-black', stat.accent)}>{stat.value}</dd>
          </div>
        ))}
      </dl>

      {archives.length === 0 ? (
        <div className="panel mt-6 overflow-hidden">
          <div className="relative flex flex-col items-center px-6 py-14 text-center">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
            <div className="relative">
              <span className="absolute inset-0 rounded-full bg-witch-500/20 blur-2xl" />
              <GhostMark className="relative h-16 w-16 animate-float-slow opacity-80" />
            </div>
            <p className="relative mt-5 font-display text-3xl tracking-wide text-bone">The crypt is empty</p>
            <p className="relative mt-2 max-w-md text-sm leading-6 text-white/45">
              No scans have crossed over yet. Feed the Ghost Scanner a suspicious message or link and
              its report will be laid to rest here.
            </p>
            <a href="#scanner" className="btn-primary relative mt-6">
              <span aria-hidden="true">🕯️</span> Feed the scanner
            </a>
          </div>
        </div>
      ) : (
        <>
          <div className="no-scrollbar mt-6 flex gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-midnight-950/60 p-1" role="tablist" aria-label="Filter archives">
            {FILTERS.map((item) => {
              const count =
                item.id === 'all'
                  ? stats.total
                  : item.id === 'threats'
                    ? stats.threats
                    : item.id === 'suspicious'
                      ? stats.suspicious
                      : stats.safe;

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.id}
                  onClick={() => setFilter(item.id)}
                  className={cn('tab whitespace-nowrap', filter === item.id && 'tab-active')}
                >
                  <span aria-hidden="true">{item.emoji}</span>
                  {item.label}
                  <span className="rounded-full bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-white/50">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {visible.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-5 py-10 text-center">
              <p className="text-sm font-semibold text-white/60">Nothing in this corner of the crypt.</p>
              <p className="mt-1 text-xs text-white/35">Try a different filter to wake the other entries.</p>
            </div>
          ) : (
            <ul className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {visible.map((scan) => {
                const meta = LEVEL_META[scan.level];

                return (
                  <li key={scan.id} className="group relative">
                    <div
                      className={cn(
                        'panel flex h-full flex-col overflow-hidden transition duration-300 group-hover:-translate-y-0.5 group-hover:border-white/20',
                      )}
                    >
                      <div className={cn('h-1 w-full bg-gradient-to-r', meta.bar)} />
                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="chip">{scan.kind === 'url' ? '🔗 Link' : '💬 Message'}</span>
                          <span className={cn('severity-chip', meta.bg, meta.text, meta.border)}>
                            {meta.shortLabel}
                          </span>
                          <span className="ml-auto text-[10px] font-medium text-white/30">
                            {timeAgo(scan.createdAt)}
                          </span>
                        </div>

                        <p className="mt-3 line-clamp-2 text-sm font-semibold leading-5 text-bone/90">
                          {truncate(scan.preview, 130)}
                        </p>
                        <p className="mt-1.5 line-clamp-2 text-[11px] leading-4 text-white/40">
                          {scan.verdict}
                        </p>

                        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                          <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-white/50">
                            <span aria-hidden="true" className="text-[10px]">
                              {scan.aiPowered ? '✨' : '🕯️'}
                            </span>
                            {scan.score}
                            <span className="text-white/25">/100</span>
                          </span>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => onOpen(scan)}
                              className="btn-ghost border border-white/[0.07] hover:border-pumpkin-500/30 hover:text-pumpkin-300"
                            >
                              Reopen
                            </button>
                            <button
                              type="button"
                              onClick={() => onDelete(scan.id)}
                              aria-label={`Delete scan from ${timeAgo(scan.createdAt)}`}
                              className="icon-btn h-8 w-8 hover:border-blood-500/40 hover:text-blood-300"
                            >
                              <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M3 6h18" />
                                <path d="M8 6V4h8v2" />
                                <path d="M19 6l-1 14H6L5 6" />
                                <path d="M10 11v5M14 11v5" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
