import { useState } from 'react';
import { CornerLeaf } from './Ornaments';
import { VENUE } from '../data/weddingData';

export function GatefoldCover({ stage, onStartOpen }) {
  const [ribbonSlid, setRibbonSlid] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);

  const handleOpen = () => {
    if (stage !== 'closed' || ribbonSlid) return;
    setRibbonSlid(true);
    onStartOpen();
    setTimeout(() => {
      setDoorsOpen(true);
    }, 380);
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-3 sm:p-6 overflow-hidden">
      <div className="relative flex flex-col items-center">
        <div
          className={`mb-5 text-center transition-all duration-700 ${
            ribbonSlid ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          <p className="font-['Cinzel'] text-xs sm:text-sm tracking-[0.45em] text-[#9b7022] uppercase font-semibold">
            WEDDING INVITATION
          </p>
          <p className="font-serif text-sm sm:text-base italic text-[#5c4e3b] mt-0.5">
            Musthafa &amp; Rinsha &nbsp;•&nbsp; Nadheer &amp; Rahfa
          </p>
        </div>

        <div
          className="gatefold-perspective relative w-[90vw] max-w-[420px] sm:max-w-[450px] h-[580px] sm:h-[630px] rounded-sm shadow-[0_30px_80px_-18px_rgba(74,56,22,0.28)] cursor-pointer select-none"
          onClick={handleOpen}
        >
          {/* Inner Revealed Card */}
          <div
            className="emerald-texture absolute inset-0 rounded-sm border border-[#b48935]/45 p-6 sm:p-7 text-center overflow-hidden flex flex-col justify-between transition-transform duration-1000"
            style={{ transform: doorsOpen ? 'scale(1.02)' : 'scale(0.96)' }}
          >
            <div className="pointer-events-none absolute inset-2.5 border border-[#b48935]/55" />
            <div className="pointer-events-none absolute inset-4 border border-[#b48935]/25" />
            <CornerLeaf className="absolute left-1 top-1 h-24 w-24 text-[#b48935] pointer-events-none" />
            <CornerLeaf className="absolute right-1 top-1 h-24 w-24 -scale-x-100 text-[#b48935] pointer-events-none" />

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="animate-gold-beam absolute -top-1/2 left-0 h-[200%] w-24 bg-gradient-to-r from-transparent via-[#dfba73]/30 to-transparent" />
            </div>

            <div className="relative pt-2">
              <p
                className="font-['Amiri'] text-2xl text-[#9b7022] leading-relaxed"
                dir="rtl"
                lang="ar"
              >
                بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </p>
              <div className="my-1 flex items-center justify-center">
                <span className="h-1.5 w-1.5 rotate-45 border border-[#b48935] bg-[#b48935]" />
              </div>
              <p className="font-['Cinzel'] text-[11px] tracking-[0.35em] text-[#9b7022] font-semibold uppercase">
                WEDDING INVITATION
              </p>
            </div>

            <div className="relative mx-auto my-2 max-w-[195px] sm:max-w-[220px] overflow-hidden rounded-sm border border-[#b48935]/60 p-1 bg-[#fffdf8] shadow-xl">
              <img
                src="/assets/couple.jpg"
                alt="Wedding Invitation"
                width={853}
                height={1024}
                className="w-full object-cover rounded-[1px]"
              />
            </div>

            <div className="relative pb-2">
              <h2 className="font-['Great_Vibes'] text-2xl sm:text-3xl text-[#9b7022] leading-tight">
                Musthafa &amp; Rinsha
              </h2>
              <h2 className="font-['Great_Vibes'] text-2xl sm:text-3xl text-[#9b7022] leading-tight">
                Nadheer &amp; Rahfa
              </h2>
              <div className="mt-1.5 flex items-center justify-center gap-2">
                <span className="h-px w-10 bg-[#b48935]/45" />
                <span className="font-['Cinzel'] text-[10px] sm:text-[11px] tracking-[0.3em] text-[#2c2318]/85 uppercase">
                  {VENUE.shortDate}
                </span>
                <span className="h-px w-10 bg-[#b48935]/45" />
              </div>
              <p className="mt-1 font-serif text-[11px] sm:text-xs text-[#7a581c] italic">
                {VENUE.shortVenue}
              </p>
            </div>
          </div>

          {/* Left Off-White Gatefold Door */}
          <div
            className={`gatefold-left-door velvet absolute inset-y-0 left-0 w-1/2 border-y border-l border-[#b48935]/60 rounded-l-sm shadow-xl overflow-hidden z-20 ${
              doorsOpen ? 'open' : ''
            }`}
          >
            <div className="pointer-events-none absolute inset-2.5 border border-[#b48935]/50" />
            <div className="pointer-events-none absolute inset-4 border border-[#b48935]/25" />
            <CornerLeaf className="absolute left-1 top-1 h-28 w-28 text-[#b48935] pointer-events-none opacity-90" />
            <CornerLeaf className="absolute left-1 bottom-1 h-28 w-28 -scale-y-100 text-[#b48935] pointer-events-none opacity-90" />
            <div
              className="silk-gold-ribbon absolute inset-x-0 top-1/2 -translate-y-1/2 h-12 border-y border-[#9b7022]/45 flex items-center justify-end pr-2 transition-all duration-700 ease-out"
              style={{
                transform: ribbonSlid ? 'translateX(-115%)' : 'none',
                opacity: ribbonSlid ? 0 : 1,
              }}
            >
              <span className="h-0.5 w-8 bg-[#6e4e14]/35 rounded-full" />
            </div>
            <div className="absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-[#5c4314]/15 to-transparent pointer-events-none" />
          </div>

          {/* Right Off-White Gatefold Door */}
          <div
            className={`gatefold-right-door velvet absolute inset-y-0 right-0 w-1/2 border-y border-r border-[#b48935]/60 rounded-r-sm shadow-xl overflow-hidden z-20 ${
              doorsOpen ? 'open' : ''
            }`}
          >
            <div className="pointer-events-none absolute inset-2.5 border border-[#b48935]/50" />
            <div className="pointer-events-none absolute inset-4 border border-[#b48935]/25" />
            <CornerLeaf className="absolute right-1 top-1 h-28 w-28 -scale-x-100 text-[#b48935] pointer-events-none opacity-90" />
            <CornerLeaf className="absolute right-1 bottom-1 h-28 w-28 -scale-x-100 -scale-y-100 text-[#b48935] pointer-events-none opacity-90" />
            <div
              className="silk-gold-ribbon absolute inset-x-0 top-1/2 -translate-y-1/2 h-12 border-y border-[#9b7022]/45 flex items-center justify-start pl-2 transition-all duration-700 ease-out"
              style={{
                transform: ribbonSlid ? 'translateX(115%)' : 'none',
                opacity: ribbonSlid ? 0 : 1,
              }}
            >
              <span className="h-0.5 w-8 bg-[#6e4e14]/35 rounded-full" />
            </div>
            <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#5c4314]/15 to-transparent pointer-events-none" />
          </div>

          {/* Center Wax / Monogram Crest */}
          <div
            className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none transition-all duration-700"
            style={{
              opacity: ribbonSlid ? 0 : 1,
              transform: `scale(${ribbonSlid ? 1.3 : 1})`,
            }}
          >
            <div className="pulse-gold relative flex items-center justify-center rounded-full">
              <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#d8b366] via-[#faf6ee] to-[#c9a14e] p-1.5 shadow-[0_14px_30px_rgba(74,56,22,0.28)] border-2 border-[#b48935]">
                <div className="relative flex h-full w-full items-center justify-center rounded-full bg-[#fffdf8] border border-[#b48935]/70 shadow-inner">
                  <div className="absolute inset-1.5 rounded-full border border-dashed border-[#b48935]/50" />
                  <div className="text-center select-none leading-tight">
                    <p className="font-['Cinzel'] text-xs sm:text-sm font-bold tracking-widest text-[#9b7022]">
                      M ♡ R
                    </p>
                    <p className="font-['Cinzel'] text-xs sm:text-sm font-bold tracking-widest text-[#9b7022]">
                      N ♡ R
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
