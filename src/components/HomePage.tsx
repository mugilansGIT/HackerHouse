import React, { useState } from 'react';
import { motion } from 'motion/react';
import topLeftLogo from '../assets/images/2-47pm-studio.png';
import heroImage from '../assets/images/Hacker house.png';
import goaBadge from '../assets/images/goa_hindi.svg';
import bottomImage from '../assets/images/goa-beach.png';

interface HomePageProps {
  onCreateClick: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onCreateClick }) => {
  const [isBadgeHovered, setIsBadgeHovered] = useState(false);

  return (
    <div className="relative min-h-screen w-full bg-[#0d5933] text-white flex flex-col justify-between overflow-hidden select-none font-sans-clean">
      {/* Plain homepage background */}

      {/* Decorative Wave Halftone Graphics (Left and Right Flanks matching Image 1) */}
      <div className="absolute -left-20 top-1/4 w-96 h-96 bg-[radial-gradient(#ecee25_2px,transparent_2px)] [background-size:16px_16px] opacity-40 rounded-full blur-[1px] pointer-events-none" />
      <div className="absolute -right-20 bottom-1/4 w-96 h-96 bg-[radial-gradient(#ecee25_2px,transparent_2px)] [background-size:16px_16px] opacity-40 rounded-full blur-[1px] pointer-events-none" />

      {/* Top Header Bar */}
      <header className="relative z-10 flex items-center justify-between px-6 md:px-12 py-5 md:py-7">
        {/* Top Left Logo - 2:47PM STUDIO */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="cursor-pointer flex items-center"
          onClick={() => window.location.reload()}
        >
          <img
            src={topLeftLogo}
            alt="2:47PM STUDIO"
            className="h-20 md:h-28 lg:h-32 w-auto object-contain transition-transform hover:scale-102"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Top Right Navigation */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-6"
        >
          {/* CREATE Button matching Image 1 */}
          <button
            onClick={onCreateClick}
            className="relative group cursor-pointer px-6 md:px-8 py-2 md:py-2.5 bg-[#ecee25] hover:bg-yellow-300 text-black font-serif-display font-extrabold text-base md:text-lg tracking-wider rounded-sm shadow-[4px_4px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
            style={{
              border: '3px solid #ef4444',
            }}
          >
            <span className="relative z-10 text-black uppercase font-black">
              CREATE
            </span>
            {/* Striped border effect */}
            <div className="absolute -inset-[3px] rounded-sm pointer-events-none border-2 border-dashed border-[#ef4444]" />
          </button>
        </motion.div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 -mt-4 md:-mt-8 pb-12">
        <div className="max-w-5xl w-full flex flex-col items-center justify-center relative">
          <div className="relative w-full flex items-center justify-center">
            <img
              src={heroImage}
              alt="Homepage Banner"
              className="w-full h-auto object-contain max-h-[48vh] md:max-h-[55vh]"
            />

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                whileHover={{ scale: 1.05, y: -6 }}
                whileTap={{ scale: 0.96 }}
                onMouseEnter={() => setIsBadgeHovered(true)}
                onMouseLeave={() => setIsBadgeHovered(false)}
                onClick={onCreateClick}
                className="pointer-events-auto w-[110px] md:w-[150px] h-auto z-20 p-0 shadow-none bg-transparent border-0 cursor-pointer"
                aria-label="Create Pass"
              >
                <img
                  src={goaBadge}
                  alt="गोवा"
                  className={`w-full h-auto transition-all duration-300 ${isBadgeHovered ? 'drop-shadow-[0_0_16px_rgba(236,238,37,0.85)]' : ''}`}
                />
              </motion.button>
            </div>
          </div>

          <div className="w-full mt-3 md:mt-4 flex items-center justify-between text-base sm:text-lg md:text-xl lg:text-2xl uppercase tracking-[0.2em] sm:tracking-[0.3em] md:tracking-[0.35em] text-[#ecee25] font-mono-tech whitespace-nowrap">
            <span>
              GOA,INDIA·28-31 OCT 2026
            </span>

            <span className="text-right">
              2:47 PM STUDIO
            </span>
          </div>
        </div>
      </main>

      {/* Decorative bottom image */}
      <div className="absolute inset-x-0 bottom-0 w-full flex items-end justify-center pointer-events-none z-0">
        <img
          src={bottomImage}
          alt="Goa Beach"
          className="w-full object-cover max-h-[220px] opacity-95"
          style={{ filter: 'saturate(0.95) contrast(1.02)' }}
        />
      </div>

      {/* Footer info */}
      <footer className="relative z-10 py-6 px-4 text-center font-mono-tech text-sm md:text-base text-white">
        <div className="flex justify-center items-center font-bold tracking-wide">
          <span className="text-[#38ef7d]">#FrameInGoa</span>
        </div>
      </footer>
    </div>
  );
};
