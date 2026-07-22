import React, { useState, useEffect } from 'react';
import { ambientPlayer } from './utils/audioPlayer';
import { 
  FaArrowLeft, 
  FaMusic, 
  FaBuildingColumns, 
  FaLocationDot, 
  FaThumbtack, 
  FaGraduationCap 
} from 'react-icons/fa6';
import { HiSparkles } from 'react-icons/hi2';

// Vector SVG Phenikaa Logo Component
function PhenikaaLogo({ size = "normal", textColor = "#162a45" }) {
  const logoScale = size === "small" ? "w-8 h-8" : size === "large" ? "w-16 h-16" : "w-12 h-12";
  return (
    <div className="flex flex-col items-center justify-center">
      <svg className={logoScale} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Crescent outer shape */}
        <path 
          d="M50 10 C25 10 10 30 10 55 C10 80 30 90 50 90 C70 90 85 80 88 65 C80 75 65 80 50 80 C35 80 22 70 22 55 C22 38 35 22 50 22 C60 22 70 26 76 33 C74 24 63 10 50 10 Z" 
          fill={textColor} 
        />
        {/* Orange accent arc */}
        <path 
          d="M50 24 C58 24 65 28 70 34 C67 29 60 26 52 26 C45 26 38 29 34 34 C38 28 44 24 50 24 Z" 
          fill="#f97316" 
        />
      </svg>
      <div className="text-center font-bold tracking-wider leading-none mt-1" style={{ color: textColor }}>
        <span className="block text-xs sm:text-sm tracking-[0.2em] font-sans font-extrabold">PHENIKAA</span>
        <span className="block text-[8px] sm:text-[9px] tracking-[0.35em] font-sans font-semibold text-slate-500 mt-0.5">UNIVERSITY</span>
      </div>
    </div>
  );
}

// Gold Cloud & Wave Watermark Line Art SVG
function TraditionalCloudWatermark() {
  return (
    <div className="absolute top-4 right-16 sm:right-32 pointer-events-none opacity-40 z-10">
      <svg className="w-32 sm:w-48 h-16 sm:h-24 stroke-[#c59b27]" viewBox="0 0 200 100" fill="none" strokeWidth="1">
        <path d="M20 50 Q 40 20 60 50 T 100 50 T 140 50 T 180 50" opacity="0.6" />
        <path d="M40 35 Q 60 10 80 35 T 120 35 T 160 35" opacity="0.8" />
        <path d="M10 65 Q 40 40 70 65 T 130 65 T 190 65" opacity="0.4" />
      </svg>
    </div>
  );
}

function TraditionalCornerWatermark() {
  return (
    <div className="absolute bottom-2 left-2 pointer-events-none opacity-30 z-10">
      <svg className="w-24 sm:w-36 h-24 sm:h-36 stroke-[#c59b27]" viewBox="0 0 100 100" fill="none" strokeWidth="0.8">
        <circle cx="0" cy="100" r="90" strokeDasharray="3 3" />
        <circle cx="0" cy="100" r="75" />
        <circle cx="0" cy="100" r="60" strokeDasharray="2 2" />
        <circle cx="0" cy="100" r="45" />
        <circle cx="0" cy="100" r="30" />
        <circle cx="0" cy="100" r="15" />
      </svg>
    </div>
  );
}

function TraditionalCornerWatermarkRight() {
  return (
    <div className="absolute bottom-2 right-2 pointer-events-none opacity-30 z-10">
      <svg className="w-24 sm:w-36 h-24 sm:h-36 stroke-[#c59b27]" viewBox="0 0 100 100" fill="none" strokeWidth="0.8">
        <circle cx="100" cy="100" r="90" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="75" />
        <circle cx="100" cy="100" r="60" strokeDasharray="2 2" />
        <circle cx="100" cy="100" r="45" />
        <circle cx="100" cy="100" r="30" />
        <circle cx="100" cy="100" r="15" />
      </svg>
    </div>
  );
}

