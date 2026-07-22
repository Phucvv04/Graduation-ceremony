import React, { useRef, useState } from 'react';
import { FaGraduationCap, FaLocationDot, FaClock, FaBuildingColumns, FaQuoteLeft } from 'react-icons/fa6';

export default function InvitationCard({ 
  cardData, 
  theme = 'blush', 
  fontStyle = 'editorial',
  is3DTilt = true 
}) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    if (!is3DTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rX = ((y - centerY) / centerY) * -6; // max 6 deg
    const rY = ((x - centerX) / centerX) * 6;  // max 6 deg

    setRotateX(rX);
    setRotateY(rY);
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  // Font family selector mapping
  const getScriptFontClass = () => {
    if (fontStyle === 'script') return 'font-script text-4xl sm:text-5xl md:text-6xl text-[#ab7a24] my-2 font-normal';
    if (fontStyle === 'modern') return 'font-sans font-semibold text-2xl sm:text-3xl md:text-4xl text-[#2b2322] tracking-wide my-3 uppercase';
    return 'font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#2b2322] font-semibold my-2 tracking-wide'; // editorial
  };

  return (
    <div className="w-full max-w-2xl mx-auto perspective-1000 py-4">
      {/* 3D Tilt Wrapper */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: rotateX === 0 ? 'transform 0.6s ease-out' : 'none',
        }}
        id="graduation-card-capture"
        className="relative w-full aspect-[1/1.42] min-h-[720px] rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(92,59,63,0.22)] border border-[#e8d7d4] bg-[#fdfbf7] select-none transition-shadow duration-300 hover:shadow-[0_35px_70px_-10px_rgba(92,59,63,0.3)]"
      >
        {/* Background Artwork Layer (Generated Luxury White Roses, Peonies, Eucalyptus & Soft Sunlight) */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-95 transition-opacity duration-500"
          style={{ backgroundImage: `url('/card-bg.png')` }}
        />

        {/* Dynamic Theme Color Overlay if custom palette selected */}
        {theme === 'ivory' && (
          <div className="absolute inset-0 bg-[#faf6f0]/40 mix-blend-color-burn pointer-events-none" />
        )}
        {theme === 'eucalyptus' && (
          <div className="absolute inset-0 bg-[#edf2ec]/35 mix-blend-color-burn pointer-events-none" />
        )}

        {/* Cotton Paper Grain Texture */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20 mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />

        {/* Sunlight Shadow & Soft Beam Reflection */}
        <div 
          className="sunlight-overlay" 
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.05) 50%, rgba(0,0,0,0.03) 100%)`
          }}
        />

        {/* Metallic Gold Arched Frame Overlay (In SVG for crisp highDPI gold foil detail) */}
        <div className="absolute inset-4 sm:inset-6 md:inset-8 pointer-events-none z-10 flex flex-col justify-between">
          <svg className="w-full h-full" viewBox="0 0 500 710" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="goldArchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#bf953f" />
                <stop offset="25%" stopColor="#fcf6ba" />
                <stop offset="50%" stopColor="#b38728" />
                <stop offset="75%" stopColor="#fbf5b7" />
                <stop offset="100%" stopColor="#aa771c" />
              </linearGradient>
              <filter id="goldGlow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#d4af37" floodOpacity="0.3" />
              </filter>
            </defs>

            {/* Inner Gold Foil Arch Line */}
            <path
              d="M 50,660 L 50,220 A 200,200 0 0,1 450,220 L 450,660 Z"
              stroke="url(#goldArchGrad)"
              strokeWidth="2.5"
              fill="none"
              filter="url(#goldGlow)"
            />

            {/* Double Fine Outer Arch Line */}
            <path
              d="M 42,668 L 42,220 A 208,208 0 0,1 458,220 L 458,668 Z"
              stroke="url(#goldArchGrad)"
              strokeWidth="0.8"
              strokeDasharray="4 2"
              fill="none"
              opacity="0.75"
            />

            {/* Elegant Corner Filigree Accents */}
            <circle cx="50" cy="660" r="3" fill="url(#goldArchGrad)" />
            <circle cx="450" cy="660" r="3" fill="url(#goldArchGrad)" />
            <circle cx="250" cy="20" r="4" fill="url(#goldArchGrad)" />
          </svg>
        </div>

        {/* Card Content Layout (Minimal Editorial Hierarchy with generous whitespace) */}
        <div className="relative z-20 h-full flex flex-col justify-between items-center text-center px-8 sm:px-12 md:px-16 py-12 sm:py-16 md:py-20 text-[#2b2322]">
          
          {/* Header Section */}
          <div className="flex flex-col items-center gap-2 mt-2">
            {/* Graduation Cap Icon in Gold Foil */}
            <div className="w-12 h-12 rounded-full border border-amber-300/80 bg-amber-50/60 flex items-center justify-center text-[#aa7a22] shadow-sm mb-1">
              <FaGraduationCap className="text-2xl" />
            </div>

            {/* Title: 🎓 LỄ TỐT NGHIỆP */}
            <h1 className="font-serif text-lg sm:text-xl md:text-2xl tracking-[0.3em] uppercase text-[#aa7a22] font-semibold flex items-center gap-2">
              LỄ TỐT NGHIỆP
            </h1>
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent my-1" />
          </div>

          {/* Invitation Callout */}
          <div className="my-auto py-4 flex flex-col items-center max-w-md w-full">
            <p className="font-serif italic text-base sm:text-lg text-[#6b5c5a] font-normal tracking-wide">
              {cardData.invitationIntro || 'Trân trọng kính mời'}
            </p>

            <p className="font-serif italic text-sm sm:text-base text-[#7c6967] mt-1 tracking-wider">
              {cardData.invitationBody || 'Đến tham dự buổi lễ tốt nghiệp của'}
            </p>

            {/* Student Name Focal Point (Prominent Editorial Typography) */}
            <div className="my-4 w-full">
              <h2 className={getScriptFontClass()}>
                {cardData.studentName || 'Nguyễn Thị Phương Anh'}
              </h2>
              {cardData.degreeMajor && (
                <p className="text-xs sm:text-sm tracking-[0.2em] text-[#8e7c7a] uppercase font-medium mt-1">
                  {cardData.degreeMajor}
                </p>
              )}
            </div>

            {/* University Name */}
            <div className="mt-2">
              <p className="font-serif text-sm sm:text-base md:text-lg tracking-[0.35em] text-[#aa7a22] uppercase font-bold gold-text-shimmer">
                {cardData.universityName || 'ĐẠI HỌC PHENIKAA'}
              </p>
            </div>
          </div>

          {/* Date & Location Section */}
          <div className="w-full max-w-md border-t border-b border-amber-300/40 py-4 my-2 flex flex-col sm:flex-row items-center justify-around gap-4 text-xs sm:text-sm text-[#4a3e3d]">
            
            {/* Time */}
            <div className="flex items-center gap-2">
              <FaClock className="text-amber-700/80 text-sm flex-shrink-0" />
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-widest text-[#8e7c7a] font-semibold">Thời gian</span>
                <span className="font-serif font-semibold text-sm sm:text-base text-[#2b2322]">
                  {cardData.eventTime || '08:00 - 27/08/2026'}
                </span>
              </div>
            </div>

            <div className="hidden sm:block w-[1px] h-8 bg-amber-300/50" />

            {/* Location */}
            <div className="flex items-center gap-2">
              <FaLocationDot className="text-amber-700/80 text-sm flex-shrink-0" />
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-widest text-[#8e7c7a] font-semibold">Địa điểm</span>
                <span className="font-serif font-semibold text-xs sm:text-sm text-[#2b2322] block leading-tight">
                  {cardData.venueName || 'Đại học Phenikaa'}
                </span>
                <span className="text-[11px] text-[#6b5c5a] block">
                  {cardData.venueAddress || 'Yên Nghĩa, Hà Đông, Hà Nội'}
                </span>
              </div>
            </div>
          </div>

          {/* Footer Closing */}
          <div className="mt-3 mb-1">
            <p className="font-serif italic text-sm sm:text-base text-[#aa7a22] tracking-wider font-medium">
              {cardData.closingText || 'Rất hân hạnh được đón tiếp!'}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
