import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { StudioLogo } from './StudioLogo';

interface LoadingPageProps {
  onComplete: () => void;
}

export const LoadingPage: React.FC<LoadingPageProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        return prev + 4;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d5933] text-[#ecee25] font-mono-tech select-none px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center space-y-6"
      >
        {/* Brand Logo - 2:47 PM STUDIO */}
        <div className="relative group cursor-pointer" onClick={onComplete}>
          <StudioLogo size="lg" />
        </div>

        {/* Multi-color arc ring spinner matching Image 4 */}
        <div className="relative w-16 h-16 flex items-center justify-center my-2">
          <div className="w-14 h-14 rounded-full border-4 border-t-[#ff1493] border-r-[#ecee25] border-b-[#22c55e] border-l-transparent animate-spin-slow"></div>
          <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-[#ecee25]">
            {progress}%
          </div>
        </div>

        {/* HH GOA 2026 STUDIO Text */}
        <div className="space-y-1">
          <h2 className="text-sm md:text-base font-extrabold tracking-widest text-[#ecee25] uppercase">
            HH GOA 2026 STUDIO
          </h2>
          <p className="text-xs md:text-sm text-[#ecee25]/80 font-mono tracking-wide max-w-sm">
            Initializing Shader Background & Brand Assets...
          </p>
        </div>

        {/* Subtle Progress Bar */}
        <div className="w-48 h-1 bg-black/20 rounded-full overflow-hidden mt-2 border border-[#ecee25]/20">
          <motion.div
            className="h-full bg-gradient-to-r from-[#ecee25] via-[#ff1493] to-[#22c55e]"
            style={{ width: `${progress}%` }}
          />
        </div>

      </motion.div>
    </div>
  );
};
