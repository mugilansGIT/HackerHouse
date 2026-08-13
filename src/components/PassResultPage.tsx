import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Download, Share2, ArrowLeft, RefreshCw, Sparkles, User, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { toPng } from 'html-to-image';
import JsBarcode from 'jsbarcode';
import { BuilderPassData } from '../types';
import customQrImage from '../../assets/qrcode_385520149_fbf81f5a94c7b2f68bae1c5cb4dff534.png';
import palmSceneImage from '../assets/images/WhatsApp Image 2026-08-12 at 10.59.52 PM.jpeg';

const BarcodeSvg: React.FC<{ value: string }> = ({ value }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (svgRef.current && value) {
      try {
        JsBarcode(svgRef.current, value, {
          format: 'CODE128',
          width: 1.4,
          height: 28,
          displayValue: true,
          text: value,
          font: 'monospace',
          fontSize: 10,
          fontOptions: 'bold',
          textColor: '#065f46',
          margin: 0,
          background: 'transparent',
          lineColor: '#0f172a',
        });
      } catch (err) {
        console.error('JsBarcode rendering error:', err);
      }
    }
  }, [value]);

  return <svg ref={svgRef} className="max-w-[180px] h-auto overflow-visible" />;
};

interface PassResultPageProps {
  passData: BuilderPassData;
  onEditDetails: () => void;
  onGoHome: () => void;
}

