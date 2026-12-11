import { useEffect, useMemo, useRef, useState } from 'react';
import type { LeetCodeStats } from '../../shared/leetcode';

interface LeetCodeShowcaseProps {
  profileUrl: string;
  username?: string;
}

interface DayCell {
  ts: number;
  dateLabel: string;
  count: number;
  isFuture: boolean;
}

interface HeatmapData {
  weeks: DayCell[][];
  monthLabels: Array<{ col: number; label: string }>;
}

const FALLBACK_STATS: LeetCodeStats = {
  username: 'GowthamD27',
  ranking: null,
  solved: { total: 645, easy: 273, medium: 340, hard: 32 },
  totals: { total: 4138, easy: 979, medium: 2160, hard: 999 },
  streak: 46,
  totalActiveDays: 123,
  activeYears: [2024, 2025, 2026],
  calendar: {},
  totalSubmissions: 0,
  fetchedAt: '',
  isLive: false,
};

const EMPTY_STATS: LeetCodeStats = {
  username: 'GowthamD27',
  ranking: null,
  solved: { total: 0, easy: 0, medium: 0, hard: 0 },
  totals: { total: 0, easy: 0, medium: 0, hard: 0 },
  streak: 0,
  totalActiveDays: 0,
  activeYears: [],
  calendar: {},
  totalSubmissions: 0,
  fetchedAt: '',
  isLive: false,
};

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', ''];
const SECONDS_PER_DAY = 86400;
const COUNT_DURATION_MS = 2500;

