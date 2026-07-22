import React from 'react';
import { FaUser, FaBuildingColumns, FaClock, FaLocationDot, FaFont, FaPalette, FaRotateLeft } from 'react-icons/fa6';
import { HiSparkles } from 'react-icons/hi2';

export default function CustomizerPanel({
  cardData,
  setCardData,
  theme,
  setTheme,
  fontStyle,
  setFontStyle,
  onReset
}) {
  const handleChange = (field, value) => {
    setCardData(prev => ({ ...prev, [field]: value }));
  };

  const namePresets = [
    { label: "Nguyễn Thị Phương Anh", major: "Cử nhân Dược học - Khoa Dược" },
    { label: "Nguyễn Thị Thu Hà", major: "Cử nhân Khoa học Máy tính - Khoa CNTT" },
    { label: "Nguyễn Thị Minh Trang", major: "Cử nhân Quản trị Kinh doanh - Khoa Kinh tế" },
    { label: "Nguyễn Thị Ánh Dương", major: "Cử nhân Ngôn ngữ Anh - Khoa NN" },
  ];

  return (
    <div className="glass-panel-gold rounded-3xl p-6 sm:p-8 border border-amber-200/80 shadow-xl max-w-xl mx-auto">
      
      <div className="flex items-center justify-between pb-4 border-b border-amber-200/60 mb-6">
        <div>
          <h2 className="font-serif text-xl font-bold text-[#2b2322] flex items-center gap-2">
            <HiSparkles className="text-amber-600 text-sm" /> Tùy Chỉnh Thông Tin Thiệp
          </h2>
          <p className="text-xs text-[#6b5c5a] mt-0.5">
            Thay đổi nội dung, màu sắc và kiểu chữ theo mong muốn của bạn
          </p>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-amber-800 hover:text-amber-950 flex items-center gap-1 font-medium underline"
        >
          <FaRotateLeft className="text-[10px]" /> Mặc định
        </button>
      </div>

      <div className="space-y-6">

        {/* Quick Female Student Presets */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-2">
            Mẫu tên nhanh (Nữ sinh tốt nghiệp Phenikaa):
          </label>
          <div className="grid grid-cols-2 gap-2">
            {namePresets.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  handleChange('studentName', item.label);
                  handleChange('degreeMajor', item.major);
                }}
                className={`text-left p-2.5 rounded-xl border text-xs transition-all ${
                  cardData.studentName === item.label
                    ? 'bg-amber-100/90 border-amber-400 text-amber-950 font-semibold'
                    : 'bg-white/80 border-amber-200/60 text-[#4a3e3d] hover:bg-amber-50'
                }`}
              >
                <div className="font-medium">{item.label}</div>
                <div className="text-[10px] text-[#7c6967] truncate">{item.major}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Student Name */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-1 flex items-center gap-1.5">
            <FaUser className="text-amber-700 text-xs" /> Họ và Tên sinh viên:
          </label>
          <input
            type="text"
            value={cardData.studentName}
            onChange={(e) => handleChange('studentName', e.target.value)}
            placeholder="Ví dụ: Nguyễn Thị Phương Anh"
            className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-200 text-[#2b2322] font-serif text-base focus:outline-none focus:ring-2 focus:ring-amber-400/50"
          />
        </div>

        {/* Major / Degree */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-1">
            Chuyên ngành / Bằng cấp:
          </label>
          <input
            type="text"
            value={cardData.degreeMajor}
            onChange={(e) => handleChange('degreeMajor', e.target.value)}
            placeholder="Ví dụ: Cử nhân Xuất sắc - Khoa Dược"
            className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-200 text-[#2b2322] text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50"
          />
        </div>

        {/* University Name */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-1 flex items-center gap-1.5">
            <FaBuildingColumns className="text-amber-700 text-xs" /> Tên Trường Đại Học:
          </label>
          <input
            type="text"
            value={cardData.universityName}
            onChange={(e) => handleChange('universityName', e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-200 text-[#2b2322] text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50 font-bold"
          />
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-1 flex items-center gap-1.5">
              <FaClock className="text-amber-700 text-xs" /> Thời gian:
            </label>
            <input
              type="text"
              value={cardData.eventTime}
              onChange={(e) => handleChange('eventTime', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-200 text-[#2b2322] text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-1 flex items-center gap-1.5">
              <FaLocationDot className="text-amber-700 text-xs" /> Địa điểm:
            </label>
            <input
              type="text"
              value={cardData.venueName}
              onChange={(e) => handleChange('venueName', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-200 text-[#2b2322] text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50"
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-1">
            Chi tiết địa chỉ:
          </label>
          <input
            type="text"
            value={cardData.venueAddress}
            onChange={(e) => handleChange('venueAddress', e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-200 text-[#2b2322] text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50"
          />
        </div>

        {/* Theme Palette & Typography Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-amber-200/60">
          
          {/* Theme Palette */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-2 flex items-center gap-1.5">
              <FaPalette className="text-amber-700 text-xs" /> Tông Màu Thiệp:
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setTheme('blush')}
                className={`flex-1 py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 ${
                  theme === 'blush' ? 'bg-[#f8e5eb] border-rose-300 text-rose-950 font-semibold shadow-sm' : 'bg-white border-gray-200'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-[#f3d5df] inline-block border border-rose-300" />
                Hồng Thơm
              </button>

              <button
                onClick={() => setTheme('ivory')}
                className={`flex-1 py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 ${
                  theme === 'ivory' ? 'bg-[#faf6f0] border-amber-300 text-amber-950 font-semibold shadow-sm' : 'bg-white border-gray-200'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-[#fdfbf7] inline-block border border-amber-300" />
                Ngọc Trai
              </button>

              <button
                onClick={() => setTheme('eucalyptus')}
                className={`flex-1 py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 ${
                  theme === 'eucalyptus' ? 'bg-[#edf2ec] border-emerald-300 text-emerald-950 font-semibold shadow-sm' : 'bg-white border-gray-200'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-[#8a9a86] inline-block" />
                Bạch Đàn
              </button>
            </div>
          </div>

          {/* Typography Style */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-2 flex items-center gap-1.5">
              <FaFont className="text-amber-700 text-xs" /> Kiểu Phông Chữ Tên:
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setFontStyle('script')}
                className={`flex-1 py-2 px-3 rounded-xl border text-xs font-medium font-script text-base ${
                  fontStyle === 'script' ? 'bg-amber-100 border-amber-400 text-amber-950 font-bold' : 'bg-white border-gray-200'
                }`}
              >
                Calligraphy
              </button>

              <button
                onClick={() => setFontStyle('editorial')}
                className={`flex-1 py-2 px-3 rounded-xl border text-xs font-medium font-serif italic ${
                  fontStyle === 'editorial' ? 'bg-amber-100 border-amber-400 text-amber-950 font-bold' : 'bg-white border-gray-200'
                }`}
              >
                Editorial
              </button>

              <button
                onClick={() => setFontStyle('modern')}
                className={`flex-1 py-2 px-3 rounded-xl border text-xs font-medium uppercase tracking-wider ${
                  fontStyle === 'modern' ? 'bg-amber-100 border-amber-400 text-amber-950 font-bold' : 'bg-white border-gray-200'
                }`}
              >
                Modern
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
