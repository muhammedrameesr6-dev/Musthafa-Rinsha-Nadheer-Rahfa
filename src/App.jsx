import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { FallingLeaves, PointerBurst } from './components/FallingParticles';
import { GatefoldCover } from './components/GatefoldCover';
import { MainInvitation } from './components/MainInvitation';
import { ErrorScreen } from './components/ErrorScreen';
import { SITE_SUSPENDED } from './data/weddingData';

function WeddingInvitationApp() {
  const [stage, setStage] = useState('closed');
  const [particlesActive, setParticlesActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const showFallingLeaves = particlesActive || stage !== 'closed';

  const handleStartOpen = () => {
    setParticlesActive(true);
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          let vol = 0;
          const fadeTimer = setInterval(() => {
            vol = Math.min(0.7, vol + 0.035);
            audio.volume = vol;
            if (vol >= 0.7) clearInterval(fadeTimer);
          }, 120);
        })
        .catch(() => {});
    }

    setTimeout(() => {
      setStage('open');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1850);
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3ede1] text-[#2c2318] selection:bg-[#e8dcc4] selection:text-[#6e4e14] relative">
      <audio ref={audioRef} src="/audio/wedding-invitation.mp3" loop preload="auto" />

      {showFallingLeaves && <FallingLeaves count={18} />}
      <PointerBurst onTap={() => setParticlesActive(true)} />

      {stage === 'open' ? (
        <MainInvitation />
      ) : (
        <GatefoldCover stage={stage} onStartOpen={handleStartOpen} />
      )}

      {stage === 'open' && (
        <button
          onClick={toggleAudio}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          className="pulse-gold fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#b48935] bg-[#fffdf8]/95 text-[#9b7022] shadow-xl backdrop-blur transition hover:scale-105 cursor-pointer"
        >
          {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
        </button>
      )}
    </div>
  );
}

export default function App() {
  return SITE_SUSPENDED ? <ErrorScreen /> : <WeddingInvitationApp />;
}
