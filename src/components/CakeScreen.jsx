import { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Mic, RotateCcw, Sparkles, Wind } from 'lucide-react';

export default function CakeScreen({ onReplay }) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [blowProgress, setBlowProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState('');

  const holdIntervalRef = useRef(null);
  const micStreamRef = useRef(null);
  const micRafRef = useRef(null);

  const extinguishCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setIsHolding(false);
    setBlowProgress(100);
    stopMic();

    // Big birthday confetti burst
    confetti({
      particleCount: 90,
      spread: 85,
      origin: { y: 0.55 },
      colors: ['#ff6b93', '#ffd166', '#06d6a0', '#a0c4ff', '#bdb2ff'],
    });
    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.65 },
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.65 },
      });
    }, 300);
  };

  // Hold-to-blow logic
  useEffect(() => {
    if (isHolding && candlesLit) {
      holdIntervalRef.current = setInterval(() => {
        setBlowProgress((prev) => {
          const next = prev + 4.5;
          if (next >= 100) {
            clearInterval(holdIntervalRef.current);
            extinguishCandles();
            return 100;
          }
          return next;
        });
      }, 45);
    } else {
      clearInterval(holdIntervalRef.current);
      if (candlesLit && !micActive) {
        setBlowProgress(0);
      }
    }
    return () => clearInterval(holdIntervalRef.current);
  }, [isHolding, candlesLit]);

  // Cleanup mic on unmount
  const stopMic = () => {
    if (micRafRef.current) cancelAnimationFrame(micRafRef.current);
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    setMicActive(false);
  };

  useEffect(() => {
    return () => stopMic();
  }, []);

  const startMicBlow = async () => {
    setMicError('');
    if (micActive) {
      stopMic();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      setMicActive(true);

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      let blowFrames = 0;

      const detectBlow = () => {
        if (!micStreamRef.current) return;
        analyser.getByteFrequencyData(dataArray);
        const avg = dataArray.reduce((sum, v) => sum + v, 0) / dataArray.length;

        if (avg > 42) {
          blowFrames += 1;
          setBlowProgress(Math.min(100, blowFrames * 7));
          if (blowFrames >= 15) {
            extinguishCandles();
            audioCtx.close();
            return;
          }
        } else {
          blowFrames = Math.max(0, blowFrames - 1);
          setBlowProgress(Math.min(100, blowFrames * 7));
        }
        micRafRef.current = requestAnimationFrame(detectBlow);
      };

      detectBlow();
    } catch {
      setMicError('Không bật được micro — bạn giữ nút bên dưới để thổi nến nhé!');
      setMicActive(false);
    }
  };

  const relightCandles = () => {
    setCandlesLit(true);
    setBlowProgress(0);
  };

  return (
    <div className="screen-enter flex-1 flex flex-col items-center justify-between px-6 py-5 text-center relative z-10">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-[#d63b68] m-0">
          {candlesLit ? 'Ước một điều thật đẹp nhé ✨' : 'Chúc mừng sinh nhật! 🎉'}
        </h2>
        <p className="text-xs text-[#5b3a42] font-semibold mt-1.5 m-0">
          {candlesLit
            ? 'Chạm giữ nút bên dưới (hoặc thổi vào mic) để tắt nến'
            : 'Mọi điều ước tuổi mới đều sẽ thành hiện thực! 💖'}
        </p>
      </div>

      {/* Cute Birthday Cake */}
      <div className="relative my-auto flex flex-col items-center pt-10">
        {/* Candles */}
        <div className="flex items-end justify-center gap-6 mb-[-4px] relative z-20">
          {[0, 1, 2].map((i) => (
            <div key={i} className="relative flex flex-col items-center">
              {candlesLit ? (
                <div
                  className={`candle-flame ${isHolding || blowProgress > 15 ? 'blowing' : ''}`}
                />
              ) : (
                <div className="candle-smoke" />
              )}
              <div className="w-1 h-2 bg-[#5b3a42] rounded-full" />
              <div
                className="w-3.5 h-11 rounded-t-md shadow-sm"
                style={{
                  background:
                    i === 1
                      ? 'repeating-linear-gradient(45deg, #ffd166, #ffd166 5px, #fff3b0 5px, #fff3b0 10px)'
                      : 'repeating-linear-gradient(45deg, #ff8fab, #ff8fab 5px, #ffe5ec 5px, #ffe5ec 10px)',
                }}
              />
            </div>
          ))}
        </div>

        {/* Top Tier */}
        <div className="relative w-40 h-16 bg-gradient-to-b from-[#fff0f3] to-[#ffd6e0] rounded-t-2xl border-b-4 border-[#ffb3c6] shadow-md z-10 flex items-start justify-around overflow-hidden">
          {/* Frosting drips */}
          <div className="w-full h-5 bg-[#ff8fab] rounded-t-2xl flex justify-around">
            {[0, 1, 2, 3, 4].map((d) => (
              <div
                key={d}
                className="w-5 h-7 bg-[#ff8fab] rounded-b-full -mt-0.5"
              />
            ))}
          </div>
        </div>

        {/* Bottom Tier */}
        <div className="relative w-56 h-24 bg-gradient-to-b from-[#ffe5ec] to-[#ffc2d1] rounded-t-xl rounded-b-2xl shadow-lg flex flex-col items-center overflow-hidden">
          <div className="w-full h-6 bg-[#ff6b93] flex justify-around">
            {[0, 1, 2, 3, 4, 5, 6].map((d) => (
              <div
                key={d}
                className="w-5 h-8 bg-[#ff6b93] rounded-b-full -mt-0.5"
              />
            ))}
          </div>
          <div className="mt-4 flex gap-3 text-lg">
            <span>🍓</span>
            <span>✨</span>
            <span>🍓</span>
          </div>
        </div>

        {/* Cake Plate */}
        <div className="w-64 h-4 bg-white rounded-full shadow-md border border-pink-100 -mt-1" />
      </div>

      {/* Controls */}
      <div className="w-full max-w-[320px] space-y-3 mb-2">
        {candlesLit ? (
          <>
            {/* Progress bar */}
            <div className="w-full h-2.5 bg-pink-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#ff6b93] to-[#ffb3c6] transition-all duration-75"
                style={{ width: `${blowProgress}%` }}
              />
            </div>

            <button
              onPointerDown={() => setIsHolding(true)}
              onPointerUp={() => setIsHolding(false)}
              onPointerLeave={() => setIsHolding(false)}
              onPointerCancel={() => setIsHolding(false)}
              className="w-full py-4 rounded-full bg-gradient-to-r from-[#ff6b93] to-[#ff8fab] text-white font-bold text-base shadow-lg shadow-pink-200 flex items-center justify-center gap-2 active:scale-95 transition-transform select-none border-0 cursor-pointer"
            >
              <Wind size={20} />
              {isHolding ? 'Đang thổi nến... 🌬️' : 'Giữ để thổi nến 🌬️'}
            </button>

            <button
              onClick={startMicBlow}
              className={`w-full py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 border transition-colors cursor-pointer ${
                micActive
                  ? 'bg-pink-100 text-[#e84a77] border-pink-300'
                  : 'bg-white/80 text-[#8f6b74] border-pink-100'
              }`}
            >
              <Mic size={15} />
              {micActive ? 'Đang nghe... hãy thổi vào điện thoại!' : 'Hoặc dùng Micro để thổi thật'}
            </button>

            {micError && (
              <p className="text-[11px] text-[#e84a77] m-0">{micError}</p>
            )}
          </>
        ) : (
          <div className="bg-white/90 rounded-2xl p-4 shadow-md border border-pink-100 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-[#e84a77] font-bold text-sm">
              <Sparkles size={16} />
              Đã thổi tắt nến thành công!
            </div>
            <div className="flex gap-2.5">
              <button
                onClick={relightCandles}
                className="flex-1 py-2.5 rounded-full bg-pink-50 text-[#e84a77] font-bold text-xs border border-pink-200 flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
              >
                🔥 Thắp lại nến
              </button>
              <button
                onClick={onReplay}
                className="flex-1 py-2.5 rounded-full bg-gradient-to-r from-[#ff6b93] to-[#ff8fab] text-white font-bold text-xs border-0 flex items-center justify-center gap-1 shadow active:scale-95 cursor-pointer"
              >
                <RotateCcw size={14} />
                Xem lại từ đầu
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
