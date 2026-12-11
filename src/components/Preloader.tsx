import { useCallback, useEffect, useRef, useState } from 'react';
import { Quantum } from 'ldrs/react';
import 'ldrs/react/Quantum.css';

interface PreloaderProps {
  onComplete: () => void;
  theme: 'night' | 'day';
}

const LOAD_DURATION_MS = 2000;
const READY_HOLD_MS = 180;
const EXIT_DURATION_MS = 650;

export function Preloader({ onComplete, theme }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'ready' | 'exiting'>('loading');
  const timersRef = useRef<number[]>([]);
  const exitedRef = useRef(false);

  const triggerExit = useCallback(() => {
    if (exitedRef.current) {
      return;
    }
    exitedRef.current = true;
    setPhase('exiting');
    const exitTimer = window.setTimeout(onComplete, EXIT_DURATION_MS);
    timersRef.current.push(exitTimer);
  }, [onComplete]);

  useEffect(() => {
    exitedRef.current = false;
    setProgress(0);
    setPhase('loading');

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      if (exitedRef.current) {
        return;
      }

      const elapsed = now - startTime;
      const t = Math.min(elapsed / LOAD_DURATION_MS, 1);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setPhase('ready');
        const holdTimer = window.setTimeout(triggerExit, READY_HOLD_MS);
        timersRef.current.push(holdTimer);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      document.body.style.overflow = previousOverflow;
    };
  }, [triggerExit]);

  const statusText =
    phase === 'ready' || phase === 'exiting'
      ? '200 OK · ready'
      : progress < 40
        ? 'initializing runtime'
        : progress < 80
          ? 'hydrating portfolio'
          : 'finalizing UI';

  const isDay = theme === 'day';

  return (
    <div
      className={`fixed inset-0 z-[9999] grid grid-rows-[auto_1fr_auto] bg-[var(--bg-page)] p-[clamp(20px,4vw,40px)] transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'exiting' ? 'pointer-events-none -translate-y-full opacity-95' : 'translate-y-0 opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-[length:42px_42px] [mask-image:radial-gradient(circle_at_center,black_35%,transparent_80%)] ${
          isDay
            ? 'bg-[linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.05)_1px,transparent_1px)]'
            : 'bg-[linear-gradient(rgba(226,232,240,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(226,232,240,0.04)_1px,transparent_1px)]'
        }`}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[min(440px,80vw)] w-[min(440px,80vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(var(--accent-green-rgb),0.08),transparent_68%)] blur-[44px]"
        aria-hidden="true"
      />

      <div className="relative z-[1] flex items-center justify-between font-mono">
        <span className="inline-flex items-center gap-2 text-sm tracking-[0.04em] text-[var(--text-silver)]">
          <span className="h-[7px] w-[7px] animate-[blink_1.6s_ease-in-out_infinite] rounded-full bg-[var(--accent-green)] shadow-[0_0_10px_var(--accent-green)]" />
          gowtham.dev
        </span>
      </div>

      <div className="relative z-[1] flex flex-col items-center justify-center gap-6 text-center">
        <div className="preloader-quantum-stage relative grid h-[124px] w-[124px] place-items-center drop-shadow-[0_0_24px_rgba(var(--accent-green-rgb),0.22)]">
          <Quantum size={108} speed={1.75} color={isDay ? '#0f172a' : '#d6dce6'} />
        </div>

        <p className="m-0 font-mono text-[clamp(16px,2vw,20px)] tracking-[0.02em] text-[var(--text-silver)]">
          <span className="text-[var(--accent-green)]">&gt;</span> {statusText}
        </p>

        <div
          className="h-[3.5px] w-[min(300px,76vw)] overflow-hidden rounded-full bg-[var(--bar-track)]"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,var(--text-muted),var(--text-silver),var(--accent-green))] shadow-[0_0_12px_rgba(var(--accent-green-rgb),0.45)] transition-[width] duration-[80ms] ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="relative z-[1] flex items-center justify-between font-mono">
        <span className="text-[13.5px] text-[var(--text-muted)]">// portfolio.build</span>
        <span
          className={`font-display text-[clamp(44px,7.5vw,72px)] font-bold leading-none tracking-[-0.03em] bg-clip-text text-transparent ${
            isDay
              ? 'bg-[linear-gradient(120deg,#0f172a,#475569)]'
              : 'bg-[linear-gradient(120deg,#ffffff,#9ba3b0)]'
          }`}
        >
          {String(progress).padStart(2, '0')}%
        </span>
      </div>
    </div>
  );
}
