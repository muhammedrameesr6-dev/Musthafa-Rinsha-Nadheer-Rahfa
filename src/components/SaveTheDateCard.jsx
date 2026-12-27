import { useEffect, useRef, useState } from 'react';
import { Calendar, Sparkles } from 'lucide-react';
import { CornerLeaf } from './Ornaments';
import { CALENDAR_SUMMARY, GOOGLE_CALENDAR_URL } from '../data/weddingData';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
// January 1, 2027 falls on a Friday (5 leading empty slots on Sun-Sat grid).
const JAN_2027_LEADING_BLANKS = 5;
const JAN_2027_DAYS = 31;

export function SaveTheDateCard() {
  const [flipped, setFlipped] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setFlipped(true), 650);
          }
        });
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="mx-auto w-full max-w-md px-2 text-center">
      <p className="font-serif text-lg sm:text-xl italic text-[#8c641c] mb-3">
        By the grace of the Almighty
      </p>

      <div
        className="card-flip-container relative min-h-[380px] w-full cursor-pointer select-none"
        onClick={() => setFlipped((prev) => !prev)}
      >
        <div className={`card-flip-inner min-h-[380px] w-full ${flipped ? 'flipped' : ''}`}>
          {/* Front Face */}
          <div className="card-face-front absolute inset-0 rounded-sm border border-[#b48935]/45 bg-[#fffdf8] p-6 sm:p-8 flex flex-col justify-between items-center shadow-[0_18px_45px_-18px_rgba(74,56,22,0.22)] overflow-hidden">
            <div className="pointer-events-none absolute inset-2.5 border border-[#b48935]/45" />
            <div className="pointer-events-none absolute inset-4 border border-[#b48935]/20" />
            <CornerLeaf className="absolute left-1 top-1 h-20 w-20 text-[#b48935] pointer-events-none opacity-85" />
            <CornerLeaf className="absolute right-1 top-1 h-20 w-20 -scale-x-100 text-[#b48935] pointer-events-none opacity-85" />

            <div className="pt-2">
              <p className="font-['Cinzel'] text-xs tracking-[0.4em] text-[#9b7022] uppercase font-semibold">
                SAVE THE DATE
              </p>
              <div className="mt-1 flex items-center justify-center gap-1.5">
                <span className="h-px w-8 bg-[#b48935]/45" />
                <span className="h-1 w-1 rotate-45 bg-[#b48935]" />
                <span className="h-px w-8 bg-[#b48935]/45" />
              </div>
            </div>

            <div className="pulse-gold relative flex items-center justify-center my-auto">
              <div className="relative flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center rounded-full bg-gradient-to-br from-[#d8b366] via-[#faf6ee] to-[#c49b46] p-2 shadow-xl border-2 border-[#b48935]">
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#fffdf8] border border-[#b48935]/60 p-2 text-center shadow-inner">
                  <span className="font-['Cinzel'] text-[10px] tracking-widest text-[#8c641c] uppercase">
                    ✦ JAN ✦
                  </span>
                  <span className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#9b7022] leading-none my-0.5">
                    03
                  </span>
                  <span className="font-['Cinzel'] text-[9px] tracking-widest text-[#8c641c] uppercase">
                    SUNDAY
                  </span>
                </div>
              </div>
            </div>

            <div className="pb-2">
              <p className="font-['Cinzel'] text-[11px] tracking-[0.3em] text-[#8c641c] uppercase flex items-center gap-1.5 justify-center font-medium">
                <Sparkles className="h-3 w-3 text-[#b48935]" />
                TAP TO VIEW CALENDAR
                <Sparkles className="h-3 w-3 text-[#b48935]" />
              </p>
            </div>
          </div>

          {/* Back Face: Calendar */}
          <div className="card-face-back absolute inset-0 rounded-sm border border-[#b48935]/50 bg-[#fffdf8] p-5 sm:p-6 flex flex-col justify-between items-center shadow-[0_18px_45px_-18px_rgba(74,56,22,0.22)] overflow-hidden">
            <div className="pointer-events-none absolute inset-2 border border-[#b48935]/35" />

            <div className="w-full">
              <div className="grid grid-cols-4 divide-x divide-[#b48935]/25 rounded-sm border border-[#b48935]/40 bg-[#faf5e8] py-3 shadow-sm">
                {CALENDAR_SUMMARY.map((item) => (
                  <div key={item.l} className="px-1 text-center">
                    <div className="font-['Cinzel'] text-base sm:text-lg text-[#2c2318] font-bold">
                      {item.v}
                    </div>
                    <div className="mt-0.5 text-[9px] sm:text-[10px] uppercase tracking-[0.15em] text-[#9b7022]">
                      {item.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full my-auto px-1">
              <div className="flex items-center justify-between pb-1.5 border-b border-[#b48935]/30">
                <span className="font-['Cinzel'] text-xs font-bold tracking-widest text-[#9b7022]">
                  JANUARY 2027
                </span>
                <span className="font-serif text-xs italic text-[#7a581c]">
                  Sunday · The Wedding Day
                </span>
              </div>

              <div className="grid grid-cols-7 text-center pt-2 text-[10px] font-['Cinzel'] font-bold text-[#9b7022]/85">
                {WEEKDAYS.map((day, idx) => (
                  <div key={idx} className={idx === 0 ? 'text-[#8c641c]' : ''}>
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 pt-1.5 text-center text-xs font-serif text-[#2c2318]/85">
                {Array.from({ length: JAN_2027_LEADING_BLANKS }, (_, i) => (
                  <div key={`blank-${i}`} className="h-6 sm:h-7" />
                ))}
                {Array.from({ length: JAN_2027_DAYS }, (_, idx) => {
                  const dayNum = idx + 1;
                  const isWeddingDay = dayNum === 3;
                  return (
                    <div
                      key={dayNum}
                      className={`h-6 sm:h-7 flex items-center justify-center rounded-full transition-all ${
                        isWeddingDay
                          ? 'pulse-gold bg-[#9b7022] text-[#fffdf8] font-bold font-["Cinzel"] shadow-md scale-110 z-10'
                          : 'hover:bg-[#dfba73]/20'
                      }`}
                    >
                      {dayNum}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="w-full flex items-center justify-center gap-3 pt-1">
              <a
                href={GOOGLE_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#9b7022] bg-[#9b7022] px-5 py-2 font-['Cinzel'] text-[11px] tracking-widest text-[#fffdf8] transition hover:bg-[#825c18] shadow-md cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5 text-[#fdf3d6]" />
                ADD TO CALENDAR
              </a>
              <span className="text-[10px] font-['Cinzel'] tracking-widest text-[#8c641c]/70 uppercase">
                ✦ Click to Flip ✦
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
