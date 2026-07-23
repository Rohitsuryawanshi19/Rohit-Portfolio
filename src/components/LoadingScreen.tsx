import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white overflow-hidden">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="inline-block"
            >
              ROHIT
            </motion.span>
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "circOut" }}
              className="inline-block ml-4 text-purple-500"
            >
              SURYAVANSHI
            </motion.span>
          </h2>
        </motion.div>

        <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 font-mono text-xs text-muted-foreground tracking-widest uppercase"
        >
          Initializing Neural Networks... {progress}%
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 font-mono text-[10px] text-white/20 space-y-1 hidden md:block">
        <div>SYSTEM_BOOT_SEQUENCE: OK</div>
        <div>AI_CORE_LOADED: 100%</div>
        <div>INTERFACE_READY: TRUE</div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;