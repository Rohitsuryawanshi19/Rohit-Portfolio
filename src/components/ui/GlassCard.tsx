import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = "", hover = true }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : {}}
      className={`relative overflow-hidden rounded-2xl border border-slate-800 dark:border-white/10 bg-slate-900 dark:bg-white/5 backdrop-blur-md transition-shadow hover:shadow-2xl hover:shadow-purple-500/10 text-white ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 pointer-events-none" />
      {children}
    </motion.div>
  );
};

export default GlassCard;