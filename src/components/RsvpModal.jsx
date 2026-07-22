import React, { useState, useEffect } from 'react';
import { FaPaperPlane, FaUser, FaPhone, FaHeart, FaCircleCheck, FaXmark } from 'react-icons/fa6';

export default function RsvpModal({ isOpen, onClose, studentName }) {
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [attendance, setAttendance] = useState('yes');
  const [guestCount, setGuestCount] = useState(1);
  const [wishes, setWishes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [rsvpList, setRsvpList] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('phenikaa_rsvp_responses');
    if (saved) {
      try { setRsvpList(JSON.parse(saved)); } catch (e) {}
    }
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName) return;

    const newEntry = {
      id: Date.now(),
      guestName,
      phone,
      attendance,
      guestCount,
      wishes,
      time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [newEntry, ...rsvpList];
    setRsvpList(updated);
    localStorage.setItem('phenikaa_rsvp_responses', JSON.stringify(updated));
    setSubmitted(true);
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

        {!submitted ? (
          <div>
            <div className="text-center mb-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#aa7a22] font-semibold">
                XÁC NHẬN THAM DỰ
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#2b2322] mt-1">
                Gửi Lời Chúc & Xác Nhận RSVP
              </h3>
              <p className="text-xs text-[#6b5c5a] mt-1 font-serif italic">
                Lễ Tốt Nghiệp của {studentName || 'Nguyễn Thị Phương Anh'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-1 flex items-center gap-1.5">
                  <FaUser className="text-amber-700 text-xs" /> Họ và Tên khách mời *
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Ví dụ: Anh / Chị / Bạn..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-200 text-sm focus:ring-2 focus:ring-amber-400/50 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-1 flex items-center gap-1.5">
                  <FaPhone className="text-amber-700 text-xs" /> Số điện thoại / Zalo (tùy chọn)
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="098x xxx xxx"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-200 text-sm focus:ring-2 focus:ring-amber-400/50 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-1">
                    Trạng thái tham dự
                  </label>
                  <select
                    value={attendance}
                    onChange={(e) => setAttendance(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-amber-200 text-sm focus:ring-2 focus:ring-amber-400/50 outline-none"
                  >
                    <option value="yes">🌸 Sẽ tham dự</option>
                    <option value="maybe">💫 Chưa chắc chắn</option>
                    <option value="no">💌 Rất tiếc không thể đến</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-1">
                    Số người đi cùng
                  </label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-amber-200 text-sm focus:ring-2 focus:ring-amber-400/50 outline-none"
                  >
                    <option value={1}>1 người</option>
                    <option value={2}>2 người</option>
                    <option value={3}>3 người</option>
                    <option value={4}>4+ người</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#8e7c7a] font-semibold mb-1 flex items-center gap-1.5">
                  <FaHeart className="text-rose-500 text-xs" /> Lời chúc dành cho Tân Cử Nhân:
                </label>
                <textarea
                  rows="3"
                  value={wishes}
                  onChange={(e) => setWishes(e.target.value)}
                  placeholder="Chúc mừng em / bạn đã hoàn thành xuất sắc chặng đường rực rỡ tại Phenikaa..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-200 text-sm focus:ring-2 focus:ring-amber-400/50 outline-none"
                />
              </div>

              <div className="pt-2">
                <button type="submit" className="w-full btn-gold justify-center py-3 text-xs">
                  <FaPaperPlane className="text-xs" /> GỬI XÁC NHẬN RSVP
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 text-3xl">
              <FaCircleCheck />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#2b2322]">
              Cảm Ơn Lời Chúc Của Bạn!
            </h3>
            <p className="text-sm text-[#6b5c5a] mt-2 font-serif italic max-w-sm mx-auto">
              Thông tin xác nhận của bạn đã được ghi nhận. {studentName} rất hân hạnh được đón tiếp bạn tại Phenikaa!
            </p>

            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={() => setSubmitted(false)}
                className="btn-outline text-xs"
              >
                Gửi phản hồi khác
              </button>
              <button
                onClick={onClose}
                className="btn-gold text-xs"
              >
                Hoàn tất
              </button>
            </div>
          </div>
        )}

        {/* Existing Guest List Accordion */}
        {rsvpList.length > 0 && (
          <div className="mt-6 pt-4 border-t border-amber-200/60 max-h-36 overflow-y-auto">
            <div className="text-[11px] uppercase tracking-wider text-[#aa7a22] font-semibold mb-2">
              Danh sách khách đã xác nhận ({rsvpList.length})
            </div>
            <div className="space-y-1.5 text-xs text-[#4a3e3d]">
              {rsvpList.map(item => (
                <div key={item.id} className="p-2 rounded-lg bg-amber-50/60 flex items-center justify-between">
                  <div>
                    <span className="font-semibold">{item.guestName}</span>
                    {item.wishes && <p className="text-[11px] text-[#7c6967] italic truncate max-w-xs">"{item.wishes}"</p>}
                  </div>
                  <span className="text-[10px] bg-amber-200/60 text-amber-900 px-2 py-0.5 rounded-full font-medium">
                    {item.attendance === 'yes' ? 'Sẽ đến' : item.attendance === 'maybe' ? 'Có thể' : 'Không đến'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
