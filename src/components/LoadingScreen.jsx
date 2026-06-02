import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let start = 0;
    const timer = setInterval(() => {
      const increment = Math.floor(Math.random() * 8) + 2;
      start = Math.min(start + increment, 100);
      setProgress(start);

      if (start === 100) {
        clearInterval(timer);
        setTimeout(() => {
          setIsVisible(false);
          if (onComplete) setTimeout(onComplete, 600);
        }, 500);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0B0D] text-[#F8F5F0]"
        >
          {/* Concentric Luxury Rings */}
          <div className="relative flex items-center justify-center w-36 h-36 mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#D97706] border-r-[#D97706]/20"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
              className="absolute w-28 h-28 rounded-full border-2 border-transparent border-b-[#D97706]/60 border-l-[#D97706]/10"
            />
            <span className="text-2xl font-medium font-serif text-[#D97706] tracking-tight">sg</span>
          </div>

          {/* Progress Percent */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif tracking-widest text-[#F8F5F0] mb-2"
          >
            {progress}%
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.2 }}
            className="text-xs uppercase tracking-[0.25em] text-[#B8B8C2] font-medium font-sans"
          >
            Loading Portfolio...
          </motion.p>

          {/* Progress bar */}
          <div className="w-48 h-[1px] bg-[#D97706]/15 rounded-full overflow-hidden mt-6">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
              className="h-full bg-[#D97706]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
