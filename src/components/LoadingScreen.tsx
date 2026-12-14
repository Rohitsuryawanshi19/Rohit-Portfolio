import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { AppleHelloEnglishEffect } from './ui/apple-hello-effect';

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onComplete();
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return undefined;
    }

    // Safety fallback if animation callback doesn't fire
    const fallback = window.setTimeout(finish, 3400);
    return () => window.clearTimeout(fallback);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleComplete = () => {
    window.setTimeout(finish, 260);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] bg-background text-foreground flex w-full h-screen flex-col justify-center items-center gap-16 px-6"
    >
      <AppleHelloEnglishEffect speed={1.3} onAnimationComplete={handleComplete} />
    </motion.div>
  );
};

export default LoadingScreen;
