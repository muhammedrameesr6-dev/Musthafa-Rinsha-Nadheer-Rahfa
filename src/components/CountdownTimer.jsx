import { useEffect, useState } from 'react';
import { WEDDING_TARGET_MS } from '../data/weddingData';

const UNITS = ['Days', 'Hours', 'Minutes', 'Seconds'];

export function CountdownTimer() {
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, WEDDING_TARGET_MS - Date.now());
      setRemaining({
        Days: Math.floor(diff / 86400000),
        Hours: Math.floor((diff / 3600000) % 24),
        Minutes: Math.floor((diff / 60000) % 60),
        Seconds: Math.floor((diff / 1000) % 60),
      });
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto grid max-w-md grid-cols-4 gap-2.5 px-2">
      {UNITS.map((unit) => (
        <div
          key={unit}
          className="rounded-sm border border-[#b48935]/40 bg-[#fffdf8] py-3.5 sm:py-4 text-center shadow-[0_12px_28px_-14px_rgba(74,56,22,0.18)]"
        >
          <div className="font-['Cinzel'] text-xl sm:text-2xl text-[#2c2318] font-bold">
            {remaining === null ? '--' : String(remaining[unit]).padStart(2, '0')}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#9b7022]">{unit}</div>
        </div>
      ))}
    </div>
  );
}
