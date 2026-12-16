import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import EnvelopeScreen from './components/EnvelopeScreen';
import MemoryScreen from './components/MemoryScreen';
import CakeScreen from './components/CakeScreen';
import { musicBox } from './utils/musicBox';

const FLOATING_ITEMS = [
  { id: 1, icon: '✨', left: '8%', duration: '11s', delay: '0s', size: '16px' },
  { id: 2, icon: '🌸', left: '22%', duration: '14s', delay: '2s', size: '18px' },
  { id: 3, icon: '💖', left: '40%', duration: '12s', delay: '4s', size: '14px' },
  { id: 4, icon: '✨', left: '62%', duration: '10s', delay: '1s', size: '16px' },
  { id: 5, icon: '🎀', left: '78%', duration: '13s', delay: '3s', size: '15px' },
  { id: 6, icon: '🌸', left: '90%', duration: '15s', delay: '5s', size: '17px' },
];

const STEPS = ['envelope', 'memories', 'cake'];

export default function App() {
  const [step, setStep] = useState('envelope');
  const [musicOn, setMusicOn] = useState(false);

  const handleOpenEnvelope = () => {
    musicBox.start();
    setMusicOn(true);
    setStep('memories');
  };

  const toggleMusic = () => {
    const playing = musicBox.toggle();
    setMusicOn(playing);
  };

  return (
    <main className="app-shell">
      {/* Floating background decorations */}
      {FLOATING_ITEMS.map((item) => (
        <span
          key={item.id}
          className="floating-particle"
          style={{
            left: item.left,
            animationDuration: item.duration,
            animationDelay: item.delay,
            fontSize: item.size,
          }}
        >
          {item.icon}
        </span>
      ))}

      {/* Top Bar: Step Dots + Music Toggle */}
      <header className="relative z-20 flex items-center justify-between px-5 pt-4 pb-1">
        <div className="w-9" />

        {/* Step indicators */}
        <div className="flex items-center gap-2">
          {STEPS.map((s) => (
            <button
              key={s}
              onClick={() => {
                if (step !== 'envelope') setStep(s);
              }}
              aria-label={`Bước ${s}`}
              className={`h-2 rounded-full transition-all border-0 ${
                step === s ? 'w-6 bg-[#ff6b93]' : 'w-2 bg-pink-200'
              } ${step !== 'envelope' ? 'cursor-pointer' : 'cursor-default'}`}
            />
          ))}
        </div>

        {/* Music toggle */}
        <button
          onClick={toggleMusic}
          aria-label={musicOn ? 'Tắt nhạc' : 'Bật nhạc'}
          className="w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm border border-pink-100 shadow-sm flex items-center justify-center text-[#e84a77] active:scale-90 transition-transform cursor-pointer"
        >
          {musicOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      </header>

      {/* Main Screens */}
      {step === 'envelope' && <EnvelopeScreen onOpen={handleOpenEnvelope} />}
      {step === 'memories' && <MemoryScreen onNext={() => setStep('cake')} />}
      {step === 'cake' && <CakeScreen onReplay={() => setStep('envelope')} />}
    </main>
  );
}
