import React, { useState } from 'react';
import { FaGraduationCap, FaRegEnvelope } from 'react-icons/fa6';
import { HiSparkles } from 'react-icons/hi2';

export default function EnvelopeModal({ isOpen, onClose, studentName, onOpenComplete }) {
  const [isOpening, setIsOpening] = useState(false);

  if (!isOpen) return null;

  const handleOpenCard = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onClose();
      if (onOpenComplete) onOpenComplete();
      setIsOpening(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md transition-all duration-700">
      <div className={`relative max-w-lg w-full mx-4 transition-all duration-1000 transform ${isOpening ? 'scale-110 opacity-0 translate-y-12' : 'scale-100 opacity-100'}`}>
        
        {/* Helper Hint */}
        <div className="text-center mb-6 animate-pulse">
          <p className="font-serif italic text-white/90 text-lg tracking-wider">
            Trân trọng kính mời quý khách mở thư
          </p>
          <div className="flex justify-center items-center gap-2 text-amber-200/80 text-xs tracking-widest uppercase mt-1">
            <HiSparkles /> Chạm vào con dấu sáp mạ vàng để mở <HiSparkles />
          </div>
        </div>

        {/* Outer 3D Envelope Container */}
        <div 
          onClick={handleOpenCard}
          className="group relative cursor-pointer select-none rounded-2xl bg-gradient-to-b from-[#f9ebeb] via-[#fdf6f8] to-[#f4dede] p-8 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] border border-[#ebd4d4] overflow-hidden transition-transform duration-500 hover:scale-[1.02]"
        >
          {/* Top Flap Overlay */}
          <div 
            className={`absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#f4dede] to-[#f9ebeb] border-b border-[#e5c9c9] origin-top transition-transform duration-700 shadow-md ${
              isOpening ? '[transform:rotateX(180deg)]' : ''
            }`}
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          />

          {/* Internal Card Teaser Peek */}
          <div className="relative z-10 my-10 mx-auto max-w-sm rounded-lg bg-[#fdfbf7] p-6 text-center shadow-inner border border-amber-200/60 transition-transform duration-700">
            <div className="text-xs uppercase tracking-[0.25em] text-amber-700 font-semibold mb-2">
              🎓 ĐẠI HỌC PHENIKAA
            </div>
            <h3 className="font-serif text-2xl text-[#2b2322] font-normal tracking-wide">
              LỄ TỐT NGHIỆP 2026
            </h3>
            <p className="font-script text-3xl text-[#aa7a22] mt-3">
              {studentName || 'Nguyễn Thị Phương Anh'}
            </p>
          </div>

          {/* Wax Seal Button centered */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 transition-transform duration-300 group-hover:scale-110">
            <div className="relative flex items-center justify-center">
              <img 
                src="/wax-seal.png" 
                alt="Gold Wax Seal" 
                className="w-24 h-24 object-contain drop-shadow-[0_10px_15px_rgba(181,141,36,0.4)]"
                onError={(e) => {
                  // Fallback styled seal if image fails
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div 
                className="hidden w-20 h-20 rounded-full bg-gradient-to-tr from-[#aa771c] via-[#fcf6ba] to-[#b38728] items-center justify-center text-amber-950 font-serif font-bold text-xs shadow-xl border-2 border-amber-100 cursor-pointer"
              >
                PHENIKAA
              </div>
            </div>
          </div>

          {/* Bottom Envelope Fold lines styling */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-[#eaced4]/30 to-transparent" />
          </div>

          {/* Action CTA */}
          <div className="relative z-20 mt-4 text-center">
            <button className="btn-gold shadow-lg group-hover:brightness-110">
              <FaRegEnvelope className="text-sm" /> MỞ THƯ MỜI SANG TRỌNG
            </button>
          </div>

        </div>

        {/* Skip button */}
        <div className="text-center mt-4">
          <button 
            onClick={onClose} 
            className="text-xs text-white/70 hover:text-white underline tracking-wider uppercase"
          >
            Bỏ qua & Xem thiệp ngay
          </button>
        </div>

      </div>
    </div>
  );
}
