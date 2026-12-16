import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface ConcaveCarouselItem {
  key: string;
  title?: string;
  content: React.ReactNode;
}

export interface ConcaveCarouselProps {
  items: ConcaveCarouselItem[];
  aspect?: number;
  size?: number;
  curvature?: number;
  distance?: number;
  gap?: number;
  radius?: number;
  dim?: number;
  autoDrift?: number;
  getScrollProgress?: () => number;
  resetToken?: string | number;
  onActiveChange?: (index: number) => void;
  className?: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const wrapIndex = (index: number, count: number) =>
  ((index % count) + count) % count;

const wrapOffset = (offset: number, count: number) => {
  const half = count / 2;
  let wrapped = ((offset + half) % count + count) % count - half;
  if (wrapped < -half) wrapped += count;
  return wrapped;
};

const ConcaveCarousel: React.FC<ConcaveCarouselProps> = ({
  items,
  aspect = 2,
  size = 0.53,
  curvature = 1.15,
  distance = 3.2,
  gap = 10,
  radius = 11,
  dim = 0.3,
  autoDrift = 0.22,
  getScrollProgress,
  resetToken,
  onActiveChange,
  className = '',
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduceMotion = useReducedMotion() ?? false;

  const [activeIndex, setActiveIndex] = useState(0);
  const [stageWidth, setStageWidth] = useState(1120);

  const count = items.length;
  const loopEnabled = count >= 4;

  const animRef = useRef({
    current: 0,
    target: 0,
    lastProgress: null as number | null,
    lastInteraction: 0,
    hovered: false,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragStartTarget: 0,
    dragMoved: false,
    pointerId: null as number | null,
    activeReported: 0,
    cardStepPx: 610,
    maxLinear: Math.max(0, count - 1),
  });

  const propsRef = useRef({
    count,
    loopEnabled,
    aspect,
    size,
    curvature,
    distance,
    gap,
    dim,
    autoDrift,
    reduceMotion,
    getScrollProgress,
    onActiveChange,
  });

  propsRef.current = {
    count,
    loopEnabled,
    aspect,
    size,
    curvature,
    distance,
    gap,
    dim,
    autoDrift,
    reduceMotion,
    getScrollProgress,
    onActiveChange,
  };

  useEffect(() => {
    animRef.current.maxLinear = Math.max(0, count - 1);
    animRef.current.current = 0;
    animRef.current.target = 0;
    animRef.current.activeReported = 0;
    animRef.current.lastProgress = getScrollProgress ? getScrollProgress() : null;
    setActiveIndex(0);
  }, [count, resetToken, getScrollProgress]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = el.clientWidth;
      if (next > 0) setStageWidth(next);
    };

    updateWidth();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth);
      return () => window.removeEventListener('resize', updateWidth);
    }

    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isCompact = stageWidth < 680;
  const effectiveSize = isCompact ? 0.88 : size;
  const cardWidth = Math.max(260, stageWidth * effectiveSize);
  const rawCardHeight = cardWidth / Math.max(0.5, aspect);
  const cardHeight = isCompact ? Math.max(360, rawCardHeight) : Math.max(320, rawCardHeight);

  const safeCurvature = clamp(curvature, 0.1, 1.8);
  const arcRadius = (cardWidth * 1.45) / safeCurvature;
  const stepAngle = (cardWidth + gap) / arcRadius;
  const perspectivePx = Math.max(arcRadius + 460, cardWidth * distance * 0.78);

  animRef.current.cardStepPx = cardWidth + gap;

  const goToRelative = useCallback((deltaSteps: number) => {
    const state = animRef.current;
    const { count: n, loopEnabled: loop } = propsRef.current;
    if (n <= 1) return;

    state.lastInteraction = performance.now();
    const base = Math.round(state.target);
    const next = base + deltaSteps;
    state.target = loop ? next : clamp(next, 0, n - 1);
  }, []);

