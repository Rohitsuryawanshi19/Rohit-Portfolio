import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    let completeTimeout: ReturnType<typeof setTimeout> | undefined;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          completeTimeout = setTimeout(onComplete, 120);
          return 100;
        }
        return Math.min(prev + 5, 100);
      });
    }, 30);

    return () => {
      clearInterval(timer);
      if (completeTimeout) clearTimeout(completeTimeout);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.25, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white overflow-hidden">
            <motion.span
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.35, ease: 'circOut' }}
              className="inline-block"
            >
              ROHIT
            </motion.span>
            <motion.span
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.35, delay: 0.05, ease: 'circOut' }}
              className="inline-block ml-4 text-purple-500"
            >
              SURYAWANSHI
            </motion.span>
          </h2>
        </motion.div>

        <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
          <div
            className="h-full bg-purple-500 transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-4 font-mono text-xs text-muted-foreground tracking-widest uppercase">
          Loading Portfolio... {progress}%
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
