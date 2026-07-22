import React from 'react';
import { FaLocationDot, FaMapLocationDot, FaRoute, FaShirt, FaGraduationCap, FaPhone, FaXmark, FaBuildingColumns } from 'react-icons/fa6';

export default function VenueModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=Đại+học+Phenikaa,+Yên+Nghĩa,+Hà+Đông,+Hà+Nội";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 transition-all">
      <div className="relative w-full max-w-xl bg-[#fdfbf7] rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-200/80 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-amber-100/60 flex items-center justify-center text-amber-900 hover:bg-amber-200 transition-colors"
        >
          <FaXmark />
        </button>

        <div className="text-center mb-6">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#aa7a22] font-semibold">
            ĐỊA ĐIỂM TỔ CHỨC
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#2b2322] mt-1">
            Trường Kinh tế - Đại Học Phenikaa
          </h3>
          <p className="text-xs text-[#6b5c5a] mt-1">
            Phường Yên Nghĩa, Quận Hà Đông, Thành phố Hà Nội
          </p>
        </div>

        {/* Venue Information Grid */}
        <div className="space-y-4">
          
          {/* Hall & Parking Info */}
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-200/60 flex items-center justify-center text-amber-900 flex-shrink-0 text-lg">
              <FaBuildingColumns />
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm text-[#2b2322]">
                Địa điểm chính: Hội Trường A2 / Nhà Thi Đấu Phenikaa
              </h4>
              <p className="text-xs text-[#6b5c5a] mt-1 leading-relaxed">
                Buổi lễ chính thức diễn ra tại Hội trường A2. Khách mời có thể gửi xe tại bãi gửi xe ô tô / xe máy Cổng số 1 hoặc Cổng số 2 của nhà trường.
              </p>
            </div>
          </div>

          {/* Dress Code & Timing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-[#f8e5eb]/60 border border-rose-200/80 flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-rose-200/60 flex items-center justify-center text-rose-900 flex-shrink-0 text-base">
                <FaShirt />
              </div>
              <div>
                <h5 className="font-semibold text-xs text-[#2b2322]">Trang Phục Gợi Ý</h5>
                <p className="text-[11px] text-[#6b5c5a] mt-0.5">Lịch sự, trang nhã (Áo sơ mi, Vest, Váy dạ hội nhẹ nhàng, Áo dài truyền thống).</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#edf2ec]/60 border border-emerald-200/80 flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-200/60 flex items-center justify-center text-emerald-900 flex-shrink-0 text-base">
                <FaGraduationCap />
              </div>
              <div>
                <h5 className="font-semibold text-xs text-[#2b2322]">Đón Tiếp & Chụp Ảnh</h5>
                <p className="text-[11px] text-[#6b5c5a] mt-0.5">Khuyên dùng có mặt trước 30 phút (07:30) để chụp hình lưu niệm cùng tân cử nhân.</p>
              </div>
            </div>
          </div>

          {/* Embedded Visual Map Card */}
          <div className="relative rounded-2xl overflow-hidden border border-amber-200 shadow-sm h-44 bg-[#e5e3df] flex flex-col justify-end p-4">
            <div 
              className="absolute inset-0 bg-cover bg-center filter opacity-80"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80')`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            
            <div className="relative z-10 text-white">
              <div className="flex items-center gap-2">
                <FaLocationDot className="text-amber-400 text-lg animate-bounce" />
                <span className="font-serif font-bold text-base">Phenikaa University Campus</span>
              </div>
              <p className="text-xs text-white/80 mt-0.5">Tố Hữu kéo dài, Yên Nghĩa, Hà Đông, Hà Nội</p>
            </div>
          </div>

          {/* Action Links */}
          <div className="flex gap-3 pt-2">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 btn-gold justify-center py-3 text-xs"
            >
              <FaRoute className="text-sm" /> MỞ GOOGLE MAPS CHỈ ĐƯỜNG
            </a>
            <button
              onClick={onClose}
              className="btn-outline py-3 text-xs"
            >
              Đóng
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
