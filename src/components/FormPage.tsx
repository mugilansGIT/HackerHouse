import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Upload } from 'lucide-react';
import { BuilderPassData } from '../types';
import { BUILDER_CLASSES } from '../data/samples';
import { StudioLogo } from './StudioLogo';

interface FormPageProps {
  onBackToHome: () => void;
  onSubmitForm: (data: BuilderPassData) => void;
  initialData: BuilderPassData;
}

export const FormPage: React.FC<FormPageProps> = ({
  onBackToHome,
  onSubmitForm,
  initialData,
}) => {
  const [fullName, setFullName] = useState(initialData.fullName || '');
  const [stackRole, setStackRole] = useState(initialData.stackRole || '');
  const [builderClass, setBuilderClass] = useState(initialData.builderClass || 'WAVE MAKER');
  const [photoUrl, setPhotoUrl] = useState(initialData.photoUrl || '');
  const [isDragging, setIsDragging] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [zoom, setZoom] = useState(initialData.zoom || 1);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setPhotoError('Please select a valid image file (JPG, PNG, WEBP, or HEIC).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setPhotoError('Image size should be less than 10MB.');
      return;
    }

    setPhotoError('');
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setPhotoUrl(e.target.result as string);
        setZoom(1);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoUrl) {
      setPhotoError('Please upload a photo before generating your pass.');
      fileInputRef.current?.click();
      return;
    }

    const nameToSubmit = fullName.trim() || 'BUILDER FROM GOA';
    const roleToSubmit = stackRole.trim() || 'AI, DS';

    onSubmitForm({
      fullName: nameToSubmit,
      stackRole: roleToSubmit,
      photoUrl,
      builderClass,
      ticketId: initialData.ticketId || `HH-GOA-${Math.floor(1000 + Math.random() * 9000)}`,
      joinedDate: '28-31 OCT 2026',
      zoom,
    });
  };

  return (
    <div className="relative min-h-screen w-full bg-[#eef3f0] text-slate-900 flex flex-col justify-between font-sans select-none overflow-x-hidden">
      {/* Background Dot Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#0d5933_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      {/* Top Header Bar matching reference */}
      <header className="relative z-10 w-full bg-[#0d5933] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#ecee25] shadow-md">
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-serif-display font-black text-xl text-[#ecee25] leading-none tracking-tight">
                HACKER HOUSE
              </span>
              <span className="bg-[#ff1493] text-white text-xs px-2 py-0.5 rounded border border-[#ecee25] font-bold transform -rotate-2">
                गोवा
              </span>
            </div>
            <span className="text-[11px] text-emerald-200 font-mono-tech tracking-wider mt-0.5">
              Builder Social Card Generator
            </span>
          </div>
        </div>

        {/* Right Nav Controls */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBackToHome}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#072919] hover:bg-[#051f13] text-[#ecee25] text-xs font-mono-tech font-bold rounded-lg border border-[#ecee25]/30 transition-all cursor-pointer shadow-sm active:scale-95"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> HOME
          </button>

          <div className="flex items-center cursor-pointer" onClick={onBackToHome}>
            <StudioLogo size="sm" />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 flex-1 max-w-2xl w-full mx-auto px-4 py-8 md:py-12 flex flex-col items-center justify-center">
        {/* Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2 mb-8"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Hacker House Builder Pass
          </h1>
          <p className="text-sm md:text-base text-slate-600 font-medium">
            Personalize & generate your official builder pass for Hacker House 2026
          </p>
        </motion.div>

        {/* Main Form Box */}
        <motion.form
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          onSubmit={handleSubmit}
          className="w-full bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 md:p-10 shadow-xl space-y-6"
        >
          {/* Builder Photo Section */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-800">
              Builder Photo
            </label>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative bg-[#e2e9e5] border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
                isDragging
                  ? 'border-[#0d5933] bg-[#d5e2da]'
                  : photoUrl
                  ? 'border-emerald-600/60 bg-[#e2e9e5]'
                  : 'border-slate-300/80 hover:border-[#0d5933]/60'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleFileUpload(e.target.files[0]);
                  }
                }}
                className="hidden"
              />

              {photoUrl ? (
                <div className="flex flex-col items-center gap-3 w-full" onClick={(e) => e.stopPropagation()}>
                  <div className="relative w-32 h-32 rounded-full border-4 border-[#0d5933] shadow-md bg-white overflow-hidden">
                    <img
                      src={photoUrl}
                      alt="Uploaded Builder"
                      className="w-full h-full object-cover"
                      style={{ transform: `scale(${zoom})` }}
                    />
                  </div>

                  {/* Zoom Controls */}
                  <div className="flex items-center gap-2 bg-white/80 px-3 py-1.5 rounded-xl border border-slate-300 shadow-sm">
                    <span className="text-[11px] font-bold text-slate-600 font-mono-tech">ZOOM</span>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(2)))}
                      className="w-6 h-6 bg-slate-100 hover:bg-slate-200 border rounded text-xs font-bold text-slate-800 flex items-center justify-center cursor-pointer"
                      aria-label="Zoom out"
                    >
                      −
                    </button>
                    <input
                      type="range"
                      min="0.5"
                      max="2"
                      step="0.01"
                      value={zoom}
                      onChange={(e) => setZoom(Number(e.target.value))}
                      className="w-24 accent-[#0d5933] cursor-pointer"
                      aria-label="Zoom slider"
                    />
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.min(2, +(z + 0.1).toFixed(2)))}
                      className="w-6 h-6 bg-slate-100 hover:bg-slate-200 border rounded text-xs font-bold text-slate-800 flex items-center justify-center cursor-pointer"
                      aria-label="Zoom in"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs font-bold text-[#0d5933] hover:underline"
                    >
                      Change photo
                    </button>
                    <span className="text-slate-300">•</span>
                    <button
                      type="button"
                      onClick={() => {
                        setPhotoUrl('');
                        setPhotoError('');
                      }}
                      className="text-xs font-bold text-red-600 hover:underline"
                    >
                      Remove photo
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-12 h-12 rounded-full bg-[#cbd8d2] text-[#0d5933] flex items-center justify-center shadow-sm mb-1">
                    <Upload className="w-5 h-5 text-slate-700" />
                  </div>
                  <p className="text-sm font-bold text-slate-800">
                    Drop your photo here or click to browse
                  </p>
                  <p className="text-xs text-slate-500 font-medium">
                    JPG, PNG, WEBP or HEIC • Max 10MB
                  </p>
                </>
              )}
            </div>

            {photoError && (
              <p className="text-xs text-red-600 font-medium mt-1">{photoError}</p>
            )}
          </div>

          {/* Full Name Field */}
          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-800">
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Nikola Tesla"
              required
              className="w-full px-4 py-3.5 bg-[#f3f7f4] border border-slate-200/90 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0d5933] font-medium text-sm transition-all"
            />
          </div>

          {/* Stack / Role Field */}
          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-800">
              Stack / Role
            </label>
            <input
              type="text"
              value={stackRole}
              onChange={(e) => setStackRole(e.target.value)}
              placeholder="e.g. AI, DS"
              required
              className="w-full px-4 py-3.5 bg-[#f3f7f4] border border-slate-200/90 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0d5933] font-medium text-sm transition-all"
            />
          </div>

          {/* Builder Class Tag Selection */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-slate-800">
                Builder Class Tag
              </label>
              <span className="text-xs text-slate-400 font-normal">
                Appears on Pass
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {BUILDER_CLASSES.map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setBuilderClass(cls)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold font-mono-tech tracking-wide transition-all cursor-pointer ${
                    builderClass === cls
                      ? 'bg-[#ff1493] text-white shadow-sm'
                      : 'bg-[#e2e9e5] hover:bg-[#d4ded8] text-slate-700'
                  }`}
                >
                  {cls}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button matching reference */}
          <button
            type="submit"
            className="w-full py-4 bg-[#0d3b25] hover:bg-[#08291a] text-[#ecee25] font-black text-base sm:text-lg rounded-2xl shadow-md transition-all active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wide font-mono-tech mt-4"
          >
            <span>GENERATE PASS</span>
            <span className="text-xl">→</span>
          </button>
        </motion.form>
      </main>

      {/* Bottom Footer Bar matching reference */}
      <footer className="relative z-10 w-full bg-[#0d5933] text-white py-3 px-4 text-center text-xs font-mono-tech border-t border-[#ecee25]/20">
        Hacker House 2026 • Build in Goa, Ship from Paradise
      </footer>
    </div>
  );
};
