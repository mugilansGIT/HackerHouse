import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Flame, Users, Calendar, MapPin, Sparkles, Share2, Volume2, VolumeX, Play, Pause } from 'lucide-react';

import preHypeVideo from '../assets/images/Prehype.mp4';

interface CheckHypeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateClick: () => void;
}

export const CheckHypeModal: React.FC<CheckHypeModalProps> = ({
  isOpen,
  onClose,
  onCreateClick,
}) => {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.muted = isMuted;
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [isOpen]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-[#0b5431] border-2 border-[#ecee25] rounded-2xl p-4 sm:p-6 md:p-8 text-white shadow-2xl overflow-hidden font-sans-clean my-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2 text-white/80 hover:text-white bg-black/50 hover:bg-black/80 rounded-full transition-colors border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden border-2 border-[#ecee25]/50 shadow-2xl group cursor-pointer" onClick={togglePlay}>
            <video
              ref={videoRef}
              src={preHypeVideo || '/Prehype.mp4'}
              className="w-full h-full object-cover"
              autoPlay
              loop
              playsInline
              muted={isMuted}
            >
              <source src={preHypeVideo} type="video/mp4" />
              <source src="/Prehype.mp4" type="video/mp4" />
            </video>

            {/* Play/Pause Center Overlay (visible on hover only) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="w-20 h-20 rounded-full bg-black/50 border border-[#ecee25]/80 flex items-center justify-center transition-transform duration-300">
                {isPlaying ? (
                  <Pause className="w-10 h-10 text-[#ecee25]" />
                ) : (
                  <Play className="w-10 h-10 text-[#ecee25]" />
                )}
              </div>
            </div>

            {/* Mute / Unmute Button */}
            <div className="absolute bottom-4 right-4 z-20">
              <button
                onClick={toggleMute}
                type="button"
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/70 border-2 border-[#ecee25] flex items-center justify-center text-[#ecee25] hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
                ) : (
                  <Volume2 className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

