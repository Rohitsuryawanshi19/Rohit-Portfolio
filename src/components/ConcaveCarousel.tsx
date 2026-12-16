import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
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
  activeIndex?: number;
  onActiveChange?: (index: number) => void;
  className?: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const ConcaveCarousel: React.FC<ConcaveCarouselProps> = ({
  items,
  aspect = 2,
  size = 0.53,
  curvature = 0.9,
  distance = 3.2,
  gap = 10,
  radius = 11,
  dim = 0.3,
  activeIndex: controlledIndex,
  onActiveChange,
  className = '',
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;

  const [internalIndex, setInternalIndex] = useState(0);
  const activeIndex =
    controlledIndex !== undefined
      ? clamp(controlledIndex, 0, Math.max(0, items.length - 1))
      : clamp(internalIndex, 0, Math.max(0, items.length - 1));

  const [stageWidth, setStageWidth] = useState(1120);
  const [dragDeltaPx, setDragDeltaPx] = useState(0);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    lastX: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    moved: false,
  });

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

  const setActive = useCallback(
    (nextIndex: number) => {
      const maxIndex = Math.max(0, items.length - 1);
      const clamped = clamp(nextIndex, 0, maxIndex);
      if (controlledIndex === undefined) {
        setInternalIndex(clamped);
      }
      onActiveChange?.(clamped);
    },
    [controlledIndex, items.length, onActiveChange]
  );

  useEffect(() => {
    if (controlledIndex === undefined && internalIndex > Math.max(0, items.length - 1)) {
      setInternalIndex(0);
    }
  }, [controlledIndex, internalIndex, items.length]);

  const isCompact = stageWidth < 680;
  const effectiveSize = isCompact ? 0.88 : size;
  const cardWidth = Math.max(260, stageWidth * effectiveSize);
  const rawCardHeight = cardWidth / Math.max(0.5, aspect);
  const cardHeight = isCompact ? Math.max(360, rawCardHeight) : Math.max(320, rawCardHeight);

  const safeCurvature = clamp(curvature, 0.05, 1.5);
  const arcRadius = (cardWidth * 1.65) / safeCurvature;
  const stepAngle = (cardWidth + gap) / arcRadius;
  const perspectivePx = Math.max(arcRadius + 420, cardWidth * distance * 0.82);

  const dragOffsetCards = dragDeltaPx / (cardWidth + gap);
  const virtualIndex = activeIndex - dragOffsetCards;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('a, button, input, textarea, select')) return;

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.abs(dx) < 6) return;
    if (!drag.moved && Math.abs(dy) > Math.abs(dx) * 1.3) {
      drag.active = false;
      return;
    }

    if (!drag.moved) {
      drag.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }

    drag.lastX = e.clientX;
    setDragDeltaPx(dx);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    const wasMoved = drag.moved;
    const dx = e.clientX - drag.startX;
    drag.active = false;
    drag.moved = false;

    if (drag.pointerId !== null) {
      try {
        if (e.currentTarget.hasPointerCapture(drag.pointerId)) {
          e.currentTarget.releasePointerCapture(drag.pointerId);
        }
      } catch {
        // Ignore
      }
    }

    setDragDeltaPx(0);

    if (wasMoved && Math.abs(dx) > 40) {
      const step = dx < 0 ? 1 : -1;
      setActive(activeIndex + step);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActive(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActive(activeIndex - 1);
    }
  };

  if (items.length === 0) return null;

  return (
    <div
      className={`relative w-full select-none ${className}`.trim()}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects concave carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        style={{
          height: `${Math.round(cardHeight + (isCompact ? 28 : 48))}px`,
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
            const offset = idx - virtualIndex;
            const absOffset = Math.abs(offset);
            const theta = offset * stepAngle;
            const clampedTheta = clamp(theta, -Math.PI * 0.46, Math.PI * 0.46);

            // Concave arc: center sits back, side cards curve inward around the viewer (+Z)
            const x = arcRadius * Math.sin(clampedTheta);
            const z = reduceMotion
              ? 0
              : arcRadius * (1 - Math.cos(clampedTheta)) - absOffset * 8;
            const rotateYDeg = reduceMotion ? 0 : (-clampedTheta * 180) / Math.PI;

            const isCentered = absOffset < 0.35;
            const dimStrength = clamp(dim * Math.min(absOffset, 1.4), 0, 0.85);
            const brightness = 1 - dimStrength;
            const opacity =
              absOffset > 2.25
                ? 0
                : clamp(1 - Math.max(0, absOffset - 1.1) * 0.55 - dimStrength * 0.35, 0.12, 1);

            const zIndex = Math.round(100 - absOffset * 10);

            return (
              <motion.div
                key={item.key}
                initial={false}
                animate={{
                  x,
                  z,
                  rotateY: rotateYDeg,
                  opacity,
                }}
                transition={
                  dragDeltaPx !== 0 || reduceMotion
                    ? { duration: 0 }
                    : {
                        type: 'spring',
                        stiffness: 230,
                        damping: 28,
                        mass: 0.9,
                      }
                }
                onClick={() => {
                  if (!isCentered) setActive(idx);
                }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex,
                  borderRadius: `${radius}px`,
                  transformStyle: 'preserve-3d',
                  filter: `brightness(${brightness.toFixed(3)})`,
                  pointerEvents: absOffset > 1.85 ? 'none' : 'auto',
                  cursor: isCentered ? 'auto' : 'pointer',
                }}
                aria-hidden={absOffset > 1.4}
              >
                <div
                  style={{ borderRadius: `${radius}px` }}
                  className={`h-full w-full overflow-hidden transition-shadow duration-300 ${
                    isCentered
                      ? 'shadow-[0_24px_60px_-18px_rgba(139,92,246,0.35)]'
                      : 'shadow-xl shadow-black/35'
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
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Controls: Prev / Dots / Next */}
      {items.length > 1 && (
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setActive(activeIndex - 1)}
            disabled={activeIndex === 0}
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
                  onClick={() => setActive(idx)}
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
            onClick={() => setActive(activeIndex + 1)}
            disabled={activeIndex === items.length - 1}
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
