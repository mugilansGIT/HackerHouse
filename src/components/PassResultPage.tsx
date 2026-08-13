import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Download,
  Share2,
  ArrowLeft,
  RefreshCw,
  Sparkles,
  User,
  Zap,
} from 'lucide-react';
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

  return (
    <svg
      ref={svgRef}
      className="max-w-[180px] h-auto overflow-visible"
    />
  );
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
  const [viewMode, setViewMode] = useState<'BOTH' | 'FRAME' | 'IDCARD'>(
    'BOTH'
  );

  const [isDownloading, setIsDownloading] = useState(false);

  const fullPageRef = useRef<HTMLDivElement>(null);
  const exportTargetRef = useRef<HTMLDivElement>(null);

  // Trigger celebratory confetti when pass is rendered
  useEffect(() => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ecee25', '#ff1493', '#22c55e', '#ffffff'],
    });
  }, []);

  // ---------------------------------------------------------
  // FRAME CONTENT
  // ---------------------------------------------------------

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
              style={{
                transform: `scale(${passData.zoom || 1})`,
              }}
            />
          ) : (
            <User className="w-20 h-20 text-[#ecee25]" />
          )}
        </div>

        {/* Sun */}
        <div className="absolute top-2 right-2 text-[#ecee25] text-xl font-bold animate-pulse">
          ☀️
        </div>

        {/* Palm */}
        <div className="absolute bottom-2 left-2 text-[#ff1493] text-xl">
          🌴
        </div>
      </div>

      {/* Ribbon Badge */}
      <div className="relative -mt-6 bg-[#ecee25] text-black px-5 py-2 rounded-xl font-mono-tech font-black text-xs sm:text-sm border-2 border-emerald-950 shadow-lg tracking-wider text-center">
        GOA 2026 • BUILDER BY THE BEACH
      </div>
    </div>
  );

  // ---------------------------------------------------------
  // ID CARD CONTENT
  // ---------------------------------------------------------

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
        {/* Top Header */}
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

        {/* Photo */}
        <div className="relative w-full h-48 sm:h-52 rounded-2xl overflow-hidden border-2 border-slate-300 shadow-inner bg-slate-100 mb-4 flex items-center justify-center">
          {passData.photoUrl ? (
            <img
              src={passData.photoUrl}
              alt={passData.fullName || 'Builder'}
              className="w-full h-full object-cover"
              style={{
                transform: `scale(${passData.zoom || 1})`,
              }}
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-400">
              <User className="w-12 h-12 mb-1" />

              <span className="text-xs font-mono-tech font-bold">
                BUILDER PHOTO
              </span>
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

              <span className="text-slate-800 font-bold">
                {passData.stackRole}
              </span>
            </p>
          </div>

          {/* Builder Class */}
          <div className="pt-1">
            <span className="font-bold text-slate-400 font-mono-tech text-[10px] uppercase block mb-1">
              BUILDER CLASS
            </span>

            <div className="inline-block bg-[#ff1493] text-white px-3 py-1.5 rounded-xl font-black text-xs tracking-wider border border-[#ecee25] shadow-sm transform -rotate-1">
              👑 {passData.builderClass}
            </div>
          </div>
        </div>

        {/* Barcode */}
        <div className="mt-4 pt-3 border-t border-slate-200 flex items-end justify-between">
          <div className="flex flex-col items-start">
            <BarcodeSvg
              value={passData.ticketId || 'HH-GOA-2026-842'}
            />
          </div>
        </div>
      </div>
    </div>
  );

  // ---------------------------------------------------------
  // WAIT FOR IMAGES
  // ---------------------------------------------------------

  const waitForImages = async (element: HTMLElement) => {
    const images = Array.from(
      element.querySelectorAll('img')
    );

    await Promise.all(
      images.map((img) => {
        if (img.complete && img.naturalWidth > 0) {
          return Promise.resolve();
        }

        return new Promise<void>((resolve) => {
          const done = () => {
            resolve();
          };

          img.addEventListener('load', done, {
            once: true,
          });

          img.addEventListener('error', done, {
            once: true,
          });
        });
      })
    );
  };

  // ---------------------------------------------------------
  // WAIT FOR FONTS
  // ---------------------------------------------------------

  const waitForFonts = async () => {
    if (!document.fonts) {
      return;
    }

    try {
      await document.fonts.ready;

      await Promise.all([
        document.fonts.load('900 24px "Bodoni Moda"'),
        document.fonts.load('700 16px "Rozha One"'),
        document.fonts.load('700 16px "Space Mono"'),
        document.fonts.load('700 16px "JetBrains Mono"'),
        document.fonts.load('700 16px "Permanent Marker"'),
        document.fonts.load('700 16px "Yatra One"'),
        document.fonts.load('700 16px "Outfit"'),
      ]);

      await new Promise((resolve) => setTimeout(resolve, 150));
    } catch (error) {
      console.warn('Font loading warning:', error);
    }
  };

  // ---------------------------------------------------------
  // WAIT FOR BROWSER PAINT / LAYOUT
  // ---------------------------------------------------------

  const waitForRender = async () => {
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          resolve();
        });
      });
    });

    // Small additional delay for SVG/barcode/layout rendering
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 500);
    });
  };

  // ---------------------------------------------------------
  // DOWNLOAD PNG
  // ---------------------------------------------------------

  const handleDownloadPNG = async () => {
    const element = exportTargetRef.current ?? fullPageRef.current;

    if (!element) {
      console.error('No export target found');
      return;
    }

    const safeName = (passData.fullName || 'Builder')
      .trim()
      .replace(/\s+/g, '-');

    const viewLabel =
      viewMode === 'FRAME'
        ? 'Frame'
        : viewMode === 'IDCARD'
          ? 'IDCard'
          : 'Full-Pass';

    const fileName = `Hacker-Goa-House-${viewLabel}-${safeName}.png`;

    setIsDownloading(true);

    try {
      // -------------------------------------------------------
      // IMPORTANT:
      // Add export class before capturing.
      // This disables animations/transitions.
      // -------------------------------------------------------

      element.classList.add('exporting');

      // Freeze all motion and transform-driven layout before capture.
      // This prevents Vercel from exporting a page mid-animation, which
      // is the main cause of render drift between local and production.
      const motionNodes = element.querySelectorAll(
        'div, img, svg, button, header, main, footer'
      );

      motionNodes.forEach((node) => {
        const htmlNode = node as HTMLElement;
        htmlNode.style.transform = 'none';
        htmlNode.style.transition = 'none';
        htmlNode.style.animation = 'none';
        htmlNode.style.opacity = '1';
      });

      // Force browser to apply the class
      void element.offsetHeight;

      // -------------------------------------------------------
      // 1. Wait for fonts
      // -------------------------------------------------------

      await waitForFonts();

      // -------------------------------------------------------
      // 2. Wait for images
      // -------------------------------------------------------

      await waitForImages(element);

      // -------------------------------------------------------
      // 3. Wait for browser layout + barcode + repaint
      // -------------------------------------------------------

      await waitForRender();

      // -------------------------------------------------------
      // 4. Force another layout calculation
      // -------------------------------------------------------

      void element.offsetHeight;

      // -------------------------------------------------------
      // 5. Generate PNG
      // -------------------------------------------------------

      const dataUrl = await toPng(element, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#084228',
        width: Math.max(element.scrollWidth, 1100),
        height: Math.max(element.scrollHeight, 700),
        skipAutoScale: true,

        filter: (node) => {
          if (
            node instanceof HTMLElement &&
            node.getAttribute('data-no-export') === 'true'
          ) {
            return false;
          }

          return true;
        },
      });

      // -------------------------------------------------------
      // 6. Download
      // -------------------------------------------------------

      const link = document.createElement('a');

      link.download = fileName;
      link.href = dataUrl;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } catch (err) {
      console.error(
        'Error generating screenshot pass image:',
        err
      );

      alert(
        'Unable to generate full screen screenshot download. Please try again.'
      );
    } finally {
      // Always remove export mode
      element.classList.remove('exporting');

      setIsDownloading(false);
    }
  };

  // ---------------------------------------------------------
  // TWITTER SHARE
  // ---------------------------------------------------------

  const handleShareTweet = () => {
    const text = encodeURIComponent(
      `I'm attending Hacker House Goa 2026 as a ${passData.builderClass}! 🏖️🌊\nName: ${passData.fullName}\nStack: ${passData.stackRole}\n\nFrame your vibe & build your pass now!`
    );

    const url = encodeURIComponent(window.location.origin);

    const hashtags = encodeURIComponent(
      'HHGoa26,FrameInGoa'
    );

    window.open(
      `https://twitter.com/intent/tweet?text=${text}&url=${url}&hashtags=${hashtags}`,
      '_blank'
    );
  };

  // ---------------------------------------------------------
  // PAGE
  // ---------------------------------------------------------

  return (
    <div
      ref={fullPageRef}
      className="relative min-h-screen w-full bg-[#084228] text-white flex flex-col justify-between select-none font-sans-clean overflow-x-hidden"
    >
      {/* Background Palm Scene */}
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 h-[75vh] max-h-[750px] w-auto z-0 opacity-35">
        <img
          src={palmSceneImage}
          alt="Palm tree beach artwork"
          className="h-full w-auto object-contain"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#084228]/0 via-[#084228]/20 to-[#084228]/60" />
      </div>

      {/* --------------------------------------------------- */}
      {/* TOP BAR */}
      {/* --------------------------------------------------- */}

      <header className="relative z-20 w-full px-4 md:px-8 py-4 bg-[#06331e] border-b border-[#ecee25]/20 flex flex-wrap items-center justify-between gap-4">
        {/* Left Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={onGoHome}
        >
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

        {/* View Mode Switcher */}
        <div
          data-no-export="true"
          className="flex items-center bg-emerald-950/80 p-1 rounded-xl border border-[#ecee25]/30"
        >
          <button
            onClick={() => setViewMode('FRAME')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'FRAME'
                ? 'bg-[#ecee25] text-black shadow-md'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <span>🔍</span>
            FRAME
          </button>

          <button
            onClick={() => setViewMode('IDCARD')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'IDCARD'
                ? 'bg-[#ecee25] text-black shadow-md'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <span>🪪</span>
            ID CARD
          </button>

          <button
            onClick={() => setViewMode('BOTH')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'BOTH'
                ? 'bg-[#ecee25] text-black shadow-md'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <span>🏝️</span>
            BOTH
          </button>
        </div>

        {/* Right Actions */}
        <div
          data-no-export="true"
          className="flex items-center gap-2"
        >
          <button
            onClick={onEditDetails}
            className="px-3 py-1.5 bg-emerald-900/80 hover:bg-emerald-800 text-[#ecee25] text-xs font-mono-tech font-bold rounded-lg border border-[#ecee25]/30 transition-colors cursor-pointer flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            EDIT
          </button>

          <button
            onClick={onGoHome}
            className="px-3 py-1.5 bg-black/40 hover:bg-black/60 text-white text-xs font-mono-tech font-bold rounded-lg border border-white/20 transition-colors cursor-pointer"
          >
            HOME
          </button>
        </div>
      </header>

      {/* --------------------------------------------------- */}
      {/* MAIN CANVAS */}
      {/* --------------------------------------------------- */}

      <main className="relative flex-1 max-w-7xl w-full mx-auto px-4 py-6 md:py-10 flex flex-col items-center justify-center">
        {/* Left Palm Decoration */}
        <div className="absolute left-2 bottom-10 opacity-20 pointer-events-none hidden xl:block">
          <svg
            className="w-64 h-64 text-emerald-400"
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            <path d="M20 90 L30 40 C35 20 60 10 80 20 C60 35 40 45 35 90 Z" />
          </svg>
        </div>

        {/* Right Palm Decoration */}
        <div className="absolute right-2 bottom-10 opacity-20 pointer-events-none hidden xl:block">
          <svg
            className="w-64 h-64 text-emerald-400"
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            <path d="M80 90 L70 40 C65 20 40 10 20 20 C40 35 60 45 65 90 Z" />
          </svg>
        </div>

        {/* Main Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* ------------------------------------------------ */}
          {/* LEFT HERO */}
          {/* ------------------------------------------------ */}

          <div className="lg:col-span-5 flex flex-col items-start space-y-5 text-left">
            {/* Title */}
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

            {/* Banner */}
            <div className="bg-[#ff1493]/90 text-[#ecee25] px-4 py-2 rounded-lg text-xs sm:text-sm font-mono-tech font-extrabold tracking-wider border border-[#ecee25]">
              UPLOAD. GET FRAMED. MAKE SOME NOISE.
            </div>

            {/* Feature Badges */}
            <div className="grid grid-cols-3 gap-3 w-full pt-2">
              <div className="p-2.5 bg-black/40 border border-[#ecee25]/30 rounded-xl text-center">
                <div className="text-xs text-[#ecee25] font-mono-tech font-bold flex items-center justify-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-[#ecee25]" />
                  INSTANT
                </div>

                <div className="text-[10px] text-white/70 mt-1">
                  Seconds to frame
                </div>
              </div>

              <div className="p-2.5 bg-black/40 border border-[#ecee25]/30 rounded-xl text-center">
                <div className="text-xs text-[#ff1493] font-mono-tech font-bold flex items-center justify-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  PERSONAL
                </div>

                <div className="text-[10px] text-white/70 mt-1">
                  Your name & class
                </div>
              </div>

              <div className="p-2.5 bg-black/40 border border-[#ecee25]/30 rounded-xl text-center">
                <div className="text-xs text-[#38ef7d] font-mono-tech font-bold flex items-center justify-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  SHINE
                </div>

                <div className="text-[10px] text-white/70 mt-1">
                  Share on X
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="mt-3 flex items-center justify-center w-full">
              <div className="p-3 bg-white rounded-2xl shadow-md flex items-center gap-3 sm:gap-4">
                <img
                  src={customQrImage}
                  alt="QR Code"
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-xl object-contain"
                />

                <span className="text-sm font-mono-tech font-black text-[#ff1493] pr-2">
                  #FRAMEINGOA
                </span>
              </div>
            </div>
          </div>

          {/* ------------------------------------------------ */}
          {/* RIGHT SIDE */}
          {/* ------------------------------------------------ */}

          <div
            ref={exportTargetRef}
            className="lg:col-span-7 flex flex-col items-center justify-center w-full min-h-[560px] lg:min-h-[620px]"
          >
            {/* FRAME ONLY */}
            {viewMode === 'FRAME' && (
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.95,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                className="flex flex-col items-center justify-center w-full my-4"
              >
                {renderFrameContent()}
              </motion.div>
            )}

            {/* ID CARD ONLY */}
            {viewMode === 'IDCARD' && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="flex flex-col items-center justify-center w-full my-4"
              >
                {renderCardContent()}
              </motion.div>
            )}

            {/* BOTH */}
            {viewMode === 'BOTH' && (
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.98,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 w-full my-4"
              >
                {renderFrameContent()}
                {renderCardContent()}
              </motion.div>
            )}
          </div>
        </div>

        {/* ------------------------------------------------ */}
        {/* BOTTOM ACTIONS */}
        {/* ------------------------------------------------ */}

        <motion.div
          data-no-export="true"
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="w-full max-w-4xl mt-8 p-4 bg-[#052918] border-2 border-[#ecee25]/40 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {/* Hashtag */}
          <div className="text-center sm:text-left">
            <span className="text-xs font-mono-tech text-[#ecee25] uppercase tracking-wider block">
              SHARE IT ON X WITH
            </span>

            <span className="text-lg font-black text-[#ff1493] tracking-wide">
              #FRAMEINGOA
            </span>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
            {/* Change Details */}
            <button
              onClick={onEditDetails}
              className="px-5 py-3 bg-[#ecee25] hover:bg-yellow-300 text-black font-black text-sm uppercase tracking-wider rounded-xl shadow-md transition-transform hover:scale-105 cursor-pointer flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              CHANGE DETAILS
            </button>

            {/* Download */}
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

                  {viewMode === 'FRAME' &&
                    'DOWNLOAD FRAME (PNG)'}

                  {viewMode === 'IDCARD' &&
                    'DOWNLOAD ID CARD (PNG)'}

                  {viewMode === 'BOTH' &&
                    'DOWNLOAD BOTH (PNG)'}
                </>
              )}
            </button>

            {/* Twitter */}
            <button
              onClick={handleShareTweet}
              className="px-5 py-3 bg-[#1d9bf0] hover:bg-sky-500 text-white font-black text-sm uppercase tracking-wider rounded-xl shadow-md transition-transform hover:scale-105 cursor-pointer flex items-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              TWEET PASS
            </button>
          </div>
        </motion.div>
      </main>

      {/* --------------------------------------------------- */}
      {/* FOOTER */}
      {/* --------------------------------------------------- */}

      <footer
        data-no-export="true"
        className="w-full bg-[#052918] py-3 text-center text-xs font-mono-tech text-[#ecee25]/80 border-t border-[#ecee25]/20"
      >
        HH GOA 2026 • Official Builder Pass • Built by 2:47PM Studio
      </footer>
    </div>
  );
};