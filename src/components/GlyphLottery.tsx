import React, { useCallback, useEffect, useRef, useState } from 'react';

export interface GlyphLotteryProps {
  text: string;
  as?: 'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3';
  accentColor?: string;
  spinSpeed?: number;
  duration?: number;
  trigger?: 'view' | 'mount';
  className?: string;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

function randomGlyphFor(target: string): string {
  if (/[A-Z]/.test(target)) return UPPER[Math.floor(Math.random() * UPPER.length)];
  if (/[a-z]/.test(target)) return LOWER[Math.floor(Math.random() * LOWER.length)];
  if (/[0-9]/.test(target)) return DIGITS[Math.floor(Math.random() * DIGITS.length)];
  return target;
}

/**
 * Spins characters like lottery reels before locking sequentially into target text.
 */
export const GlyphLottery: React.FC<GlyphLotteryProps> = ({
  text,
  as: Tag = 'span',
  accentColor = '#B15CFF',
  spinSpeed = 35,
  duration = 0.9,
  trigger = 'view',
  className = '',
}) => {
  const hostRef = useRef<HTMLElement>(null);
  const [chars, setChars] = useState<string[]>(() => Array.from(text));
  const [lockedCount, setLockedCount] = useState<number>(text.length);
  const [justLocked, setJustLocked] = useState<number>(-1);
  const timerRef = useRef<number | null>(null);
  const hasPlayedRef = useRef(false);

  const play = useCallback(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reducedMotion) {
      setChars(Array.from(text));
      setLockedCount(text.length);
      setJustLocked(-1);
      return;
    }

    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    const target = Array.from(text);
    const totalMs = Math.max(250, duration * 1000);
    const start = performance.now();
    let prevLocked = 0;

    setLockedCount(0);
    setJustLocked(-1);

    timerRef.current = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const progress = Math.min(1, elapsed / totalMs);
      const locked = Math.floor(progress * target.length);

      if (locked > prevLocked) {
        setJustLocked(locked - 1);
        prevLocked = locked;
      }

      setLockedCount(locked);
      setChars(
        target.map((ch, idx) => {
          if (idx < locked || !/[A-Za-z0-9]/.test(ch)) return ch;
          return randomGlyphFor(ch);
        })
      );

      if (progress >= 1 && timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
        setChars(target);
        setLockedCount(target.length);
        window.setTimeout(() => setJustLocked(-1), 220);
      }
    }, Math.max(16, spinSpeed));
  }, [duration, spinSpeed, text]);

  useEffect(() => {
    if (trigger === 'mount') {
      hasPlayedRef.current = true;
      play();
      return () => {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
      };
    }

    const node = hostRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          play();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [play, trigger]);

  return (
    <Tag
      ref={hostRef as React.RefObject<never>}
      onMouseEnter={play}
      className={className}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {chars.map((ch, i) => {
          const isFlashing = i === justLocked && i < lockedCount;
          return (
            <span
              key={i}
              style={{
                color: isFlashing ? accentColor : undefined,
                transition: 'color 220ms ease-out',
              }}
            >
              {ch}
            </span>
          );
        })}
      </span>
    </Tag>
  );
};

export default GlyphLottery;
