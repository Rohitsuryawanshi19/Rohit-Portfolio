import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export interface CustomCursorProps {
  hoverSelector?: string;
  pressScale?: number;
  targets?: string[];
  images?: Array<string | undefined>;
  imageScale?: number;
  imageAnimationDuration?: number;
  targetPadding?: number;
  targetLean?: number;
  hideCursor?: boolean;
  showOnTouch?: boolean;
  mixBlendMode?: React.CSSProperties['mixBlendMode'];
  zIndex?: number;
  className?: string;
  circleClassName?: string;
  dotClassName?: string;
  imageClassName?: string;
  children?: React.ReactNode;
}

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';
const DEFAULT_HOVER_SELECTOR = 'a, button, [role="button"], [data-cursor="hover"]';

/**
 * Ring-and-dot pointer that expands on interactive elements, presses cleanly, and optionally wraps target selectors.
 */
const CustomCursor: React.FC<CustomCursorProps> = ({
  hoverSelector = DEFAULT_HOVER_SELECTOR,
  pressScale = 0.82,
  targets = [],
  images = [],
  imageScale = 0.9,
  imageAnimationDuration = 0.6,
  targetPadding = 0,
  targetLean = 0.1,
  hideCursor = false,
  showOnTouch = false,
  mixBlendMode,
  zIndex = 9999,
  className = '',
  circleClassName = '',
  dotClassName = '',
  imageClassName = '',
  children,
}) => {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(() =>
    typeof window !== 'undefined' &&
    (showOnTouch || window.matchMedia(FINE_POINTER_QUERY).matches)
  );
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const rawW = useMotionValue(34);
  const rawH = useMotionValue(34);
  const rawRadius = useMotionValue(999);

  const dotX = useSpring(rawX, { stiffness: 750, damping: 38, mass: 0.25 });
  const dotY = useSpring(rawY, { stiffness: 750, damping: 38, mass: 0.25 });

  const ringX = useSpring(rawX, { stiffness: 260, damping: 24, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 260, damping: 24, mass: 0.45 });
  const ringW = useSpring(rawW, { stiffness: 300, damping: 26 });
  const ringH = useSpring(rawH, { stiffness: 300, damping: 26 });
  const ringRadius = useSpring(rawRadius, { stiffness: 300, damping: 26 });

  useEffect(() => {
    if (showOnTouch) {
      setEnabled(true);
      return undefined;
    }
    const media = window.matchMedia(FINE_POINTER_QUERY);
    const updateMatch = () => setEnabled(media.matches);
    updateMatch();
    media.addEventListener('change', updateMatch);
    return () => media.removeEventListener('change', updateMatch);
  }, [showOnTouch]);

  useEffect(() => {
    if (!enabled || !hideCursor || reduceMotion) return undefined;
    const prev = document.documentElement.style.cursor;
    document.documentElement.style.cursor = 'none';
    return () => {
      document.documentElement.style.cursor = prev;
    };
  }, [enabled, hideCursor, reduceMotion]);

  useEffect(() => {
    if (!enabled || reduceMotion) return undefined;

    const findTarget = (el: HTMLElement | null): { node: HTMLElement; idx: number } | null => {
      if (!el || targets.length === 0) return null;
      for (let i = 0; i < targets.length; i++) {
        const match = el.closest(targets[i]) as HTMLElement | null;
        if (match) return { node: match, idx: i };
      }
      return null;
    };

    const onMove = (e: PointerEvent) => {
      if (!showOnTouch && e.pointerType === 'touch') return;
      setVisible(true);

      const targetEl = e.target as HTMLElement | null;
      const wrapped = findTarget(targetEl);
      const hoveringInteractive = Boolean(targetEl?.closest(hoverSelector));
      setIsHovering(hoveringInteractive || Boolean(wrapped));

      if (wrapped) {
        const rect = wrapped.node.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const leanX = (e.clientX - cx) * targetLean;
        const leanY = (e.clientY - cy) * targetLean;
        rawX.set(cx + leanX);
        rawY.set(cy + leanY);
        rawW.set(rect.width + targetPadding * 2);
        rawH.set(rect.height + targetPadding * 2);
        rawRadius.set(14);
        setActiveImage(images[wrapped.idx] ?? null);
      } else {
        rawX.set(e.clientX);
        rawY.set(e.clientY);
        const size = hoveringInteractive ? 48 : 34;
        rawW.set(size);
        rawH.set(size);
        rawRadius.set(999);
        setActiveImage(null);
      }
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [
    enabled,
    hoverSelector,
    images,
    rawH,
    rawRadius,
    rawW,
    rawX,
    rawY,
    reduceMotion,
    showOnTouch,
    targetLean,
    targetPadding,
    targets,
  ]);

  if (!enabled || reduceMotion || !visible) return null;

  const currentScale = isPressed ? pressScale : 1;

  return (
    <div
      aria-hidden="true"
      style={{ zIndex, mixBlendMode }}
      className={`pointer-events-none fixed inset-0 overflow-hidden ${className}`.trim()}
    >
      {/* Outer Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          width: ringW,
          height: ringH,
          borderRadius: ringRadius,
          translateX: '-50%',
          translateY: '-50%',
          scale: currentScale,
        }}
        className={`fixed top-0 left-0 flex items-center justify-center border-[1.5px] transition-colors duration-200 ${
          isHovering
            ? 'border-purple-400 bg-purple-500/10'
            : 'border-purple-500/70 dark:border-purple-300/70 bg-transparent'
        } ${circleClassName}`.trim()}
      >
        {activeImage && (
          <motion.img
            src={activeImage}
            alt=""
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: imageScale }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: imageAnimationDuration, ease: [0.22, 1, 0.36, 1] }}
            className={`h-full w-full rounded-[inherit] object-cover ${imageClassName}`.trim()}
          />
        )}
        {children}
      </motion.div>

      {/* Center Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          scale: isPressed ? pressScale * 0.85 : isHovering ? 0.55 : 1,
        }}
        className={`fixed top-0 left-0 h-2 w-2 rounded-full bg-purple-600 dark:bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.7)] ${dotClassName}`.trim()}
      />
    </div>
  );
};

export default CustomCursor;
