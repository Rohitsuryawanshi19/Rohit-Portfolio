import React, { useEffect, useRef } from 'react';

export interface BlinkingDotsProps {
  coverage?: number;
  jitter?: number;
  dotSize?: number;
  colorFrom?: string;
  colorTo?: string;
  backgroundColor?: string;
  driftSpeed?: number;
  driftAngle?: number;
  vignette?: number;
  brightness?: number;
  cursorInteraction?: boolean;
  className?: string;
}

function parseHexRgb(hex: string, fallback: [number, number, number]): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return fallback;
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function hash2d(ix: number, iy: number): number {
  let h = Math.imul(ix | 0, 374761393) + Math.imul(iy | 0, 668265263);
  h = (h ^ (h >>> 13)) | 0;
  h = Math.imul(h, 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/**
 * Fullscreen canvas background of gently drifting, blinking, color-interpolated dots.
 */
const BlinkingDots: React.FC<BlinkingDotsProps> = ({
  coverage = 0.76,
  jitter = 0.41000000000000003,
  dotSize = 1.1500000000000001,
  colorFrom = '#9f00cc',
  colorTo = '#c401ff',
  backgroundColor = '#000000',
  driftSpeed = 0.04,
  driftAngle = 211,
  vignette = 0.07,
  brightness = 0.55,
  cursorInteraction = false,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const c1 = parseHexRgb(colorFrom, [159, 0, 204]);
    const c2 = parseHexRgb(colorTo, [196, 1, 255]);

    const spacing = 22;
    const rad = (driftAngle * Math.PI) / 180;
    const vx = Math.cos(rad);
    const vy = Math.sin(rad);

    let width = 1;
    let height = 1;
    let dpr = 1;
    let raf = 0;
    let alive = true;
    let clock = 0;
    let last = performance.now();
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();

    const draw = (dt: number) => {
      if (!reduceMotion) clock += dt;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);

      const shiftX = clock * driftSpeed * width;
      const shiftY = clock * driftSpeed * width * (vy / (Math.abs(vx) < 0.01 ? 1 : vx)) * 0;
      const dx = clock * driftSpeed * width * vx;
      const dy = clock * driftSpeed * width * vy;
      void shiftX;
      void shiftY;

      const startCol = Math.floor(-dx / spacing) - 1;
      const startRow = Math.floor(-dy / spacing) - 1;
      const cols = Math.ceil(width / spacing) + 3;
      const rows = Math.ceil(height / spacing) + 3;

      for (let r = 0; r < rows; r++) {
        const gy = startRow + r;
        for (let c = 0; c < cols; c++) {
          const gx = startCol + c;
          if (hash2d(gx, gy) > coverage) continue;

          const jx = (hash2d(gx + 19, gy - 7) - 0.5) * spacing * jitter;
          const jy = (hash2d(gx - 11, gy + 31) - 0.5) * spacing * jitter;
          const x = gx * spacing + spacing * 0.5 + dx + jx;
          const y = gy * spacing + spacing * 0.5 + dy + jy;

          if (x < -4 || x > width + 4 || y < -4 || y > height + 4) continue;

          const speed = 0.6 + hash2d(gx + 47, gy + 13) * 1.9;
          const phase = hash2d(gx - 29, gy + 53) * Math.PI * 2;
          const wave = reduceMotion ? 0.6 : 0.5 + 0.5 * Math.sin(clock * speed + phase);
          let alpha = (0.12 + 0.88 * Math.pow(wave, 2.1)) * brightness;

          if (cursorInteraction && pointer.active) {
            const dist = Math.hypot(x - pointer.x, y - pointer.y);
            if (dist < 140) alpha = Math.min(1, alpha + (1 - dist / 140) * 0.45);
          }

          if (alpha <= 0.01) continue;

          const mixT = hash2d(gx + 71, gy - 41);
          const cr = Math.round(c1[0] + (c2[0] - c1[0]) * mixT);
          const cg = Math.round(c1[1] + (c2[1] - c1[1]) * mixT);
          const cb = Math.round(c1[2] + (c2[2] - c1[2]) * mixT);

          ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${Math.min(1, alpha).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, dotSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (vignette > 0) {
        const outerR = Math.hypot(width, height) * 0.55;
        const grad = ctx.createRadialGradient(
          width * 0.5,
          height * 0.5,
          outerR * 0.25,
          width * 0.5,
          height * 0.5,
          outerR
        );
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(1, `rgba(0,0,0,${Math.min(0.9, vignette * 3.5).toFixed(3)})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      draw(dt);
      if (!reduceMotion && alive) raf = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onResize = () => {
      resize();
      if (reduceMotion) draw(0);
    };

    window.addEventListener('resize', onResize, { passive: true });
    if (cursorInteraction) window.addEventListener('pointermove', onMove, { passive: true });

    if (reduceMotion) {
      draw(0);
    } else {
      raf = window.requestAnimationFrame(tick);
    }

    return () => {
      alive = false;
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      if (cursorInteraction) window.removeEventListener('pointermove', onMove);
    };
  }, [
    backgroundColor,
    brightness,
    colorFrom,
    colorTo,
    coverage,
    cursorInteraction,
    dotSize,
    driftAngle,
    driftSpeed,
    jitter,
    vignette,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`no-print fixed inset-0 z-0 pointer-events-none block h-full w-full ${className}`.trim()}
    />
  );
};

export default BlinkingDots;
