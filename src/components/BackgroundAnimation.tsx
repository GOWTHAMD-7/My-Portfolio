import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  z: number;
  pz: number;
  alpha: number;
}

interface BackgroundAnimationProps {
  theme: 'night' | 'day';
}

const STAR_COUNT = 180;
const DEPTH = 1000;
const SPEED = 4.2;

export function BackgroundAnimation({ theme }: BackgroundAnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<'night' | 'day'>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    let animationId = 0;
    let width = 0;
    let height = 0;
    let cx = 0;
    let cy = 0;

    const resetStar = (star: Star, randomZ = false) => {
      star.x = (Math.random() - 0.5) * width * 1.8;
      star.y = (Math.random() - 0.5) * height * 1.8;
      star.z = randomZ ? Math.random() * DEPTH : DEPTH;
      star.pz = star.z;
      star.alpha = 0.35 + Math.random() * 0.55;
    };

    const stars: Star[] = Array.from({ length: STAR_COUNT }, () => ({
      x: 0,
      y: 0,
      z: DEPTH,
      pz: DEPTH,
      alpha: 0.6,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      cx = width * 0.58;
      cy = height * 0.46;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars.forEach((star) => resetStar(star, true));
    };

    const draw = () => {
      const isDay = themeRef.current === 'day';
      ctx.fillStyle = isDay ? '#f6f7f9' : '#000000';
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= SPEED;

        if (s.z <= 1) {
          resetStar(s, false);
          continue;
        }

        const sx = (s.x / s.z) * 420 + cx;
        const sy = (s.y / s.z) * 420 + cy;
        const px = (s.x / s.pz) * 420 + cx;
        const py = (s.y / s.pz) * 420 + cy;

        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) {
          resetStar(s, false);
          continue;
        }

        const proximity = 1 - s.z / DEPTH;
        const opacity = isDay
          ? Math.min(0.36, proximity * s.alpha * 0.48)
          : Math.min(0.85, proximity * s.alpha);
        ctx.strokeStyle = isDay
          ? `rgba(15, 23, 42, ${opacity.toFixed(3)})`
          : `rgba(226, 232, 240, ${opacity.toFixed(3)})`;
        ctx.lineWidth = 0.6 + proximity * 1.6;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }

      animationId = requestAnimationFrame(draw);
    };

    resize();
    animationId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg-page)] transition-colors duration-300"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
