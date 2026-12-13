import React, { useEffect, useRef } from 'react';

export interface DitherCursorProps {
  ditherSize?: number;
  radius?: number;
  exponent?: number;
  decay?: number;
  intensity?: number;
  color?: string;
}

type TrailPoint = {
  x: number;
  y: number;
  life: number;
};

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

// Normalized 4x4 Bayer ordered dithering matrix (0..15 / 16)
const BAYER_4X4 = [
  0 / 16, 8 / 16, 2 / 16, 10 / 16,
  12 / 16, 4 / 16, 14 / 16, 6 / 16,
  3 / 16, 11 / 16, 1 / 16, 9 / 16,
  15 / 16, 7 / 16, 13 / 16, 5 / 16,
];

function parseHexColor(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return [142, 1, 255];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

/**
 * Fullscreen Bayer-dithered cursor trail overlay.
 */
const DitherCursor: React.FC<DitherCursorProps> = ({
  ditherSize = 5,
  radius = 0.04,
  exponent = 0.5,
  decay = 0.019000000000000003,
  intensity = 0.6,
  color = '#8e01ff',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const finePointer = window.matchMedia?.(FINE_POINTER_QUERY)?.matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (!finePointer || reducedMotion) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const [r, g, b] = parseHexColor(color);
    const cell = Math.max(2, Math.round(ditherSize));
    let width = window.innerWidth;
    let height = window.innerHeight;
    let raf = 0;
    let alive = true;
    let lastTime = performance.now();
    const trail: TrailPoint[] = [];
    const lastPos = { x: -9999, y: -9999, active: false };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();

    const addPoint = (x: number, y: number) => {
      if (lastPos.active) {
        const dist = Math.hypot(x - lastPos.x, y - lastPos.y);
        const step = Math.max(6, cell * 1.5);
        const steps = Math.min(12, Math.floor(dist / step));
        for (let i = 1; i <= steps; i++) {
          const t = i / (steps + 1);
          trail.push({
            x: lastPos.x + (x - lastPos.x) * t,
            y: lastPos.y + (y - lastPos.y) * t,
            life: 0.75 + 0.25 * t,
          });
        }
      }
      trail.push({ x, y, life: 1 });
      if (trail.length > 90) trail.splice(0, trail.length - 90);
      lastPos.x = x;
      lastPos.y = y;
      lastPos.active = true;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive) return;
      const dtFrames = Math.min(3, Math.max(0.25, (now - lastTime) / 16.667));
      lastTime = now;

      const decayStep = decay * dtFrames;
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= decayStep;
        if (trail[i].life <= 0.01) trail.splice(i, 1);
      }

      ctx.clearRect(0, 0, width, height);

      if (trail.length > 0) {
        const pxRadius = Math.max(18, Math.max(width, height) * radius);
        const radiusSq = pxRadius * pxRadius;

        let minX = width;
        let minY = height;
        let maxX = 0;
        let maxY = 0;
        for (const pt of trail) {
          if (pt.x - pxRadius < minX) minX = pt.x - pxRadius;
          if (pt.y - pxRadius < minY) minY = pt.y - pxRadius;
          if (pt.x + pxRadius > maxX) maxX = pt.x + pxRadius;
          if (pt.y + pxRadius > maxY) maxY = pt.y + pxRadius;
        }

        const startCol = Math.max(0, Math.floor(minX / cell));
        const startRow = Math.max(0, Math.floor(minY / cell));
        const endCol = Math.min(Math.ceil(width / cell), Math.ceil(maxX / cell));
        const endRow = Math.min(Math.ceil(height / cell), Math.ceil(maxY / cell));

        const block = Math.max(1, cell - 1);

        for (let row = startRow; row <= endRow; row++) {
          const cy = row * cell + cell * 0.5;
          const bRow = (row & 3) * 4;
          for (let col = startCol; col <= endCol; col++) {
            const cx = col * cell + cell * 0.5;
            let field = 0;

            for (let i = 0; i < trail.length; i++) {
              const pt = trail[i];
              const dx = cx - pt.x;
              const dy = cy - pt.y;
              const d2 = dx * dx + dy * dy;
              if (d2 >= radiusSq) continue;
              const norm = 1 - Math.sqrt(d2) / pxRadius;
              const val = Math.pow(norm, exponent) * pt.life * intensity;
              if (val > field) field = val;
            }

            if (field <= 0.02) continue;
            const threshold = BAYER_4X4[bRow + (col & 3)];
            if (field > threshold) {
              const alpha = Math.min(0.92, field * 1.15);
              ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
              ctx.fillRect(col * cell, row * cell, block, block);
            }
          }
        }
      }

      if (trail.length > 0 && alive) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (raf || !alive) return;
      lastTime = performance.now();
      raf = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      addPoint(e.clientX, e.clientY);
      wake();
    };

    const onLeave = () => {
      lastPos.active = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      alive = false;
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', resize);
    };
  }, [color, decay, ditherSize, exponent, intensity, radius]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9998]"
    />
  );
};

export default DitherCursor;