function formatUtcDate(tsSeconds: number): string {
  const d = new Date(tsSeconds * 1000);
  return `${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

function buildHeatmap(calendar: Record<string, number>): HeatmapData {
  const now = new Date();
  const todayUtc = Math.floor(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / 1000);
  const calendarKeys = Object.keys(calendar).map(Number).filter(Number.isFinite);
  const latestKey = calendarKeys.length > 0 ? Math.max(...calendarKeys) : todayUtc;
  const endDay = Math.max(todayUtc, latestKey);

  const endDate = new Date(endDay * 1000);
  const endDow = endDate.getUTCDay();
  const endWeekSaturday = endDay + (6 - endDow) * SECONDS_PER_DAY;
  const totalWeeks = 53;
  const startDay = endWeekSaturday - (totalWeeks * 7 - 1) * SECONDS_PER_DAY;

  const weeks: DayCell[][] = [];
  const monthLabels: Array<{ col: number; label: string }> = [];
  let lastLabeledMonth = -1;

  for (let col = 0; col < totalWeeks; col += 1) {
    const column: DayCell[] = [];
    for (let row = 0; row < 7; row += 1) {
      const ts = startDay + (col * 7 + row) * SECONDS_PER_DAY;
      const isFuture = ts > endDay;
      const d = new Date(ts * 1000);

      if (!isFuture && row === 0) {
        const month = d.getUTCMonth();
        if (month !== lastLabeledMonth) {
          monthLabels.push({ col, label: MONTH_NAMES[month] });
          lastLabeledMonth = month;
        }
      }

      column.push({
        ts,
        dateLabel: formatUtcDate(ts),
        count: isFuture ? 0 : calendar[String(ts)] || 0,
        isFuture,
      });
    }
    weeks.push(column);
  }

  return { weeks, monthLabels };
}

function getCellColorClass(count: number, isSyncing: boolean): string {
  if (isSyncing) {
    return 'border-[var(--heatmap-empty-border)] bg-[var(--heatmap-empty)] animate-pulse';
  }
  if (count <= 0) {
    return 'border-[var(--heatmap-empty-border)] bg-[var(--heatmap-empty)] hover:border-[var(--card-border-hover)]';
  }
  if (count === 1) {
    return 'border-[rgba(var(--accent-green-rgb),0.28)] bg-[rgba(var(--accent-green-rgb),0.24)] hover:border-[rgba(var(--accent-green-rgb),0.65)]';
  }
  if (count <= 3) {
    return 'border-[rgba(var(--accent-green-rgb),0.38)] bg-[rgba(var(--accent-green-rgb),0.48)] hover:border-[rgba(var(--accent-green-rgb),0.85)]';
  }
  if (count <= 6) {
    return 'border-[rgba(var(--accent-green-rgb),0.55)] bg-[rgba(var(--accent-green-rgb),0.74)] hover:border-[var(--accent-green)]';
  }
  return 'border-[rgba(var(--accent-green-rgb),0.75)] bg-[var(--accent-green)] shadow-[0_0_8px_rgba(var(--accent-green-rgb),0.4)] hover:border-[var(--text-primary)]';
}

export function LeetCodeShowcase({ profileUrl, username = 'GowthamD27' }: LeetCodeShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [stats, setStats] = useState<LeetCodeStats | null>(null);
  const [syncState, setSyncState] = useState<'loading' | 'live' | 'fallback'>('loading');
  const [inView, setInView] = useState(false);
  const [countProgress, setCountProgress] = useState(0);
  const [hoveredDay, setHoveredDay] = useState<DayCell | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadLiveStats() {
      try {
        setSyncState('loading');
        const res = await fetch(`/api/leetcode?username=${encodeURIComponent(username)}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = (await res.json()) as LeetCodeStats;
        if (data && data.solved) {
          setStats(data);
          setSyncState('live');
        } else {
          setStats({ ...FALLBACK_STATS, username });
          setSyncState('fallback');
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setStats({ ...FALLBACK_STATS, username });
          setSyncState('fallback');
        }
      }
    }

    loadLiveStats();
    return () => controller.abort();
  }, [username]);

  useEffect(() => {
    if (!stats || !inView) {
      return;
    }

    setCountProgress(0);
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / COUNT_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCountProgress(eased);

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [stats, inView]);

  const activeStats = stats ?? { ...EMPTY_STATS, username };
  const isCounting = Boolean(stats) && countProgress < 1;
  const factor = stats && inView ? countProgress : 0;

  const displayTotal = Math.round(activeStats.solved.total * factor);
  const displayEasy = Math.round(activeStats.solved.easy * factor);
  const displayMedium = Math.round(activeStats.solved.medium * factor);
  const displayHard = Math.round(activeStats.solved.hard * factor);
  const displayStreak = Math.round(activeStats.streak * factor);
  const displayActiveDays = Math.round(activeStats.totalActiveDays * factor);
  const displayRanking = activeStats.ranking ? Math.round(activeStats.ranking * factor) : null;
  const displaySubmissions = Math.round(activeStats.totalSubmissions * factor);

  const heatmap = useMemo(() => buildHeatmap(activeStats.calendar), [activeStats.calendar]);

  const difficulties = [
    {
      label: 'Easy',
      solved: displayEasy,
      target: activeStats.solved.easy,
      total: activeStats.totals.easy,
      barClass: 'bg-[var(--accent-green)] shadow-[0_0_10px_rgba(var(--accent-green-rgb),0.3)]',
      textClass: 'text-[var(--accent-green)]',
    },
    {
      label: 'Medium',
      solved: displayMedium,
      target: activeStats.solved.medium,
      total: activeStats.totals.medium,
      barClass: 'bg-[var(--bar-medium)]',
      textClass: 'text-[var(--bar-medium)]',
    },
    {
      label: 'Hard',
      solved: displayHard,
      target: activeStats.solved.hard,
      total: activeStats.totals.hard,
      barClass: 'bg-[var(--bar-hard)]',
      textClass: 'text-[var(--bar-hard)]',
    },
  ];

  const solvedPct =
    activeStats.totals.total > 0 ? Math.round((displayTotal / activeStats.totals.total) * 100) : 0;

  return (
    <section
      ref={sectionRef}
      className="scroll-mt-16 py-24 max-[820px]:py-[72px]"
      id="leetcode"
      data-route="/leetcode"
    >
      <div className="reveal">
        <p className="m-0 mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-green)] before:h-px before:w-5 before:bg-[var(--accent-green)] before:content-['']">
          leetcode
        </p>
        <h2 className="m-0 mb-9 max-w-[680px] font-display text-[clamp(1.85rem,3.4vw,2.7rem)] font-semibold leading-[1.15] text-[var(--text-heading)]">
          Consistent problem solving &amp; daily coding activity.
        </h2>
      </div>

      <div
        data-spotlight-card
        className="reveal delay-100 rounded-2xl border border-[var(--card-border)] bg-[image:var(--card-bg)] p-6 shadow-[var(--card-shadow)] sm:p-8"
      >
        {/* Card header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--divider-soft)] pb-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold text-[var(--accent-green)]">GET</span>
            <span className="font-mono text-sm text-[var(--text-silver)]">/leetcode/{activeStats.username}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(var(--accent-green-rgb),0.28)] bg-[rgba(var(--accent-green-rgb),0.09)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent-green)]">
              <span
                className={`h-1.5 w-1.5 rounded-full bg-[var(--accent-green)] ${
                  syncState === 'loading' || isCounting
                    ? 'animate-ping'
                    : 'animate-[blink_2.4s_ease-in-out_infinite]'
                }`}
              />
              {syncState === 'loading'
                ? 'FETCHING LIVE...'
                : isCounting
                  ? 'COUNTING...'
                  : syncState === 'live'
                    ? 'LIVE DATA'
                    : 'SNAPSHOT'}
            </span>
          </div>

          <a
            href={profileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--card-border-hover)] bg-[var(--pill-bg)] px-4 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-[border-color,background,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-green)] hover:bg-[var(--pill-hover-bg)]"
          >
            View LeetCode ↗
          </a>
        </div>

        {/* Top metrics & difficulty breakdown */}
        <div className="mt-7 grid grid-cols-[1.05fr_1.35fr] items-center gap-8 max-[900px]:grid-cols-1">
          <div>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-[clamp(3rem,5.2vw,4.25rem)] font-bold leading-none tracking-[-0.03em] tabular-nums text-[var(--text-primary)]">
                {syncState === 'loading' ? '...' : displayTotal}
              </span>
              <span className="font-mono text-sm tabular-nums text-[var(--text-muted)]">
                {activeStats.totals.total > 0
                  ? `/ ${activeStats.totals.total.toLocaleString()} solved (${solvedPct}%)`
                  : 'loading live stats'}
              </span>
            </div>
            <p className="mt-2 mb-0 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Total Problems Solved
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3 max-[480px]:grid-cols-2">
              <div className="rounded-xl border border-[var(--card-border)] bg-[var(--pill-bg)] px-3.5 py-3">
                <strong className="block font-display text-xl font-semibold tabular-nums text-[var(--accent-green)]">
                  {syncState === 'loading' ? '--' : `${displayStreak}d`}
                </strong>
                <span className="mt-0.5 block font-mono text-[11px] text-[var(--text-muted)]">Max Streak</span>
              </div>

              <div className="rounded-xl border border-[var(--card-border)] bg-[var(--pill-bg)] px-3.5 py-3">
                <strong className="block font-display text-xl font-semibold tabular-nums text-[var(--text-primary)]">
                  {syncState === 'loading' ? '--' : displayActiveDays}
                </strong>
                <span className="mt-0.5 block font-mono text-[11px] text-[var(--text-muted)]">Active Days</span>
              </div>

              <div className="rounded-xl border border-[var(--card-border)] bg-[var(--pill-bg)] px-3.5 py-3 max-[480px]:col-span-2">
                <strong className="block font-display text-xl font-semibold tabular-nums text-[var(--text-silver)]">
                  {syncState === 'loading'
                    ? '--'
                    : displayRanking !== null
                      ? `#${displayRanking.toLocaleString()}`
                      : `${displaySubmissions}`}
                </strong>
                <span className="mt-0.5 block font-mono text-[11px] text-[var(--text-muted)]">
                  {activeStats.ranking ? 'Global Rank' : 'Year Submissions'}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {difficulties.map((item) => {
              const targetPct = item.total > 0 ? Math.min(100, (item.target / item.total) * 100) : 0;
              const animatedPct = Math.max(syncState === 'loading' ? 0 : 2, targetPct * factor);

              return (
                <div key={item.label} className="rounded-xl border border-[var(--card-border)] bg-[var(--card-inner-bg)] p-3.5">
                  <div className="mb-2 flex items-center justify-between font-mono text-xs">
                    <span className={`font-semibold ${item.textClass}`}>{item.label}</span>
                    <span className="tabular-nums text-[var(--text-silver)]">
                      <strong className="text-[var(--text-primary)]">{syncState === 'loading' ? '--' : item.solved}</strong>{' '}
                      <span className="text-[var(--text-muted)]">
                        {item.total > 0 ? `/ ${item.total}` : '/ --'}
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bar-track)]">
                    <div
                      className={`h-full rounded-full ${item.barClass}`}
                      style={{ width: `${animatedPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Login / Submission Heatmap */}
        <div className="mt-8 border-t border-[var(--divider-soft)] pt-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                Daily Activity Chart
              </span>
              <span className="tabular-nums text-[var(--text-muted)]">
                ·{' '}
                {syncState === 'loading'
                  ? 'loading submissions...'
                  : activeStats.totalSubmissions > 0
                    ? `${displaySubmissions} submissions in rolling year`
                    : 'Calendar unavailable'}
              </span>
            </div>

            <div className="text-[var(--text-silver)]">
              {hoveredDay ? (
                <span>
                  <strong className="text-[var(--accent-green)]">
                    {hoveredDay.count} {hoveredDay.count === 1 ? 'submission' : 'submissions'}
                  </strong>{' '}
                  · {hoveredDay.dateLabel}
                </span>
              ) : (
                <span className="text-[var(--text-muted)]">Hover any day to inspect</span>
              )}
            </div>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="inline-flex min-w-max flex-col gap-1.5">
              <div className="flex items-center pl-8 font-mono text-[10px] text-[var(--text-muted)]">
                <div className="relative h-3.5" style={{ width: `${heatmap.weeks.length * 15}px` }}>
                  {heatmap.monthLabels.map((m) => (
                    <span
                      key={`${m.col}-${m.label}`}
                      className="absolute top-0 whitespace-nowrap"
                      style={{ left: `${m.col * 15}px` }}
                    >
                      {m.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2">
                <div className="grid grid-rows-7 gap-[3px] pt-[1px] font-mono text-[10px] leading-[12px] text-[var(--text-muted)]">
                  {DAY_LABELS.map((day, i) => (
                    <span key={i} className="h-3 w-6 text-right">
                      {day}
                    </span>
                  ))}
                </div>

                <div className="flex gap-[3px]" role="grid" aria-label="Daily LeetCode activity chart">
                  {heatmap.weeks.map((week, colIdx) => (
                    <div key={colIdx} className="grid grid-rows-7 gap-[3px]">
                      {week.map((day) =>
                        day.isFuture ? (
                          <span key={day.ts} className="h-3 w-3 opacity-0" aria-hidden="true" />
                        ) : (
                          <button
                            key={day.ts}
                            type="button"
                            onMouseEnter={() => setHoveredDay(day)}
                            onFocus={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                            aria-label={`${day.count} submissions on ${day.dateLabel}`}
                            className={`h-3 w-3 rounded-[2.5px] border transition-transform duration-150 hover:scale-125 focus-visible:scale-125 focus-visible:outline-none ${getCellColorClass(
                              day.count,
                              syncState === 'loading',
                            )}`}
                          />
                        ),
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[10.5px] text-[var(--text-muted)]">
            <span>Less</span>
            <span className="h-2.5 w-2.5 rounded-[2px] border border-[var(--heatmap-empty-border)] bg-[var(--heatmap-empty)]" />
            <span className="h-2.5 w-2.5 rounded-[2px] border border-[rgba(var(--accent-green-rgb),0.28)] bg-[rgba(var(--accent-green-rgb),0.24)]" />
            <span className="h-2.5 w-2.5 rounded-[2px] border border-[rgba(var(--accent-green-rgb),0.38)] bg-[rgba(var(--accent-green-rgb),0.48)]" />
            <span className="h-2.5 w-2.5 rounded-[2px] border border-[rgba(var(--accent-green-rgb),0.55)] bg-[rgba(var(--accent-green-rgb),0.74)]" />
            <span className="h-2.5 w-2.5 rounded-[2px] border border-[rgba(var(--accent-green-rgb),0.75)] bg-[var(--accent-green)]" />
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  );
}
