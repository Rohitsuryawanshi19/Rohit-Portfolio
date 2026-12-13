import React, { useEffect, useRef } from 'react';

export interface LuminousTypeProps {
  text: string;
  as?: 'p' | 'span' | 'div' | 'h1' | 'h2' | 'h3';
  tint?: string;
  coreColor?: string;
  baseOpacity?: number;
  radiusPx?: number;
  follow?: number;
  trail?: number;
  className?: string;
}

/**
 * Renders text at a subtle base opacity illuminated by a smooth tracking + trailing spotlight.
 */
const LuminousType: React.FC<LuminousTypeProps> = ({
  text,
  as: Tag = 'p',
  tint = '#B19EEF',
  coreColor = '#ffffff',
  baseOpacity = 0.52,
  radiusPx = 120,
  follow = 0.45,
  trail = 0.5,
  className = '',
}) => {
  const wrapRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const overlay = overlayRef.current;
    if (!wrap || !overlay) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reducedMotion) return undefined;

    let raf = 0;
    let alive = true;
    let visible = true;
    let inside = false;
    let last = performance.now();
    let clock = 0;
    let rect = wrap.getBoundingClientRect();

    const target = { x: rect.width * 0.35, y: rect.height * 0.5 };
    const light = { x: target.x, y: target.y };
    const ghost = { x: target.x, y: target.y };

    const updateRect = () => {
      rect = wrap.getBoundingClientRect();
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive || !visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      if (!inside) {
        clock += dt;
        target.x = rect.width * (0.5 + 0.42 * Math.sin(clock * 0.85));
        target.y = rect.height * (0.5 + 0.28 * Math.cos(clock * 1.2));
      }

      const mainFactor = 1 - Math.exp(-dt * (6 + follow * 18));
      const trailFactor = 1 - Math.exp(-dt * Math.max(2, (1 - trail * 0.7) * 10));

      light.x += (target.x - light.x) * mainFactor;
      light.y += (target.y - light.y) * mainFactor;
      ghost.x += (light.x - ghost.x) * trailFactor;
      ghost.y += (light.y - ghost.y) * trailFactor;

      overlay.style.setProperty('--lx', `${light.x.toFixed(1)}px`);
      overlay.style.setProperty('--ly', `${light.y.toFixed(1)}px`);
      overlay.style.setProperty('--gx', `${ghost.x.toFixed(1)}px`);
      overlay.style.setProperty('--gy', `${ghost.y.toFixed(1)}px`);

      raf = window.requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf && alive && visible) {
        last = performance.now();
        raf = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      updateRect();
      inside = true;
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      wake();
    };

    const onLeave = () => {
      inside = false;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    io.observe(wrap);

    const ro = new ResizeObserver(updateRect);
    ro.observe(wrap);

    wrap.addEventListener('pointermove', onMove, { passive: true });
    wrap.addEventListener('pointerenter', onMove, { passive: true });
    wrap.addEventListener('pointerleave', onLeave, { passive: true });

    wake();

    return () => {
      alive = false;
      if (raf) window.cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerenter', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, [follow, trail]);

  const gradient = [
    `radial-gradient(${radiusPx}px circle at var(--lx, 35%) var(--ly, 50%), ${coreColor} 0%, ${tint} 48%, transparent 100%)`,
    `radial-gradient(${Math.round(radiusPx * 1.35)}px circle at var(--gx, 35%) var(--gy, 50%), ${tint}cc 0%, transparent 100%)`,
  ].join(', ');

  return (
    <Tag
      ref={wrapRef as React.RefObject<never>}
      className={`relative select-text ${className}`.trim()}
    >
      <span style={{ opacity: baseOpacity }}>{text}</span>
      <span
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          color: 'transparent',
          backgroundImage: gradient,
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
        }}
      >
        {text}
      </span>
    </Tag>
  );
};

export default LuminousType;
