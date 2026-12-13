import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export interface ThreeDLetterSwapProps {
  items: string[];
  intervalMs?: number;
  staggerInterval?: number;
  flipDirection?: 'top' | 'bottom';
  blur?: boolean;
  blurAmount?: number;
  className?: string;
}

/**
 * Cycles through phrases automatically with a staggered 3D letter-flip swap.
 */
const ThreeDLetterSwap: React.FC<ThreeDLetterSwapProps> = ({
  items,
  intervalMs = 2800,
  staggerInterval = 0.025,
  flipDirection = 'top',
  blur = true,
  blurAmount = 4,
  className = '',
}) => {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || items.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [items.length, intervalMs, shouldReduceMotion]);

  const currentText = items[index % items.length] ?? '';
  const dir = flipDirection === 'top' ? 1 : -1;

  const words = useMemo(() => {
    let offset = 0;
    return currentText.split(' ').map((word) => {
      const start = offset;
      offset += word.length + 1;
      return { word, start };
    });
  }, [currentText]);

  if (shouldReduceMotion || items.length <= 1) {
    return <p className={className}>{currentText}</p>;
  }

  return (
    <div
      className={`relative flex flex-wrap items-center justify-center lg:justify-start ${className}`.trim()}
      aria-live="polite"
    >
      <span className="sr-only">{currentText}</span>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={currentText}
          aria-hidden="true"
          className="inline-flex flex-wrap items-center justify-center lg:justify-start"
          style={{ perspective: 900 }}
        >
          {words.map(({ word, start }, wordIdx) => (
            <React.Fragment key={`${word}-${start}`}>
              <span className="inline-flex whitespace-nowrap">
                {Array.from(word).map((char, charIdx) => {
                  const delay = (start + charIdx) * staggerInterval;
                  return (
                    <motion.span
                      key={`${char}-${charIdx}`}
                      className="inline-block will-change-transform"
                      style={{
                        transformStyle: 'preserve-3d',
                        backfaceVisibility: 'hidden',
                        transformOrigin: '50% 50% -0.35em',
                      }}
                      initial={{
                        rotateX: dir * -90,
                        y: dir * 10,
                        opacity: 0,
                        filter: blur ? `blur(${blurAmount}px)` : 'blur(0px)',
                      }}
                      animate={{
                        rotateX: 0,
                        y: 0,
                        opacity: 1,
                        filter: 'blur(0px)',
                      }}
                      exit={{
                        rotateX: dir * 90,
                        y: dir * -10,
                        opacity: 0,
                        filter: blur ? `blur(${blurAmount}px)` : 'blur(0px)',
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 320,
                        damping: 28,
                        delay,
                      }}
                    >
                      {char}
                    </motion.span>
                  );
                })}
              </span>
              {wordIdx < words.length - 1 && <span>&nbsp;</span>}
            </React.Fragment>
          ))}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

export default ThreeDLetterSwap;