  const goToIndex = useCallback((idx: number) => {
    const state = animRef.current;
    const { count: n, loopEnabled: loop } = propsRef.current;
    if (n <= 1) return;

    state.lastInteraction = performance.now();
    if (!loop) {
      state.target = clamp(idx, 0, n - 1);
      return;
    }

    const currentMod = wrapIndex(Math.round(state.target), n);
    const diff = wrapOffset(idx - currentMod, n);
    state.target = Math.round(state.target) + diff;
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTime = 0;

    const applyTransforms = (pos: number) => {
      const {
        count: n,
        loopEnabled: loop,
        dim: dimAmount,
        reduceMotion: reduced,
        onActiveChange: notify,
      } = propsRef.current;

      if (n === 0) return;

      const nearestInt = loop
        ? wrapIndex(Math.round(pos), n)
        : clamp(Math.round(pos), 0, n - 1);

      if (nearestInt !== animRef.current.activeReported) {
        animRef.current.activeReported = nearestInt;
        setActiveIndex(nearestInt);
        notify?.(nearestInt);
      }

      for (let i = 0; i < n; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const rawOffset = i - pos;
        const offset = loop ? wrapOffset(rawOffset, n) : rawOffset;
        const absOffset = Math.abs(offset);
        const theta = offset * stepAngle;
        const clampedTheta = clamp(theta, -Math.PI * 0.46, Math.PI * 0.46);

        const x = arcRadius * Math.sin(clampedTheta);
        const z = reduced
          ? 0
          : arcRadius * (1 - Math.cos(clampedTheta)) * 1.15 - absOffset * 6;
        const rotateYDeg = reduced ? 0 : (-clampedTheta * 180) / Math.PI;

        const dimStrength = clamp(dimAmount * Math.min(absOffset, 1.45), 0, 0.85);
        const brightness = 1 - dimStrength;
        const opacity =
          absOffset > 2.25
            ? 0
            : clamp(1 - Math.max(0, absOffset - 1.1) * 0.6 - dimStrength * 0.35, 0.08, 1);

        const isCentered = absOffset < 0.32;
        const zIndex = Math.round(100 - absOffset * 12);

        el.style.transform = `translate3d(${x.toFixed(2)}px, 0px, ${z.toFixed(2)}px) rotateY(${rotateYDeg.toFixed(2)}deg)`;
        el.style.filter = `brightness(${brightness.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = absOffset > 1.85 ? 'none' : 'auto';
        el.style.cursor = isCentered ? 'auto' : 'pointer';
        el.dataset.centered = isCentered ? 'true' : 'false';
      }
    };

    const tick = (now: number) => {
      const dt = lastTime ? clamp((now - lastTime) / 1000, 0.001, 0.05) : 1 / 60;
      lastTime = now;

      const state = animRef.current;
      const {
        count: n,
        loopEnabled: loop,
        autoDrift: drift,
        reduceMotion: reduced,
        getScrollProgress: readProgress,
      } = propsRef.current;

      if (readProgress && n > 1) {
        const progress = clamp(readProgress(), 0, 1);
        if (state.lastProgress === null) {
          state.lastProgress = progress;
        } else {
          const deltaP = progress - state.lastProgress;
          if (Math.abs(deltaP) > 1e-5) {
            state.lastProgress = progress;
            state.lastInteraction = now;
            const travelCards = Math.max(1, n - 1);
            const nextTarget = state.target + deltaP * travelCards;
            state.target = loop ? nextTarget : clamp(nextTarget, 0, n - 1);
          }
        }
      }

      const idleMs = now - state.lastInteraction;
      if (
        drift > 0 &&
        !reduced &&
        !state.hovered &&
        !state.dragging &&
        n > 1 &&
        idleMs > 950
      ) {
        if (loop) {
          state.target += drift * dt;
        } else {
          // Gentle ping-pong within bounds when filtered to <= 3 cards
          const next = state.target + drift * dt;
          state.target = next > n - 1 ? 0 : next;
        }
      }

      if (reduced || state.dragging) {
        if (state.dragging) {
          const follow = 1 - Math.exp(-dt * 18);
          state.current += (state.target - state.current) * follow;
        } else {
          state.current = state.target;
        }
      } else {
        const follow = 1 - Math.exp(-dt * 7.2);
        state.current += (state.target - state.current) * follow;
        if (Math.abs(state.target - state.current) < 0.0004) {
          state.current = state.target;
        }
      }

      applyTransforms(state.current);
      rafId = requestAnimationFrame(tick);
    };

    applyTransforms(animRef.current.current);
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [arcRadius, stepAngle]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('a, button, input, textarea, select')) return;

    const state = animRef.current;
    state.dragging = true;
    state.pointerId = e.pointerId;
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;
    state.dragStartTarget = state.target;
    state.dragMoved = false;
    state.lastInteraction = performance.now();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = animRef.current;
    if (!state.dragging) return;

    const dx = e.clientX - state.dragStartX;
    const dy = e.clientY - state.dragStartY;

    if (!state.dragMoved && Math.abs(dx) < 6) return;
    if (!state.dragMoved && Math.abs(dy) > Math.abs(dx) * 1.3) {
      state.dragging = false;
      return;
    }

    if (!state.dragMoved) {
      state.dragMoved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }

    state.lastInteraction = performance.now();
    const rawTarget = state.dragStartTarget - dx / Math.max(120, state.cardStepPx);
    state.target = loopEnabled ? rawTarget : clamp(rawTarget, 0, Math.max(0, count - 1));
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = animRef.current;
    if (!state.dragging) return;

    const wasMoved = state.dragMoved;
    state.dragging = false;
    state.dragMoved = false;
    state.lastInteraction = performance.now();

    if (state.pointerId !== null) {
      try {
        if (e.currentTarget.hasPointerCapture(state.pointerId)) {
          e.currentTarget.releasePointerCapture(state.pointerId);
        }
      } catch {
        // Ignore
      }
    }

    if (wasMoved) {
      const snapped = Math.round(state.target);
      state.target = loopEnabled ? snapped : clamp(snapped, 0, Math.max(0, count - 1));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToRelative(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToRelative(-1);
    }
  };

  if (count === 0) return null;

  return (
    <div
      className={`relative w-full select-none ${className}`.trim()}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects concave carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => {
        animRef.current.hovered = true;
      }}
      onMouseLeave={() => {
        animRef.current.hovered = false;
        animRef.current.lastInteraction = performance.now();
      }}
    >
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        style={{
          height: `${Math.round(cardHeight + (isCompact ? 28 : 44))}px`,
          perspective: `${Math.round(perspectivePx)}px`,
          perspectiveOrigin: '50% 50%',
          touchAction: 'pan-y',
        }}
        className="relative w-full overflow-x-clip overflow-y-visible flex items-center justify-center cursor-grab active:cursor-grabbing"
      >
        <div
          style={{
            transformStyle: 'preserve-3d',
            width: `${cardWidth}px`,
            height: `${cardHeight}px`,
          }}
          className="relative"
        >
          {items.map((item, idx) => {
            const isCentered = idx === activeIndex;
            return (
              <div
                key={item.key}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => {
                  if (!isCentered && !animRef.current.dragMoved) {
                    goToIndex(idx);
                  }
                }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: `${radius}px`,
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity, filter',
                }}
              >
                <div
                  style={{ borderRadius: `${radius}px` }}
                  className={`h-full w-full overflow-hidden transition-shadow duration-300 ${
                    isCentered
                      ? 'shadow-[0_24px_60px_-18px_rgba(139,92,246,0.38)]'
                      : 'shadow-xl shadow-black/40'
                  }`}
                >
                  {!isCentered && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-20"
                      title={`Focus ${item.title ?? `card ${idx + 1}`}`}
                    />
                  )}
                  {item.content}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls: Prev / Dots / Next */}
      {count > 1 && (
        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => goToRelative(-1)}
            disabled={!loopEnabled && activeIndex === 0}
            aria-label="Previous project"
            className="w-9 h-9 rounded-full border border-border bg-card/80 backdrop-blur-md flex items-center justify-center text-card-foreground hover:border-purple-500/50 hover:text-purple-500 disabled:opacity-35 disabled:pointer-events-none transition-all"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Select project slide">
            {items.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={item.title ? `Show ${item.title}` : `Show slide ${idx + 1}`}
                  onClick={() => goToIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active
                      ? 'w-7 bg-gradient-to-r from-purple-500 to-blue-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]'
                      : 'w-2 bg-foreground/20 hover:bg-foreground/40'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => goToRelative(1)}
            disabled={!loopEnabled && activeIndex === count - 1}
            aria-label="Next project"
            className="w-9 h-9 rounded-full border border-border bg-card/80 backdrop-blur-md flex items-center justify-center text-card-foreground hover:border-purple-500/50 hover:text-purple-500 disabled:opacity-35 disabled:pointer-events-none transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ConcaveCarousel;
