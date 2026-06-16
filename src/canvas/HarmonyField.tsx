import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ACCENTS } from '../theme/bookColors';

/**
 * A field of soft, colourful "notes" that drift slowly, periodically settle
 * into a harmonious lattice (the instruments finding the same note), then
 * disperse again. Canvas 2D, rAF-driven, capped, pauses when hidden.
 *
 * Respects prefers-reduced-motion: renders a single calm, static arrangement.
 */
export function HarmonyField({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    interface Note {
      x: number;
      y: number;
      hx: number; // home (lattice) position
      hy: number;
      vx: number;
      vy: number;
      r: number;
      color: string;
      phase: number;
    }

    let notes: Note[] = [];

    const isMobile = () => window.innerWidth < 760;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fewer notes on small screens for performance.
      const count = isMobile() ? 26 : 54;
      const cols = Math.ceil(Math.sqrt(count * (width / Math.max(height, 1))));
      const rows = Math.ceil(count / cols);
      const cellW = width / (cols + 1);
      const cellH = height / (rows + 1);

      notes = Array.from({ length: count }, (_, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const hx = cellW * (col + 1) + (Math.random() - 0.5) * cellW * 0.25;
        const hy = cellH * (row + 1) + (Math.random() - 0.5) * cellH * 0.25;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          hx,
          hy,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          r: (isMobile() ? 10 : 16) + Math.random() * (isMobile() ? 14 : 26),
          color: ACCENTS[i % ACCENTS.length],
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const drawNote = (n: Note, t: number) => {
      const pulse = 1 + Math.sin(t * 0.0012 + n.phase) * 0.08;
      const r = n.r * pulse;
      const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r);
      g.addColorStop(0, hexA(n.color, 0.6));
      g.addColorStop(0.55, hexA(n.color, 0.26));
      g.addColorStop(1, hexA(n.color, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    // Reduced motion: draw one calm settled arrangement, no animation loop.
    if (reduced) {
      build();
      ctx.clearRect(0, 0, width, height);
      notes.forEach((n) => {
        n.x = n.hx;
        n.y = n.hy;
        drawNote(n, 0);
      });
      return () => {};
    }

    // Cycle: ~7s drifting, ease into lattice, hold, then disperse.
    const PERIOD = 16000;

    const frame = (t: number) => {
      const cycle = (t % PERIOD) / PERIOD; // 0..1
      // settle factor: 0 = free drift, 1 = fully in lattice
      let settle = 0;
      if (cycle > 0.35 && cycle < 0.7) {
        settle = smooth((cycle - 0.35) / 0.35);
      } else if (cycle >= 0.7 && cycle < 0.82) {
        settle = 1;
      } else if (cycle >= 0.82 && cycle < 1) {
        settle = 1 - smooth((cycle - 0.82) / 0.18);
      }

      ctx.clearRect(0, 0, width, height);

      for (const n of notes) {
        // Free drift
        n.x += n.vx;
        n.y += n.vy;
        // Gentle wrap
        if (n.x < -60) n.x = width + 60;
        if (n.x > width + 60) n.x = -60;
        if (n.y < -60) n.y = height + 60;
        if (n.y > height + 60) n.y = -60;
        // Pull toward home as settle rises
        if (settle > 0) {
          n.x += (n.hx - n.x) * 0.04 * settle;
          n.y += (n.hy - n.y) * 0.04 * settle;
        }
        drawNote(n, t);
      }

      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 150);
    };

    build();
    start();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      window.clearTimeout(resizeTimer);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  );
}

function smooth(x: number): number {
  const c = Math.min(Math.max(x, 0), 1);
  return c * c * (3 - 2 * c);
}

// "#RRGGBB" + alpha -> rgba()
function hexA(hex: string, a: number): string {
  const v = hex.replace('#', '');
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}