export default function App() {
  // Navigation State: 'envelope-open' | 'card-detail'
  const [viewState, setViewState] = useState('envelope-open');
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  // Live Countdown Hook targeting 26.07.2026 11:00 AM
  const targetDate = new Date('2026-07-26T11:00:00');
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 14, minutes: 59, seconds: 29 });

  useEffect(() => {
    const updateCountdown = () => {
      const diff = +targetDate - +new Date();
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleMusic = () => {
    const playing = ambientPlayer.toggle();
    setIsPlayingMusic(playing);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden select-none bg-slate-900 font-sans text-slate-800 flex flex-col justify-between">
      
      {/* Background School Campus Image from public/ */}
      <div 
        className={`fixed inset-0 bg-auto bg-no-repeat bg-center transition-all duration-1000 ${
          viewState === 'card-detail' ? 'scale-105 filter blur-[2px] brightness-75' : 'scale-100'
        }`}
        style={{ backgroundImage: `url('/picschool.jpg')` }}
      />
      
      {/* Soft gradient overlay for atmospheric depth */}
      <div 
        className={`fixed inset-0 transition-opacity duration-1000 pointer-events-none ${
          viewState === 'card-detail' ? 'bg-slate-950/50' : 'bg-black/15'
        }`} 
      />

      {/* Floating Sparkles effect for Card Detail View */}
      {viewState === 'card-detail' && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
          <div className="absolute top-1/4 left-10 w-2 h-2 rounded-full bg-amber-200 sparkle-glow" />
          <div className="absolute top-1/3 right-12 w-3 h-3 rounded-full bg-yellow-100 sparkle-glow" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-1/4 left-1/3 w-2.5 h-2.5 rounded-full bg-amber-300 sparkle-glow" style={{ animationDelay: '2s' }} />
        </div>
      )}

      {/* Top Left "Quay lại" Back Button (Visible in Envelope-Open & Card-Detail states) */}
      {viewState !== 'cover' && (
        <button
          onClick={() => {
            if (viewState === 'card-detail') setViewState('envelope-open');
            else setViewState('cover');
          }}
          className="fixed top-5 left-5 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-[#162a45]/90 hover:bg-[#162a45] backdrop-blur-md text-white text-xs font-semibold tracking-wider shadow-lg border border-amber-300/30 transition-all active:scale-95 cursor-pointer"
        >
          <FaArrowLeft className="text-xs text-amber-300" /> Quay lại
        </button>
      )}

      {/* Top Right Music Audio Toggle Button (🎵 ||) */}
      <div className="fixed top-5 right-5 z-50">
        <button
          onClick={handleToggleMusic}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-full backdrop-blur-md border transition-all duration-300 cursor-pointer shadow-lg ${
            isPlayingMusic 
              ? 'bg-[#162a45]/90 border-amber-400 text-amber-300 animate-pulse' 
              : 'bg-[#162a45]/80 border-amber-200/40 text-slate-300 hover:text-white'
          }`}
          title={isPlayingMusic ? "Tắt âm nhạc" : "Bật âm nhạc dương cầm"}
        >
          <FaMusic className="text-xs" />
          <div className="flex items-center gap-0.5 h-3">
            <span className={`w-0.5 bg-amber-400 rounded-full transition-all ${isPlayingMusic ? 'h-3 animate-bounce' : 'h-1.5'}`} />
            <span className={`w-0.5 bg-amber-400 rounded-full transition-all ${isPlayingMusic ? 'h-2 animate-bounce [animation-delay:0.2s]' : 'h-2.5'}`} />
            <span className={`w-0.5 bg-amber-400 rounded-full transition-all ${isPlayingMusic ? 'h-3 animate-bounce [animation-delay:0.4s]' : 'h-1.5'}`} />
          </div>
        </button>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* SCREEN 1: ENVELOPE OPENED PREVIEW (Inside Envelope & Tag)     */}
      {/* ------------------------------------------------------------- */}
      {viewState === 'envelope-open' && (
        <div className="relative z-30 min-h-screen flex flex-col items-center justify-center px-4 py-8">
          
          <TraditionalCloudWatermark />

          {/* Opened Envelope Container */}
          <div className="relative max-w-xl w-full mx-auto my-auto mt-20 sm:mt-24">
            
            {/* Top Flap (pointing up) */}
            <div className="absolute top-[-100px] sm:top-[-130px] left-0 w-full h-[120px] sm:h-[150px] z-10" style={{ filter: 'drop-shadow(0 -5px 10px rgba(0,0,0,0.05))' }}>
              <div 
                className="w-full h-full bg-[#f4ebd9]"
                style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }}
              />
            </div>

            {/* Envelope Back Interior */}
            <div className="absolute inset-0 w-full h-full bg-[#f8f5f0] rounded-b-[24px] rounded-t-sm z-10 shadow-inner border border-amber-300/40" />

            {/* Inside Invitation Card (Pulled out) */}
            <div className="relative z-20 mx-auto max-w-lg w-[92%] bg-[#fdfbf7] rounded-2xl p-6 sm:p-8 sm:pb-12 shadow-[0_10px_30px_rgba(0,0,0,0.2)] border border-amber-200/80 text-center transform -translate-y-12 sm:-translate-y-16 mb-24">
              
              {/* Inner Gold Frame with corner accents */}
              <div className="absolute inset-3 sm:inset-4 border border-[#c59b27]/40 rounded-lg pointer-events-none z-10" />
              <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-[#c59b27] pointer-events-none z-10" />
              <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-[#c59b27] pointer-events-none z-10" />
              <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-[#c59b27] pointer-events-none z-10" />
              <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-[#c59b27] pointer-events-none z-10" />

              {/* Right Side Vertical Hanging Navy Ribbon Tag */}
              <div className="absolute -top-3 right-4 sm:right-6 w-12 sm:w-16 bg-[#162a45] rounded-b-lg border-x-2 border-b-2 border-[#c59b27] shadow-xl p-2 flex flex-col items-center justify-start text-amber-300 z-30 h-max pb-4">
                <div className="absolute inset-1 border border-amber-400/40 rounded-b-md pointer-events-none" />
                
                <div className="writing-mode-vertical font-script text-2xl sm:text-3xl text-amber-200 tracking-wider mt-4">
                  Vũ Thị Thu Liên
                </div>

                <div className="writing-mode-vertical text-[8px] sm:text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-slate-300 mt-4">
                  QUẢN TRỊ KINH DOANH
                </div>

                <div className="text-amber-400 text-xs mt-4">
                  ❖
                </div>
              </div>

              {/* Main Card Content */}
              <div className="pr-14 sm:pr-20 text-left flex flex-col justify-center min-h-[300px]">
                {/* Phenikaa Logo (Centered in remaining space) */}
                <div className="flex justify-center mb-4 relative z-20">
                  <PhenikaaLogo size="small" textColor="#162a45" />
                </div>

                {/* Cursive Name Intro */}
                <div className="font-script text-4xl sm:text-5xl text-[#c59b27] my-1 text-center relative z-20">
                  Thu Liên's
                </div>

                {/* Title */}
                <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#162a45] uppercase tracking-widest leading-tight text-center relative z-20">
                  GRADUATION
                </h2>
                <p className="font-serif italic text-lg sm:text-xl text-[#162a45] font-medium text-center relative z-20">
                  Ceremony 2026
                </p>

                {/* Top Gold Line with Diamond */}
                <div className="flex items-center justify-center my-6 relative z-20">
                  <div className="w-16 sm:w-20 h-[1px] bg-[#c59b27]" />
                  <div className="w-2 h-2 rotate-45 bg-[#c59b27] mx-2" />
                  <div className="w-16 sm:w-20 h-[1px] bg-[#c59b27]" />
                </div>

                {/* Date & Location Grid */}
                <div className="flex justify-center items-center text-center font-serif text-[#162a45] space-x-6 sm:space-x-10 relative z-20">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] sm:text-xs uppercase tracking-widest mb-1 text-slate-500 font-sans">ON</span>
                    <span className="text-sm sm:text-base mb-0.5 font-medium">Sunday</span>
                    <span className="text-sm sm:text-base font-medium">26.07.2026</span>
                  </div>
                  <div className="h-12 w-[1px] bg-[#c59b27]/60" />
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] sm:text-xs uppercase tracking-widest mb-1 text-slate-500 font-sans">AT</span>
                    <span className="text-sm sm:text-base mb-0.5 font-medium">Trường Kinh Tế</span>
                    <span className="text-sm sm:text-base font-medium">11 AM - 12 PM</span>
                  </div>
                </div>

                {/* Bottom Gold Line with Diamond */}
                <div className="flex items-center justify-center my-6 relative z-20">
                  <div className="w-16 sm:w-20 h-[1px] bg-[#c59b27]" />
                  <div className="w-2 h-2 rotate-45 bg-[#c59b27] mx-2" />
                  <div className="w-16 sm:w-20 h-[1px] bg-[#c59b27]" />
                </div>
              </div>
            </div>

            {/* Front Envelope Flaps Overlay (Side and Bottom) */}
            <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden rounded-b-[24px]">
               {/* Left Flap */}
               <div className="absolute top-1/2 left-0 w-[80%] aspect-square bg-[#fdfbf7] transform -translate-y-1/2 -translate-x-[60%] rotate-45 shadow-[4px_-4px_10px_rgba(0,0,0,0.1)]">
                  {/* Inner Navy Border */}
                  <div className="absolute inset-0 m-3 sm:m-4 border-t-[6px] border-r-[6px] border-[#162a45]" />
               </div>
               
               {/* Right Flap */}
               <div className="absolute top-1/2 right-0 w-[80%] aspect-square bg-[#fdfbf7] transform -translate-y-1/2 translate-x-[60%] -rotate-45 shadow-[-4px_-4px_10px_rgba(0,0,0,0.1)]">
                  {/* Inner Navy Border */}
                  <div className="absolute inset-0 m-3 sm:m-4 border-t-[6px] border-l-[6px] border-[#162a45]" />
               </div>
               
               {/* Bottom Flap */}
               <div className="absolute bottom-0 left-1/2 w-[120%] sm:w-[130%] aspect-square bg-[#f4ebd9] transform -translate-x-1/2 translate-y-[70%] rotate-45 shadow-[0_-8px_20px_rgba(0,0,0,0.15)]">
                  {/* Inner Navy Border */}
                  <div className="absolute inset-0 m-3 sm:m-4 border-t-[6px] border-l-[6px] border-[#162a45]" />
               </div>
            </div>

            {/* Logo and Text on the bottom pocket (Separate overlay to keep text straight) */}
            <div className="absolute bottom-8 left-0 w-full flex flex-col items-center z-40 pointer-events-none">
              <PhenikaaLogo size="small" textColor="#162a45" />
              <p className="font-serif italic text-xs text-amber-800 font-semibold mt-1">
                Graduation Ceremony
              </p>
            </div>

            {/* Button: XEM LỜI MỜI */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-40">
              <button
                onClick={() => setViewState('card-detail')}
                className="flex items-center gap-2 px-8 py-3 rounded-full bg-[#eab308] hover:bg-[#d97706] text-[#162a45] text-xs sm:text-sm font-extrabold tracking-widest uppercase shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer pointer-events-auto"
              >
                <span>XEM LỜI MỜI</span>
                <span>→</span>
              </button>
            </div>

          </div>

        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* SCREEN 3: DETAILED INVITATION & EVENT VIEW (Image 3 layout)   */}
      {/* ------------------------------------------------------------- */}
      {viewState === 'card-detail' && (
        <div className="relative z-30 min-h-screen flex items-center justify-center px-4 py-12 sm:py-16">
          
          {/* Central 2-Column Responsive Layout */}
          <div className="max-w-5xl w-full mx-auto flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-6 sm:gap-8">
            
            {/* Left Side: Student Graduation Portrait Photo Card */}
            <div className="w-full max-w-sm lg:w-80 flex flex-col items-center">
              <div className="relative w-full bg-[#fdfbf7] p-3 rounded-3xl shadow-2xl border-2 border-amber-200/80 overflow-hidden flex flex-col items-center">
                
                {/* Photo container */}
                <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-inner">
                  <img 
                    src="/picperson3.jpg" 
                    alt="Vũ Thị Thu Liên Graduation Photo" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = '/picschool.jpg';
                    }}
                  />
                  {/* Subtle inner photo border */}
                  <div className="absolute inset-0 border border-white/20 rounded-2xl pointer-events-none" />
                </div>

                {/* Bottom Navy Badge: GRADUATION 2026 */}
                <div className="mt-3 py-1.5 px-6 rounded-full bg-[#162a45] border border-amber-400/50 shadow-md">
  <span className="font-serif uppercase text-amber-300 font-bold flex items-end gap-2">
    <span className="text-xs tracking-[0.25em]">GRADUATION</span>
    <span className="text-2xl leading-none tracking-normal text-amber-200">
      2026
    </span>
  </span>
</div>

              </div>
            </div>

            {/* Right Side: Detailed Event Information White Card */}
            <div className="w-full max-w-xl bg-[#fdfbf7] rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-200/90 text-center flex flex-col justify-between">
              
              {/* Header */}
              <div>
                <span className="block font-serif uppercase font-semibold text-slate-500 mb-1">
  <span className="text-xs sm:text-sm tracking-[0.3em]">
    GRADUATION CEREMONY
  </span>{" "}
  <span className="text-lg sm:text-xl text-[#C8A15A] tracking-normal font-bold">
    2026
  </span>
</span>
                
                <h1 className="font-script text-4xl sm:text-5xl text-[#c59b27] my-2 font-normal">
                  Vũ Thị Thu Liên
                </h1>

                <p className="font-serif italic text-sm sm:text-base text-slate-600 max-w-lg mx-auto my-3 leading-relaxed">
                  "Trân trọng kính mời các bạn tới tham dự buổi lễ Tốt nghiệp và chia vui cùng Thu Liên trong cột mốc đặc biệt này!"
                </p>
              </div>

              {/* 4 Grid Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
                
                {/* Time */}
                <div className="bg-[#f7f3eb] rounded-2xl p-4 border border-amber-200/50 flex items-start gap-4 text-left">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800 text-lg flex-shrink-0 mt-1">
                    <FaBuildingColumns />
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm uppercase font-bold text-slate-400 tracking-wider mb-0.5">THỜI GIAN</span>
                    <span className="font-serif font-bold text-base sm:text-lg text-[#162a45] block">11:00 AM – 12:00 PM</span>
                    <span className="text-xs sm:text-sm text-slate-600 block mt-0.5">Chủ nhật, 26/07/2026</span>
                  </div>
                </div>

                {/* Location */}
                <div className="bg-[#f7f3eb] rounded-2xl p-4 border border-amber-200/50 flex items-start gap-4 text-left">
                  <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-rose-700 text-lg flex-shrink-0 mt-1">
                    <FaLocationDot />
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm uppercase font-bold text-slate-400 tracking-wider mb-0.5">ĐỊA ĐIỂM</span>
                    <span className="font-serif font-bold text-base sm:text-lg text-[#162a45] block">Trường Kinh Tế</span>
                    <span className="text-xs sm:text-sm text-slate-600 block mt-0.5">Đại học Phenikaa</span>
                  </div>
                </div>

                {/* Address */}
                <div className="bg-[#f7f3eb] rounded-2xl p-4 border border-amber-200/50 flex items-start gap-4 text-left">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800 text-lg flex-shrink-0 mt-1">
                    <FaThumbtack />
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm uppercase font-bold text-slate-400 tracking-wider mb-0.5">ĐỊA CHỈ</span>
                    <span className="font-serif font-bold text-base sm:text-lg text-[#162a45] block leading-tight">
                      Đường Nguyễn Văn Trác, Yên Nghĩa, Hà Đông
                    </span>
                  </div>
                </div>

                {/* Faculty */}
                <div className="bg-[#f7f3eb] rounded-2xl p-4 border border-amber-200/50 flex items-start gap-4 text-left">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-800 text-lg flex-shrink-0 mt-1">
                    <FaGraduationCap />
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm uppercase font-bold text-slate-400 tracking-wider mb-0.5">KHOA</span>
                    <span className="font-serif font-bold text-base sm:text-lg text-[#162a45] block leading-tight">
                      Quản trị kinh doanh
                    </span>
                  </div>
                </div>

              </div>

              {/* Countdown Section */}
              <div className="bg-[#f7f3eb]/80 rounded-2xl p-4 border border-amber-300/40 my-2">
                <span className="block text-[12px] uppercase font-bold text-slate-500 tracking-[0.2em] mb-2">
                  ĐẾM NGƯỢC BUỔI LỄ TỐT NGHIỆP
                </span>

                <div className="grid grid-cols-4 gap-2 max-w-sm mx-auto">
                  <div className="bg-white rounded-xl py-2 px-1 border border-amber-200 shadow-xs">
                    <span className="font-serif font-bold text-base sm:text-xl text-[#162a45] block">
                      {String(timeLeft.days).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider block">NGÀY</span>
                  </div>
                  <div className="bg-white rounded-xl py-2 px-1 border border-amber-200 shadow-xs">
                    <span className="font-serif font-bold text-base sm:text-xl text-[#162a45] block">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider block">GIỜ</span>
                  </div>
                  <div className="bg-white rounded-xl py-2 px-1 border border-amber-200 shadow-xs">
                    <span className="font-serif font-bold text-base sm:text-xl text-[#162a45] block">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider block">PHÚT</span>
                  </div>
                  <div className="bg-white rounded-xl py-2 px-1 border border-amber-200 shadow-xs">
                    <span className="font-serif font-bold text-base sm:text-xl text-[#162a45] block">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider block">GIÂY</span>
                  </div>
                </div>
              </div>

              {/* Location Map Embedded Google Map */}
              <div className="mt-3 text-left">
                <span className="block text-[12px] uppercase font-bold text-slate-500 tracking-[0.2em] mb-1.5 text-center">
                  BẢN ĐỒ ĐẾN ĐỊA ĐIỂM
                </span>
                
                <div className="w-full h-36 rounded-2xl overflow-hidden border border-amber-300/50 shadow-sm relative bg-slate-100">
                  <iframe 
                    title="Phenikaa University Map"
                    src="https://maps.google.com/maps?q=Tr%C6%B0%E1%BB%9Dng%20%C4%90%E1%BA%A1i%20h%E1%BB%8Dc%20Phenikaa&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy"
                  />
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
