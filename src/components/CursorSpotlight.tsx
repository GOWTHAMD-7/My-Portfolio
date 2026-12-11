import { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'interactive' | 'techtext';

interface CursorSpotlightProps {
  theme: 'night' | 'day';
}

export function CursorSpotlight({ theme }: CursorSpotlightProps) {
  const [enabled, setEnabled] = useState(false);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<'night' | 'day'>(theme);
  const refreshCursorRef = useRef<() => void>(() => {});

  useEffect(() => {
    themeRef.current = theme;
    refreshCursorRef.current();
  }, [theme]);

  useEffect(() => {
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (!finePointer) {
      return;
    }
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const aura = auraRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!aura || !ring || !dot) {
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    let rafId = 0;
    let active = false;
    let isPressed = false;
    let mode: CursorMode = 'default';

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.4;
    let auraX = targetX;
    let auraY = targetY;
    let ringX = targetX;
    let ringY = targetY;

    const applyModeStyles = () => {
      const scale = isPressed ? 0.78 : 1;
      const isDay = themeRef.current === 'day';
      const greenRgb = '37, 99, 235';
      const neutralRing = isDay ? 'rgba(15, 23, 42, 0.4)' : 'rgba(215, 222, 235, 0.55)';

      if (mode === 'interactive') {
        ring.style.width = '52px';
        ring.style.height = '52px';
        ring.style.borderRadius = '9999px';
        ring.style.borderColor = `rgba(${greenRgb}, 0.85)`;
        ring.style.borderStyle = 'solid';
        ring.style.backgroundColor = `rgba(${greenRgb}, 0.08)`;
        ring.style.boxShadow = `0 0 20px rgba(${greenRgb}, 0.2)`;
        dot.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${
          isPressed ? 1.3 : 0.75
        })`;
      } else if (mode === 'techtext') {
        ring.style.width = '44px';
        ring.style.height = '44px';
        ring.style.borderRadius = '8px';
        ring.style.borderColor = `rgba(${greenRgb}, 0.8)`;
        ring.style.borderStyle = 'dashed';
        ring.style.backgroundColor = `rgba(${greenRgb}, 0.05)`;
        ring.style.boxShadow = `0 0 16px rgba(${greenRgb}, 0.16)`;
        dot.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${
          isPressed ? 1.25 : 0.9
        })`;
      } else {
        ring.style.width = '34px';
        ring.style.height = '34px';
        ring.style.borderRadius = '9999px';
        ring.style.borderColor = neutralRing;
        ring.style.borderStyle = 'solid';
        ring.style.backgroundColor = 'transparent';
        ring.style.boxShadow = 'none';
        dot.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${
          isPressed ? 1.4 : 1
        })`;
      }

      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale})`;
    };

    refreshCursorRef.current = applyModeStyles;

    const detectMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) {
        return 'default';
      }
      if (target.closest('[role="img"][aria-label="GOWTHAM D"]')) {
        return 'techtext';
      }
      if (target.closest('a, button, [role="button"], [role="tab"], input, select, textarea')) {
        return 'interactive';
      }
      return 'default';
    };

    const updateCardBorders = (x: number, y: number, visible: boolean) => {
      const cards = document.querySelectorAll<HTMLElement>('[data-spotlight-card]');
      cards.forEach((card) => {
        if (!visible) {
          card.style.setProperty('--spot-card-x', '-999px');
          card.style.setProperty('--spot-card-y', '-999px');
          return;
        }
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-card-x', `${(x - rect.left).toFixed(1)}px`);
        card.style.setProperty('--spot-card-y', `${(y - rect.top).toFixed(1)}px`);
      });
    };

    const tick = () => {
      rafId = 0;

      auraX += (targetX - auraX) * 0.14;
      auraY += (targetY - auraY) * 0.14;
      ringX += (targetX - ringX) * 0.24;
      ringY += (targetY - ringY) * 0.24;

      aura.style.transform = `translate3d(${auraX.toFixed(1)}px, ${auraY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      applyModeStyles();
      updateCardBorders(auraX, auraY, active);

      const settled =
        Math.abs(targetX - auraX) < 0.25 &&
        Math.abs(targetY - auraY) < 0.25 &&
        Math.abs(targetX - ringX) < 0.25 &&
        Math.abs(targetY - ringY) < 0.25;

      if (!settled) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        return;
      }
      targetX = event.clientX;
      targetY = event.clientY;
      mode = detectMode(event.target);

      if (!active) {
        active = true;
        auraX = targetX;
        auraY = targetY;
        ringX = targetX;
        ringY = targetY;
        aura.style.opacity = '1';
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }

      applyModeStyles();
      wake();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        return;
      }
      isPressed = true;
      applyModeStyles();
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        return;
      }
      isPressed = false;
      applyModeStyles();
    };

    const onPointerLeave = () => {
      active = false;
      isPressed = false;
      aura.style.opacity = '0';
      ring.style.opacity = '0';
      dot.style.opacity = '0';
      updateCardBorders(0, 0, false);
    };

    const onScroll = () => {
      if (active) {
        updateCardBorders(auraX, auraY, true);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      refreshCursorRef.current = () => {};
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      {/* Background ambient spotlight aura */}
      <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
        <div
          ref={auraRef}
          className="h-[440px] w-[440px] rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
          style={{
            background:
              theme === 'day'
                ? 'radial-gradient(circle, rgba(37, 99, 235, 0.09) 0%, rgba(15, 23, 42, 0.03) 32%, transparent 68%)'
                : 'radial-gradient(circle, rgba(37, 99, 235, 0.11) 0%, rgba(215, 222, 235, 0.04) 28%, transparent 68%)',
          }}
        />
      </div>

      {/* Custom precision cursor */}
      <div className="pointer-events-none fixed inset-0 z-[10000] overflow-hidden" aria-hidden="true">
        <div
          ref={ringRef}
          className="fixed top-0 left-0 h-[34px] w-[34px] rounded-full border-[1.5px] opacity-0 transition-[width,height,border-radius,border-color,background-color,box-shadow,opacity] duration-200 ease-out will-change-transform"
        />
        <div
          ref={dotRef}
          className="fixed top-0 left-0 h-[7px] w-[7px] rounded-full bg-[var(--accent-green)] opacity-0 shadow-[0_0_10px_var(--accent-green)] transition-opacity duration-200 will-change-transform"
        />
      </div>
    </>
  );
}
