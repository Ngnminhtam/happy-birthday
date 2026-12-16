import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Heart, Cake } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';

export default function MemoryScreen({ onNext }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [likeCount, setLikeCount] = useState(0);
  const touchStartX = useRef(null);

  const photos = birthdayConfig.photos;
  const currentCard = photos[activeIndex];

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) goNext();
    else if (diff < -40) goPrev();
    touchStartX.current = null;
  };

  const spawnHeart = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    const x = (e.clientX ? e.clientX - rect.left : rect.width / 2) + (Math.random() * 24 - 12);
    const y = e.clientY ? e.clientY - rect.top : 20;

    setLikeCount((c) => c + 1);
    setHearts((prev) => [...prev.slice(-8), { id, x, y }]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 900);
  };

  return (
    <div className="screen-enter flex-1 flex flex-col overflow-y-auto px-5 pb-6 pt-3 relative z-10">
      {/* Simple Photo / Note Card */}
      <div
        className="relative mx-auto w-full max-w-[330px] select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="bg-white rounded-3xl p-3.5 shadow-lg shadow-pink-100/70 border border-pink-100">
          <div className="relative w-full aspect-[4/4.2] rounded-2xl overflow-hidden bg-pink-50">
            {currentCard.type === 'image' ? (
              <img
                src={currentCard.src}
                alt={currentCard.caption}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div
                className="w-full h-full flex flex-col items-center justify-center px-7 py-6 text-center"
                style={{ background: currentCard.bg }}
              >
                <span className="text-5xl mb-3">{currentCard.emoji}</span>
                <h3 className="text-xl font-bold text-[#d63b68] mb-2">
                  {currentCard.title}
                </h3>
                <p className="text-[15px] text-[#3d262c] leading-relaxed font-semibold">
                  {currentCard.caption}
                </p>
              </div>
            )}

            {/* Floating hearts overlay */}
            {hearts.map((h) => (
              <span
                key={h.id}
                className="floating-heart text-[#ff4d79]"
                style={{ left: h.x, top: h.y }}
              >
                <Heart size={22} fill="currentColor" />
              </span>
            ))}
          </div>

          {/* Clean Caption & Like */}
          <div className="mt-3 flex items-center justify-between gap-2 px-1">
            <p className="text-sm font-bold text-[#3d262c] truncate m-0">
              {currentCard.type === 'image' ? currentCard.caption : currentCard.date}
            </p>
            <button
              onClick={spawnHeart}
              className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-pink-50 text-[#e84a77] text-xs font-bold border border-pink-100 active:scale-90 transition-transform cursor-pointer"
            >
              <Heart size={14} fill="currentColor" />
              {likeCount > 0 ? likeCount : 'Thích'}
            </button>
          </div>
        </div>

        {/* Clean Navigation below card */}
        {photos.length > 1 && (
          <div className="flex items-center justify-center gap-4 mt-3">
            <button
              onClick={goPrev}
              aria-label="Thẻ trước"
              className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-[#5b3a42] shadow-sm border border-pink-100 cursor-pointer active:scale-90"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex items-center gap-1.5">
              {photos.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Xem thẻ ${idx + 1}`}
                  className={`h-2 rounded-full transition-all border-0 cursor-pointer ${
                    idx === activeIndex ? 'w-5 bg-[#ff6b93]' : 'w-2 bg-pink-200'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              aria-label="Thẻ tiếp theo"
              className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-[#5b3a42] shadow-sm border border-pink-100 cursor-pointer active:scale-90"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Simple, High-Readability Letter Card */}
      <div className="mt-4 bg-white rounded-3xl p-5 shadow-md shadow-pink-100/60 border border-pink-100">
        <h2 className="text-lg font-bold text-[#d63b68] m-0 mb-2.5">
          {birthdayConfig.letterTitle}
        </h2>
        <div className="space-y-2.5 text-[14.5px] leading-relaxed text-[#3d262c] font-medium">
          {birthdayConfig.letterParagraphs.map((para, i) => (
            <p key={i} className="m-0">
              {para}
            </p>
          ))}
        </div>
        <p className="text-sm font-bold text-[#d63b68] text-right mt-3 mb-0">
          {birthdayConfig.signature}
        </p>
      </div>

      {/* Next Step CTA */}
      <div className="mt-4 pt-1 flex justify-center">
        <button
          onClick={onNext}
          className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#ff6b93] to-[#ff8fab] text-white font-bold text-sm shadow-lg shadow-pink-200 flex items-center justify-center gap-2 active:scale-95 transition-transform border-0 cursor-pointer"
        >
          <Cake size={18} />
          Đi thổi nến thôi! 🎂
        </button>
      </div>
    </div>
  );
}
