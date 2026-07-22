import React, { useState } from 'react';
import { FaCopy, FaCheck, FaDownload, FaShareNodes, FaXmark } from 'react-icons/fa6';
import { HiSparkles } from 'react-icons/hi2';

export default function ExportCardModal({ isOpen, onClose, cardData }) {
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  if (!isOpen) return null;

  const invitationMessage = `🎓 TRÂN TRỌNG KÍNH MỜI DỰ LỄ TỐT NGHIỆP

Đại học Phenikaa trân trọng kính mời quý khách đến tham dự buổi lễ tốt nghiệp của:
🎓 Tân Cử Nhân: ${cardData.studentName || 'Nguyễn Thị Phương Anh'}
${cardData.degreeMajor ? `📜 ${cardData.degreeMajor}\n` : ''}🏛️ ${cardData.universityName || 'ĐẠI HỌC PHENIKAA'}

⏰ Thời gian: ${cardData.eventTime || '08:00 - 27/08/2026'}
📍 Địa điểm: ${cardData.venueName || 'Đại học Phenikaa'} - ${cardData.venueAddress || 'Yên Nghĩa, Hà Đông, Hà Nội'}

✨ ${cardData.closingText || 'Rất hân hạnh được đón tiếp!'}`;

  const handleCopyText = () => {
    navigator.clipboard.writeText(invitationMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadSnapshot = () => {
    setIsExporting(true);
    const cardElem = document.getElementById('graduation-card-capture');
    
    if (!cardElem) {
      setIsExporting(false);
      return;
    }

    // High Quality SVG Canvas Snapshot
    const svgHeader = `<svg xmlns="http://www.w3.org/2000/svg" width="${cardElem.offsetWidth}" height="${cardElem.offsetHeight}">
      <foreignObject width="100%" height="100%">
        <div xmlns="http://www.w3.org/1999/xhtml">
          ${cardElem.outerHTML}
        </div>
      </foreignObject>
    </svg>`;

    const blob = new Blob([svgHeader], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = 2; // 2x for high clarity resolution
      canvas.width = cardElem.offsetWidth * scale;
      canvas.height = cardElem.offsetHeight * scale;
      const ctx = canvas.getContext('2d');
      ctx.scale(scale, scale);
      ctx.drawImage(img, 0, 0);

      const pngUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = pngUrl;
      a.download = `Thiep_Tot_Nghiep_${cardData.studentName?.replace(/\s+/g, '_') || 'Phenikaa'}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setIsExporting(false);
    };

    img.src = url;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 transition-all">
      <div className="relative w-full max-w-lg bg-[#fdfbf7] rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-200/80 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-amber-100/60 flex items-center justify-center text-amber-900 hover:bg-amber-200 transition-colors"
        >
          <FaXmark />
        </button>

        <div className="text-center mb-6">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#aa7a22] font-semibold flex items-center justify-center gap-1">
            <HiSparkles /> LƯU & CHIA SẺ THIỆP <HiSparkles />
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#2b2322] mt-1">
            Tải Thiệp Hoặc Gửi Lời Mời
          </h3>
          <p className="text-xs text-[#6b5c5a] mt-1">
            Dễ dàng chia sẻ thiệp 4K cao cấp cho người thân và bạn bè
          </p>
        </div>

        {/* Download Image CTA */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-[#fdf6f8] to-[#f4dede] border border-rose-200 mb-5 flex items-center justify-between">
          <div>
            <h4 className="font-serif font-bold text-sm text-[#2b2322]">
              🖼️ Ảnh Thiệp Tốt Nghiệp 4K
            </h4>
            <p className="text-xs text-[#6b5c5a] mt-0.5">
              Định dạng PNG chất lượng cao thích hợp in ấn & lưu niệm
            </p>
          </div>

          <button
            onClick={handleDownloadSnapshot}
            disabled={isExporting}
            className="btn-gold text-xs py-2.5 px-4 flex-shrink-0"
          >
            {isExporting ? 'Đang xuất...' : <><FaDownload className="text-xs" /> Tải Ảnh</>}
          </button>
        </div>

        {/* Copy Formatted Text */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-2 flex items-center gap-1.5">
            <FaShareNodes className="text-amber-700 text-xs" /> Nội dung lời mời sẵn sàng gửi qua Zalo / Facebook:
          </label>
          <div className="relative">
            <textarea
              rows="6"
              readOnly
              value={invitationMessage}
              className="w-full p-3.5 rounded-xl bg-white border border-amber-200 text-xs font-serif text-[#2b2322] leading-relaxed select-all outline-none"
            />
            <button
              onClick={handleCopyText}
              className="absolute bottom-3 right-3 btn-gold py-1.5 px-3 text-[11px] rounded-lg"
            >
              {copied ? <><FaCheck className="text-xs text-emerald-800" /> Đã chép!</> : <><FaCopy className="text-xs" /> Sao chép</>}
            </button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button onClick={onClose} className="btn-outline text-xs px-6">
            Đóng
          </button>
        </div>

      </div>
    </div>
  );
}
