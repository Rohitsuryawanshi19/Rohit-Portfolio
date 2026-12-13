import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

export interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareColor?: string;
}

/**
 * 3D cursor-reactive tilt card with directional spotlight glare and layered Z-depth.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTilt = 10,
  glareColor = 'rgba(168, 85, 247, 0.22)',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const sx = useSpring(px, { stiffness: 260, damping: 24 });
  const sy = useSpring(py, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(sy, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [0, 1], [-maxTilt, maxTilt]);
  const glareX = useTransform(sx, [0, 1], ['0%', '100%']);
  const glareY = useTransform(sy, [0, 1], ['0%', '100%']);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    px.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
    py.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)));
  };

  const handleLeave = () => {
    setHovered(false);
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        ref={cardRef}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={
          reduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={reduceMotion ? undefined : { scale: 1.02 }}
        transition={{ duration: 0.2 }}
        className={`relative h-full overflow-hidden rounded-2xl border border-border bg-card/90 dark:bg-card/75 backdrop-blur-md text-card-foreground shadow-sm dark:shadow-none transition-[border-color,box-shadow] duration-200 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/15 ${className}`.trim()}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: hovered && !reduceMotion ? 1 : 0,
            background: useTransform(
              [glareX, glareY],
              ([x, y]) =>
                `radial-gradient(240px circle at ${x} ${y}, ${glareColor}, transparent 75%)`
            ),
          }}
        />
        <div
          className="relative z-10 h-full"
          style={reduceMotion ? undefined : { transform: 'translateZ(18px)' }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
};

export interface TiltCardGridProps {
  children: React.ReactNode;
  className?: string;
}

export const TiltCardGrid: React.FC<TiltCardGridProps> = ({ children, className = '' }) => {
  return <div className={`grid grid-cols-1 sm:grid-cols-2 gap-5 ${className}`.trim()}>{children}</div>;
};

export default TiltCardGrid;
