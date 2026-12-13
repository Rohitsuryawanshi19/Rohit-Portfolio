import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export interface StickyCardStackItem {
  key: string;
  content: React.ReactNode;
}

export interface StickyCardStackProps {
  items: StickyCardStackItem[];
  topOffset?: number;
  stepOffset?: number;
  className?: string;
}

interface StickyStackCardProps {
  index: number;
  total: number;
  topOffset: number;
  stepOffset: number;
  children: React.ReactNode;
}

const StickyStackCard: React.FC<StickyStackCardProps> = ({
  index,
  total,
  topOffset,
  stepOffset,
  children,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const targetScale = 1 - Math.max(0, total - 1 - index) * 0.032;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const opacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.96, 0.88]);

  return (
    <div
      ref={ref}
      style={{
        top: `${topOffset + index * stepOffset}px`,
        zIndex: index + 1,
      }}
      className="sticky pb-8 sm:pb-10"
    >
      <motion.div
        style={
          reduceMotion
            ? undefined
            : {
                scale,
                opacity,
                transformOrigin: 'top center',
              }
        }
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Sticky vertical card stack where scrolled cards settle underneath subsequent cards.
 */
const StickyCardStack: React.FC<StickyCardStackProps> = ({
  items,
  topOffset = 88,
  stepOffset = 22,
  className = '',
}) => {
  return (
    <div className={`relative max-w-4xl mx-auto ${className}`.trim()}>
      {items.map((item, idx) => (
        <StickyStackCard
          key={item.key}
          index={idx}
          total={items.length}
          topOffset={topOffset}
          stepOffset={stepOffset}
        >
          {item.content}
        </StickyStackCard>
      ))}
    </div>
  );
};

export default StickyCardStack;
