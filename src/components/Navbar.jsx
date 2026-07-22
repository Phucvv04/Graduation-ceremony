import React from 'react';
import { FaGraduationCap, FaMusic, FaVolumeXmark, FaSliders, FaCheck, FaLocationDot, FaPaperPlane, FaDownload } from 'react-icons/fa6';
import { HiSparkles } from 'react-icons/hi2';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  isPlayingMusic, 
  onToggleMusic, 
  onOpenEnvelope,
  onOpenRsvp,
  onOpenVenue,
  onExportImage
}) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#fdfbf7]/90 backdrop-blur-md border-b border-[#ebd7d4] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#d4af37] via-[#fff3be] to-[#b38728] p-[1.5px] shadow-sm">
            <div className="w-full h-full rounded-full bg-[#fdfbf7] flex items-center justify-center text-[#aa7a22]">
              <FaGraduationCap className="text-xl" />
            </div>
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold tracking-wider text-[#2b2322]">
              PHENIKAA UNIVERSITY
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#aa7a22] font-semibold flex items-center gap-1">
              <HiSparkles className="text-xs" /> Thiệp Mời Tốt Nghiệp 2026
            </p>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-2 bg-[#f4eceb] p-1.5 rounded-full border border-amber-200/50">
          <button
            onClick={() => setActiveTab('view')}
            className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
              activeTab === 'view'
                ? 'bg-[#fdfbf7] text-[#2b2322] shadow-sm text-amber-900 border border-amber-200'
                : 'text-[#6b5c5a] hover:text-[#2b2322]'
            }`}
          >
            Xem Thiệp
          </button>
          
          <button
            onClick={() => setActiveTab('customize')}
            className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-1.5 ${
              activeTab === 'customize'
                ? 'bg-[#fdfbf7] text-[#2b2322] shadow-sm border border-amber-200'
                : 'text-[#6b5c5a] hover:text-[#2b2322]'
            }`}
          >
            <FaSliders className="text-xs text-[#aa7a22]" /> Chỉnh Sửa
          </button>

          <button
            onClick={onOpenRsvp}
            className="px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase text-[#6b5c5a] hover:text-[#2b2322] flex items-center gap-1.5 transition-colors"
          >
            <FaPaperPlane className="text-xs text-amber-600" /> Xác Nhận RSVP
          </button>

          <button
            onClick={onOpenVenue}
            className="px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase text-[#6b5c5a] hover:text-[#2b2322] flex items-center gap-1.5 transition-colors"
          >
            <FaLocationDot className="text-xs text-rose-500" /> Địa Điểm
          </button>
        </nav>

        {/* Action Controls (Music, Envelope, Export) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Music Toggle */}
          <button
            onClick={onToggleMusic}
            title={isPlayingMusic ? "Tắt âm nhạc" : "Bật âm nhạc dương cầm sang trọng"}
            className={`p-2.5 rounded-full border transition-all duration-300 ${
              isPlayingMusic 
                ? 'bg-amber-100 border-amber-400 text-amber-800 animate-pulse'
                : 'bg-white border-amber-200 text-gray-500 hover:text-amber-700'
            }`}
          >
            {isPlayingMusic ? <FaMusic className="text-sm" /> : <FaVolumeXmark className="text-sm" />}
          </button>

          {/* Re-open Envelope */}
          <button
            onClick={onOpenEnvelope}
            className="hidden sm:inline-flex btn-outline py-2 px-4 text-[11px]"
          >
            ✉️ Xem Phong Bì
          </button>

          {/* Download Image Button */}
          <button
            onClick={onExportImage}
            className="btn-gold py-2 px-4 text-[11px]"
          >
            <FaDownload className="text-xs" /> Tải Thiệp 4K
          </button>
        </div>

      </div>
    </header>
  );
}
