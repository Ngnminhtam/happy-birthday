import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';

export default function EnvelopeScreen({ onOpen }) {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenEnvelope = () => {
    if (isOpened) return;
    setIsOpened(true);

    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff6b93', '#ffb3c6', '#ffd6ba', '#ffe066', '#c8b6ff'],
    });

    setTimeout(() => {
      onOpen();
    }, 1150);
  };

  return (
    <div className="screen-enter flex-1 flex flex-col items-center justify-between px-6 py-8 text-center relative z-10">
      {/* Top greeting */}
      <div className="mt-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 text-[#e84a77] text-xs font-bold shadow-sm border border-pink-100">
          <Sparkles size={14} />
          {birthdayConfig.birthdayBadge}
        </span>
        <h1 className="text-3xl font-bold text-[#d63b68] mt-4 mb-1.5">
          {birthdayConfig.shortTitle}
        </h1>
        <p className="text-sm text-[#5b3a42] font-semibold">
          Có một chiếc thiệp nhỏ gửi riêng cho{' '}
          <span className="text-[#d63b68] font-bold">{birthdayConfig.recipientName}</span>
        </p>
      </div>

      {/* Interactive Envelope */}
      <div className="my-auto flex flex-col items-center">
        <div
          onClick={handleOpenEnvelope}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleOpenEnvelope();
          }}
          aria-label="Chạm để mở phong bì"
          className={`envelope-wrapper ${isOpened ? 'opened' : 'animate-bob'}`}
        >
          <div className="envelope-back" />

          <div className="envelope-letter-preview">
            <span className="text-2xl mb-1">🎂</span>
            <p className="font-hand text-xl text-[#e84a77] m-0">
              Chúc mừng sinh nhật!
            </p>
            <p className="text-xs text-[#8f6b74] mt-1 m-0">
              Mở ra xem điều bất ngờ nhé ✨
            </p>
          </div>

          <div className="envelope-front-left" />
          <div className="envelope-front-right" />
          <div className="envelope-front-bottom" />
          <div className="envelope-flap" />

          <div className="wax-seal">
            <Heart size={24} fill="currentColor" />
          </div>
        </div>
      </div>

      {/* Bottom hint */}
      <div className="mb-4">
        <button
          onClick={handleOpenEnvelope}
          disabled={isOpened}
          className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#ff6b93] to-[#ff8fab] text-white font-bold text-sm shadow-lg shadow-pink-200 active:scale-95 transition-transform cursor-pointer border-0"
        >
          {isOpened ? 'Đang mở thiệp... ✨' : 'Chạm để mở phong bì 💌'}
        </button>
        <p className="text-[11px] text-[#a5838b] mt-2.5">
          Bật âm lượng lên một chút để nghe nhạc nhé 🎵
        </p>
      </div>
    </div>
  );
}
