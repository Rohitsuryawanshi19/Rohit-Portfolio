import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  overflowVisible?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hover = true,
  overflowVisible = false,
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -3, transition: { duration: 0.2 } } : {}}
      className={`relative ${
        overflowVisible ? 'overflow-visible' : 'overflow-hidden'
      } rounded-2xl border border-border bg-card/95 dark:bg-card/80 backdrop-blur-md text-card-foreground shadow-sm dark:shadow-none transition-[border-color,box-shadow] duration-200 hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-500/10 ${className}`}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/[0.04] via-transparent to-blue-500/[0.04] pointer-events-none" />
      {children}
    </motion.div>
  );
};

export default GlassCard;
