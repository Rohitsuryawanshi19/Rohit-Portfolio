import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia(FINE_POINTER_QUERY).matches
  );
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const springConfig = { damping: 25, stiffness: 150 };
  const cursorX = useSpring(-100, springConfig);
  const cursorY = useSpring(-100, springConfig);

  useEffect(() => {
    const media = window.matchMedia(FINE_POINTER_QUERY);
    const updateMatch = () => setEnabled(media.matches);
    media.addEventListener('change', updateMatch);
    return () => media.removeEventListener('change', updateMatch);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const moveMouse = (e: MouseEvent) => {
      if (!hasMoved) setHasMoved(true);
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      setIsHovering(
        target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') !== null ||
          target.closest('a') !== null
      );
    };

    window.addEventListener('mousemove', moveMouse);
    window.addEventListener('mouseover', handleHover);

    return () => {
      window.removeEventListener('mousemove', moveMouse);
      window.removeEventListener('mouseover', handleHover);
    };
  }, [enabled, hasMoved, cursorX, cursorY]);

  if (!enabled || !hasMoved) return null;

  return (
    <>
      {/* Main Cursor Dot */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 bg-purple-500/30 rounded-full pointer-events-none z-[9999] mix-blend-screen border border-purple-500/50"
        style={{
          x: cursorX,
          y: cursorY,
          scale: isHovering ? 2.5 : 1,
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 250 }}
      />

      {/* Spotlight Effect */}
      <div
        className="fixed inset-0 pointer-events-none z-[9998] transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.05), transparent 80%)`,
        }}
      />
    </>
  );
};

export default CustomCursor;