export const PassResultPage: React.FC<PassResultPageProps> = ({
  passData,
  onEditDetails,
  onGoHome,
}) => {
  const [viewMode, setViewMode] = useState<'BOTH' | 'FRAME' | 'IDCARD'>('BOTH');
  const [isDownloading, setIsDownloading] = useState(false);

  const fullPageRef = useRef<HTMLDivElement>(null);

  const siteUrl = typeof window !== 'undefined' ? (window.location.origin + window.location.pathname) : 'https://hackerhousegoa2026.com';

  // Trigger celebratory confetti when pass is rendered!
  useEffect(() => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ecee25', '#ff1493', '#22c55e', '#ffffff'],
    });
  }, []);

  // Helper renderers for Frame and ID Card content
  const renderFrameContent = () => (
    <div className="relative flex flex-col items-center group cursor-pointer">
      {/* Sunburst Yellow Painted Frame Ring */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full p-4 bg-gradient-to-tr from-[#ecee25] via-amber-300 to-[#ff1493] shadow-[0_0_30px_rgba(236,238,37,0.5)] flex items-center justify-center">
        {/* Photo crop */}
        <div className="w-full h-full rounded-full overflow-hidden border-4 border-emerald-950 bg-black flex items-center justify-center">
          {passData.photoUrl ? (
            <img
              src={passData.photoUrl}
              alt={passData.fullName || 'Builder'}
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
              style={{ transform: `scale(${passData.zoom || 1})` }}
            />
          ) : (
            <User className="w-20 h-20 text-[#ecee25]" />
          )}
        </div>

        {/* Overlaid Palm & Sun vector accents */}
        <div className="absolute top-2 right-2 text-[#ecee25] text-xl font-bold animate-pulse">
          ☀️
        </div>
        <div className="absolute bottom-2 left-2 text-[#ff1493] text-xl">
          🌴
        </div>
      </div>

      {/* Curved Ribbon Badge */}
      <div className="relative -mt-6 bg-[#ecee25] text-black px-5 py-2 rounded-xl font-mono-tech font-black text-xs sm:text-sm border-2 border-emerald-950 shadow-lg tracking-wider text-center">
        GOA 2026 • BUILDER BY THE BEACH
      </div>
    </div>
  );

  const renderCardContent = () => (
    <div className="relative flex flex-col items-center">
      {/* Lanyard Clip Attachment */}
      <div className="flex flex-col items-center -mb-2 z-10">
        <div className="w-8 h-8 bg-emerald-950 border-2 border-[#ecee25] rounded-t-md flex items-center justify-center text-[10px] font-black text-[#ecee25]">
          HH
        </div>
        <div className="w-4 h-5 border-2 border-slate-300 bg-slate-200 rounded-b-full shadow-md" />
      </div>

      {/* Main Pass Card */}
      <div className="w-72 sm:w-80 bg-[#fdfbf7] text-slate-900 rounded-3xl p-5 border-4 border-[#06331e] shadow-2xl relative overflow-hidden font-sans-clean">
        {/* Top Header inside Card */}
        <div className="flex items-start justify-between border-b-2 border-slate-200 pb-3 mb-3">
          <div>
            <div className="font-serif-display font-black text-lg text-emerald-950 leading-tight">
              HACKER HOUSE
            </div>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="bg-[#ff1493] text-white font-hindi text-[10px] px-1.5 py-0.2 rounded font-bold">
                गोवा
              </span>
              <span className="text-[10px] font-mono-tech font-bold text-slate-600">
                GOA 2026
              </span>
            </div>
          </div>
          <div className="text-right font-mono-tech text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-1 rounded-md">
            {passData.ticketId}
          </div>
        </div>

        {/* Photo Container */}
        <div className="relative w-full h-48 sm:h-52 rounded-2xl overflow-hidden border-2 border-slate-300 shadow-inner bg-slate-100 mb-4 flex items-center justify-center">
          {passData.photoUrl ? (
            <img
              src={passData.photoUrl}
              alt={passData.fullName || 'Builder'}
              className="w-full h-full object-cover"
              style={{ transform: `scale(${passData.zoom || 1})` }}
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-400">
              <User className="w-12 h-12 mb-1" />
              <span className="text-xs font-mono-tech font-bold">BUILDER PHOTO</span>
            </div>
          )}
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-[radial-gradient(#0d5933_1.5px,transparent_1.5px)] [background-size:6px_6px] opacity-30 pointer-events-none" />
        </div>

        {/* Pass Holder Details */}
        <div className="space-y-2 text-left">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight font-sans-clean leading-none uppercase">
              {passData.fullName}
            </h3>
            <p className="text-xs text-slate-600 font-medium mt-1">
              <span className="font-bold text-slate-400 font-mono-tech text-[10px] uppercase block">
                STACK / ROLE
              </span>
              <span className="text-slate-800 font-bold">{passData.stackRole}</span>
            </p>
          </div>

          {/* Builder Class Pink Brush Banner */}
          <div className="pt-1">
            <span className="font-bold text-slate-400 font-mono-tech text-[10px] uppercase block mb-1">
              BUILDER CLASS
            </span>
            <div className="inline-block bg-[#ff1493] text-white px-3 py-1.5 rounded-xl font-black text-xs tracking-wider border border-[#ecee25] shadow-sm transform -rotate-1">
              👑 {passData.builderClass}
            </div>
          </div>
        </div>

        {/* Barcode & Footer info */}
        <div className="mt-4 pt-3 border-t border-slate-200 flex items-end justify-between">
          <div className="flex flex-col items-start">
            <BarcodeSvg value={passData.ticketId || 'HH-GOA-2026-842'} />
          </div>
        </div>
      </div>
    </div>
  );

  // Download PNG full screen screenshot snapshot according to selected viewMode
  const handleDownloadPNG = async () => {
    if (!fullPageRef.current) {
      console.error('Full page element not found');
      return;
    }

    const safeName = (passData.fullName || 'Builder').trim().replace(/\s+/g, '-');
    const viewLabel = viewMode === 'FRAME' ? 'Frame' : viewMode === 'IDCARD' ? 'IDCard' : 'Full-Pass';
    const fileName = `Hacker-Goa-House-${viewLabel}-${safeName}.png`;

    setIsDownloading(true);

    try {
      // Ensure all image elements inside the full page layout are loaded
      const imgElements = fullPageRef.current.querySelectorAll('img');
      await Promise.all(
        Array.from(imgElements).map((img) => {
          if (img.complete) return Promise.resolve();
          return new Promise((resolve) => {
            img.onload = resolve;
            img.onerror = resolve;
          });
        })
      );

      await new Promise((r) => setTimeout(r, 200));

      const dataUrl = await toPng(fullPageRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        filter: (node) => {
          if (node instanceof HTMLElement && node.getAttribute('data-no-export') === 'true') {
            return false;
          }
          return true;
        },
      });

      const link = document.createElement('a');
      link.download = fileName;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Error generating screenshot pass image:', err);
      alert('Unable to generate full screen screenshot download. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  // Tweet Share Handler
  const handleShareTweet = () => {
    const text = encodeURIComponent(
      `I'm attending Hacker House Goa 2026 as a ${passData.builderClass}! 🏖️🌊\nName: ${passData.fullName}\nStack: ${passData.stackRole}\n\nFrame your vibe & build your pass now!`
    );
    const url = encodeURIComponent(window.location.origin);
    const hashtags = encodeURIComponent('HHGoa26,FrameInGoa');
    window.open(
      `https://twitter.com/intent/tweet?text=${text}&url=${url}&hashtags=${hashtags}`,
      '_blank'
    );
  };

  // Copy Link Handler
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div
      ref={fullPageRef}
      className="relative min-h-screen w-full bg-[#084228] text-white flex flex-col justify-between select-none font-sans-clean overflow-x-hidden"
    >
      <img
        src={palmSceneImage}
        alt="Palm tree beach artwork"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 h-[75vh] max-h-[750px] w-auto object-contain z-0 opacity-35"
        style={{
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 98%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 98%)',
        }}
      />
      {/* Top Bar matching Image 3 */}
      <header className="relative z-20 w-full px-4 md:px-8 py-4 bg-[#06331e] border-b border-[#ecee25]/20 flex flex-wrap items-center justify-between gap-4">
        {/* Left Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={onGoHome}>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-serif-display font-black text-xl md:text-2xl text-[#ecee25] leading-none">
                HACKER HOUSE
              </span>
              <span className="bg-[#ff1493] text-white font-hindi text-xs px-2 py-0.5 rounded border border-[#ecee25] transform -rotate-3 font-bold">
                गोवा
              </span>
            </div>
            <span className="text-[10px] text-emerald-300 font-mono-tech tracking-widest mt-0.5">
              GOA 2026
            </span>
          </div>
        </div>

        {/* Center View Mode Switcher Pills matching Image 3 */}
        <div data-no-export="true" className="flex items-center bg-emerald-950/80 p-1 rounded-xl border border-[#ecee25]/30">
          <button
            onClick={() => setViewMode('FRAME')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'FRAME'
                ? 'bg-[#ecee25] text-black shadow-md'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <span>🔍</span> FRAME
          </button>
          <button
            onClick={() => setViewMode('IDCARD')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'IDCARD'
                ? 'bg-[#ecee25] text-black shadow-md'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <span>🪪</span> ID CARD
          </button>
          <button
            onClick={() => setViewMode('BOTH')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'BOTH'
                ? 'bg-[#ecee25] text-black shadow-md'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <span>🏝️</span> BOTH
          </button>
        </div>

        {/* Right Actions */}
        <div data-no-export="true" className="flex items-center gap-2">
          <button
            onClick={onEditDetails}
            className="px-3 py-1.5 bg-emerald-900/80 hover:bg-emerald-800 text-[#ecee25] text-xs font-mono-tech font-bold rounded-lg border border-[#ecee25]/30 transition-colors cursor-pointer flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> EDIT
          </button>
          <button
            onClick={onGoHome}
            className="px-3 py-1.5 bg-black/40 hover:bg-black/60 text-white text-xs font-mono-tech font-bold rounded-lg border border-white/20 transition-colors cursor-pointer"
          >
            HOME
          </button>
        </div>
      </header>

      {/* Main Canvas Stage */}
      <main className="relative flex-1 max-w-7xl w-full mx-auto px-4 py-6 md:py-10 flex flex-col items-center justify-center">
        {/* Background Decorative Art Elements (Palm Trees, Waves, Beach Cafe) */}
        <div className="absolute left-2 bottom-10 opacity-20 pointer-events-none hidden xl:block">
          <svg className="w-64 h-64 text-emerald-400" viewBox="0 0 100 100" fill="currentColor">
            <path d="M20 90 L30 40 C35 20 60 10 80 20 C60 35 40 45 35 90 Z" />
          </svg>
        </div>
        <div className="absolute right-2 bottom-10 opacity-20 pointer-events-none hidden xl:block">
          <svg className="w-64 h-64 text-emerald-400" viewBox="0 0 100 100" fill="currentColor">
            <path d="M80 90 L70 40 C65 20 40 10 20 20 C40 35 60 45 65 90 Z" />
          </svg>
        </div>

        {/* Main Grid Layout matching Image 3 */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Graphic Typography */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-5 text-left">
            {/* Title Block with Spray Brush Style */}
            <div className="space-y-1 font-display-brush leading-tight">
              <div className="text-4xl sm:text-5xl lg:text-6xl text-white font-extrabold tracking-wide drop-shadow-md">
                FRAME
              </div>
              <div className="inline-block bg-[#ecee25] text-black px-4 py-1 text-3xl sm:text-4xl lg:text-5xl font-black rounded-lg transform -rotate-2 shadow-lg">
                YOUR VIBE.
              </div>
              <div className="text-4xl sm:text-5xl lg:text-6xl text-white font-extrabold tracking-wide drop-shadow-md pt-2">
                BUILD YOUR
              </div>
              <div className="inline-block bg-[#ff1493] text-white px-5 py-1.5 text-3xl sm:text-4xl lg:text-5xl font-black rounded-xl border-2 border-[#ecee25] transform rotate-1 shadow-[4px_4px_0px_#000000]">
                IDENTITY.
              </div>
            </div>

            {/* Sub-text Brush Banner */}
            <div className="bg-[#ff1493]/90 text-[#ecee25] px-4 py-2 rounded-lg text-xs sm:text-sm font-mono-tech font-extrabold tracking-wider border border-[#ecee25]">
              UPLOAD. GET FRAMED. MAKE SOME NOISE.
            </div>

            {/* Quick Feature Badges matching Image 3 */}
            <div className="grid grid-cols-3 gap-3 w-full pt-2">
              <div className="p-2.5 bg-black/40 border border-[#ecee25]/30 rounded-xl text-center">
                <div className="text-xs text-[#ecee25] font-mono-tech font-bold flex items-center justify-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-[#ecee25]" /> INSTANT
                </div>
                <div className="text-[10px] text-white/70 mt-1">Seconds to frame</div>
              </div>
              <div className="p-2.5 bg-black/40 border border-[#ecee25]/30 rounded-xl text-center">
                <div className="text-xs text-[#ff1493] font-mono-tech font-bold flex items-center justify-center gap-1">
                  <User className="w-3.5 h-3.5" /> PERSONAL
                </div>
                <div className="text-[10px] text-white/70 mt-1">Your name & class</div>
              </div>
              <div className="p-2.5 bg-black/40 border border-[#ecee25]/30 rounded-xl text-center">
                <div className="text-xs text-[#38ef7d] font-mono-tech font-bold flex items-center justify-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> SHINE
                </div>
                <div className="text-[10px] text-white/70 mt-1">Share on X</div>
              </div>
            </div>

            {/* Custom QR Code */}
            <div className="mt-3 flex items-center justify-center w-full">
              <div className="p-2 bg-white rounded-2xl shadow-md flex items-center gap-2.5">
                <img src={customQrImage} alt="QR Code" className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-contain" />
                <span className="text-sm font-mono-tech font-black text-[#ff1493] pr-2">
                  #FRAMEINGOA
                </span>
              </div>
            </div>
          </div>

          {/* Right Center: Circular Frame & Lanyard ID Card Preview Stage */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center w-full">
            {/* FRAME ONLY VIEW */}
            {viewMode === 'FRAME' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center w-full my-4"
              >
                {renderFrameContent()}
              </motion.div>
            )}

            {/* ID CARD ONLY VIEW */}
            {viewMode === 'IDCARD' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center w-full my-4"
              >
                {renderCardContent()}
              </motion.div>
            )}

            {/* BOTH VIEW (Single Page Layout containing both) */}
            {viewMode === 'BOTH' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 w-full my-4"
              >
                {renderFrameContent()}
                {renderCardContent()}
              </motion.div>
            )}
          </div>
        </div>

        {/* Bottom Primary Actions Banner matching Image 3 */}
        <motion.div
          data-no-export="true"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-4xl mt-8 p-4 bg-[#052918] border-2 border-[#ecee25]/40 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {/* Action Hashtag */}
          <div className="text-center sm:text-left">
            <span className="text-xs font-mono-tech text-[#ecee25] uppercase tracking-wider block">
              SHARE IT ON X WITH
            </span>
            <span className="text-lg font-black text-[#ff1493] tracking-wide">
              #FRAMEINGOA
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
            {/* Upload/Change Photo */}
            <button
              onClick={onEditDetails}
              className="px-5 py-3 bg-[#ecee25] hover:bg-yellow-300 text-black font-black text-sm uppercase tracking-wider rounded-xl shadow-md transition-transform hover:scale-105 cursor-pointer flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> CHANGE DETAILS
            </button>

            {/* Download PNG Pass */}
            <button
              onClick={handleDownloadPNG}
              disabled={isDownloading}
              className="px-6 py-3 bg-[#ff1493] hover:bg-pink-600 text-white font-black text-sm uppercase tracking-wider rounded-xl shadow-md transition-transform hover:scale-105 cursor-pointer flex items-center gap-2 border border-white/20"
            >
              {isDownloading ? (
                <span>GENERATING...</span>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  {viewMode === 'FRAME' && 'DOWNLOAD FRAME (PNG)'}
                  {viewMode === 'IDCARD' && 'DOWNLOAD ID CARD (PNG)'}
                  {viewMode === 'BOTH' && 'DOWNLOAD BOTH (PNG)'}
                </>
              )}
            </button>

            {/* Share Tweet */}
            <button
              onClick={handleShareTweet}
              className="px-5 py-3 bg-[#1d9bf0] hover:bg-sky-500 text-white font-black text-sm uppercase tracking-wider rounded-xl shadow-md transition-transform hover:scale-105 cursor-pointer flex items-center gap-2"
            >
              <Share2 className="w-4 h-4" /> TWEET PASS
            </button>
          </div>
        </motion.div>
      </main>

      {/* Footer Bar */}
      <footer data-no-export="true" className="w-full bg-[#052918] py-3 text-center text-xs font-mono-tech text-[#ecee25]/80 border-t border-[#ecee25]/20">
        HH GOA 2026 • Official Builder Pass • Built by 2:47PM Studio
      </footer>
    </div>
  );
};
