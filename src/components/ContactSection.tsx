import { useMemo, useState } from 'react';
import { SocialLinks } from './SocialLinks';

interface ContactSectionProps {
  email: string;
  github: string;
  linkedin: string;
  leetcode: string;
  instagram: string;
  calendly: string;
}

interface CalendarCell {
  date: Date;
  day: number;
  inCurrentMonth: boolean;
  isPast: boolean;
}

const MONTH_LABELS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function buildMonthGrid(year: number, month: number, today: Date): CalendarCell[] {
  const firstOfMonth = new Date(year, month, 1);
  const startDow = firstOfMonth.getDay();
  const gridStart = new Date(year, month, 1 - startDow);

  const cells: CalendarCell[] = [];
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  for (let i = 0; i < 42; i += 1) {
    const cellDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
    cells.push({
      date: cellDate,
      day: cellDate.getDate(),
      inCurrentMonth: cellDate.getMonth() === month && cellDate.getFullYear() === year,
      isPast: cellDate.getTime() < todayMidnight.getTime(),
    });
  }

  return cells;
}

function formatCalendlyUrl(baseUrl: string, date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}month=${yyyy}-${mm}&date=${yyyy}-${mm}-${dd}`;
}

export function ContactSection({ email, github, linkedin, leetcode, instagram, calendly }: ContactSectionProps) {
  const today = useMemo(() => new Date(), []);
  const [viewDate, setViewDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<Date>(
    () => new Date(today.getFullYear(), today.getMonth(), today.getDate()),
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const cells = useMemo(
    () => buildMonthGrid(viewDate.getFullYear(), viewDate.getMonth(), today),
    [viewDate, today],
  );

  const formattedSelected = `${MONTH_LABELS[selectedDate.getMonth()].slice(0, 3)} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}`;
  const calendlyBookingUrl = formatCalendlyUrl(calendly, selectedDate);

  const shiftMonth = (delta: number) => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section
      className="scroll-mt-16 pt-24 pb-20 max-[820px]:py-[72px]"
      id="contact"
      data-route="/contact"
    >
      <div className="reveal">
        <p className="m-0 mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-green)] before:h-px before:w-5 before:bg-[var(--accent-green)] before:content-['']">
          contact
        </p>
      </div>

      <div
        data-spotlight-card
        className="reveal delay-100 overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[image:var(--card-bg)] shadow-[var(--card-shadow)]"
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--divider-soft)] px-6 py-4 sm:px-8">
          <div className="flex items-center gap-2.5 font-mono text-xs">
            <span className="font-semibold text-[var(--accent-green)]">GET</span>
            <span className="text-[var(--text-silver)]">/contact/schedule</span>
            <span className="text-[var(--text-muted)] opacity-40" aria-hidden="true">
              ·
            </span>
            <span className="text-[var(--text-muted)]">30 min · Google Meet</span>
          </div>


        </div>

        {/* Two-column body */}
        <div className="grid grid-cols-[1.08fr_0.92fr] gap-8 p-6 sm:p-8 lg:gap-12 lg:p-10 max-[920px]:grid-cols-1">
          {/* Left copy & actions */}
          <div className="flex flex-col justify-between gap-8">
            <div>
              <h2 className="m-0 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)]">
                Got a role, idea, or{' '}
                <span className="text-[var(--accent-green)]">system to build?</span>
              </h2>

              <p className="mt-5 mb-0 max-w-[48ch] text-[1rem] leading-[1.75] text-[var(--text-muted)]">
                Whether you&apos;re hiring a backend or full-stack intern, building an AI-driven product, or want to
                chat engineering—pick a date on the calendar or drop an email directly.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 max-[480px]:flex-col max-[480px]:items-stretch">
                <a
                  href={calendlyBookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[image:var(--btn-primary-bg)] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[var(--btn-primary-text)] shadow-[var(--card-shadow)] transition-[transform,background,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[var(--btn-primary-hover)] hover:bg-none"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  Schedule 30-Min Call
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  href={`mailto:${email}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--card-border-hover)] bg-[var(--pill-bg)] px-6 py-3 font-mono text-xs font-medium text-[var(--text-primary)] transition-[transform,border-color,background] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-green)] hover:bg-[var(--pill-hover-bg)]"
                >
                  <svg className="h-4 w-4 text-[var(--text-silver)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  Email Me
                </a>
              </div>
            </div>

            <div className="border-t border-[var(--divider-soft)] pt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Direct &amp; Socials
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="cursor-pointer rounded-md px-2 py-0.5 font-mono text-[11.5px] text-[var(--text-silver)] transition-colors duration-150 hover:bg-[var(--pill-hover-bg)] hover:text-[var(--accent-green)]"
                >
                  {copiedEmail ? 'Copied email ✓' : `${email} · copy`}
                </button>
              </div>

              <SocialLinks github={github} linkedin={linkedin} leetcode={leetcode} instagram={instagram} />
            </div>
          </div>

          {/* Right: Interactive Calendly Date Picker Card */}
          <div data-spotlight-card className="rounded-xl border border-[var(--card-border)] bg-[var(--card-inner-bg)] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--divider-soft)] pb-3.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Pick a Day · Calendly
              </span>
              <span className="rounded border border-[rgba(var(--accent-green-rgb),0.28)] bg-[rgba(var(--accent-green-rgb),0.09)] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[var(--accent-green)]">
                IST · GMT+5:30
              </span>
            </div>

            <div className="mt-4 mb-4 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                aria-label="Previous month"
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-[var(--card-border)] bg-[var(--pill-bg)] font-mono text-xs text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--accent-green)] hover:text-[var(--text-primary)]"
              >
                ‹
              </button>
              <span className="font-display text-sm font-semibold tracking-[0.02em] text-[var(--text-primary)]">
                {MONTH_LABELS[viewDate.getMonth()]} {viewDate.getFullYear()}
              </span>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Next month"
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-[var(--card-border)] bg-[var(--pill-bg)] font-mono text-xs text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--accent-green)] hover:text-[var(--text-primary)]"
              >
                ›
              </button>
            </div>

            <div className="mb-1.5 grid grid-cols-7 gap-1 text-center font-mono text-[10.5px] font-medium text-[var(--text-muted)]">
              {WEEKDAYS.map((day) => (
                <span key={day} className="py-1">
                  {day}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs">
              {cells.map((cell) => {
                const selected = isSameDay(cell.date, selectedDate);
                const isToday = isSameDay(cell.date, today);
                const disabled = !cell.inCurrentMonth || cell.isPast;

                return (
                  <button
                    key={cell.date.toISOString()}
                    type="button"
                    disabled={disabled}
                    onClick={() => setSelectedDate(cell.date)}
                    aria-label={`Select ${MONTH_LABELS[cell.date.getMonth()]} ${cell.day}, ${cell.date.getFullYear()}`}
                    aria-pressed={selected}
                    className={`mx-auto grid h-9 w-9 place-items-center rounded-lg tabular-nums transition-[background-color,color,border-color,box-shadow] duration-150 ${
                      selected
                        ? 'cursor-pointer bg-[var(--accent-green)] font-bold text-[var(--accent-green-contrast)] shadow-[0_0_18px_rgba(var(--accent-green-rgb),0.3)]'
                        : disabled
                          ? 'cursor-default text-[var(--calendar-disabled)]'
                          : isToday
                            ? 'cursor-pointer border border-[rgba(var(--accent-green-rgb),0.6)] font-semibold text-[var(--accent-green)] hover:bg-[rgba(var(--accent-green-rgb),0.15)]'
                            : 'cursor-pointer text-[var(--text-silver)] hover:bg-[var(--pill-hover-bg)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--divider-soft)] pt-3.5 font-mono text-[11px]">
              <span className="text-[var(--text-muted)]">
                Date: <strong className="text-[var(--text-primary)]">{formattedSelected}</strong>
              </span>
              <a
                href={calendlyBookingUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[var(--accent-green)] hover:underline"
              >
                Pick time on Calendly ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
