import { useEffect } from 'react';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';
import { CornerLeaf, DiamondRule, OrnamentalDivider } from './Ornaments';
import { SaveTheDateCard } from './SaveTheDateCard';
import { CountdownTimer } from './CountdownTimer';
import { WishesSection } from './WishesSection';
import { COUPLES, VENUE } from '../data/weddingData';

function SectionHeading({ children }) {
  return (
    <div className="mb-8 text-center">
      <p className="font-['Cinzel'] text-xs sm:text-sm tracking-[0.45em] text-[#9b7022] uppercase font-semibold">
        {children}
      </p>
      <DiamondRule className="mx-auto mt-3 h-3 w-40 text-[#b48935]/70" />
    </div>
  );
}

function RevealSection({ children, className = '' }) {
  return (
    <section className={`reveal relative px-4 sm:px-6 py-16 text-center ${className}`}>
      {children}
    </section>
  );
}

function DateLockup() {
  return (
    <div className="mx-auto max-w-xs text-center py-2">
      <p className="font-['Cinzel'] text-xs sm:text-sm tracking-[0.45em] text-[#9b7022] uppercase font-medium">
        J A N U A R Y
      </p>
      <div className="my-2.5 flex items-center justify-center gap-2">
        <span className="h-px flex-1 bg-[#b48935]/50" />
        <span className="h-1.5 w-1.5 rotate-45 border border-[#b48935] bg-[#b48935]" />
        <span className="h-px flex-1 bg-[#b48935]/50" />
      </div>
      <div className="flex items-center justify-between px-1 py-1">
        <span className="font-['Cinzel'] text-xs sm:text-[13px] tracking-[0.22em] text-[#9b7022] uppercase font-medium">
          S U N D A Y
        </span>
        <span className="font-['Cinzel'] text-3xl sm:text-4xl text-[#8c641c] font-bold px-2">
          03
        </span>
        <span className="font-['Cinzel'] text-[11px] sm:text-xs tracking-[0.15em] text-[#9b7022] uppercase font-medium whitespace-nowrap">
          11 AM – 2 PM
        </span>
      </div>
      <div className="my-2.5 flex items-center justify-center gap-2">
        <span className="h-px flex-1 bg-[#b48935]/50" />
        <span className="h-1.5 w-1.5 rotate-45 border border-[#b48935] bg-[#b48935]" />
        <span className="h-px flex-1 bg-[#b48935]/50" />
      </div>
      <p className="font-['Cinzel'] text-xs sm:text-sm tracking-[0.45em] text-[#9b7022] uppercase font-medium">
        2 0 2 7
      </p>
    </div>
  );
}

export function MainInvitation() {
  useEffect(() => {
    const sections = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in');
        });
      },
      { threshold: 0.12 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="mx-auto max-w-[560px] animate-fade-in emerald-texture border-x border-[#b48935]/30 lg:max-w-none lg:border-x-0 shadow-[0_20px_60px_-20px_rgba(74,56,22,0.18)] relative overflow-hidden">
      <CornerLeaf className="absolute left-0 top-0 h-40 w-40 text-[#b48935] pointer-events-none opacity-85" />
      <CornerLeaf className="absolute right-0 top-0 h-40 w-40 -scale-x-100 text-[#b48935] pointer-events-none opacity-85" />

      {/* 1. Hero Section */}
      <RevealSection className="pt-20 pb-12 relative">
        <p
          className="font-['Amiri'] text-3xl sm:text-4xl leading-loose text-[#9b7022]"
          dir="rtl"
          lang="ar"
        >
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>

        <div className="my-2 flex items-center justify-center">
          <span className="h-1.5 w-1.5 rotate-45 border border-[#b48935] bg-[#b48935]" />
        </div>

        <p className="mt-6 text-base sm:text-lg text-[#3d3122] max-w-sm mx-auto font-serif leading-relaxed">
          With hearts full of joy,
          <br />
          we warmly invite you to celebrate
          <br />
          the weddings of
        </p>

        <div className="mt-8 space-y-5">
          <div>
            <h2 className="font-['Great_Vibes'] text-4xl sm:text-6xl leading-tight text-[#9b7022]">
              Musthafa{' '}
              <span className="font-serif text-2xl sm:text-3xl text-[#b48935] italic px-1">
                &amp;
              </span>{' '}
              Rinsha
            </h2>
          </div>

          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#b48935]/45" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#b48935] bg-[#b48935]" />
            <span className="h-px w-12 bg-[#b48935]/45" />
          </div>

          <div>
            <h2 className="font-['Great_Vibes'] text-4xl sm:text-6xl leading-tight text-[#9b7022]">
              Nadheer{' '}
              <span className="font-serif text-2xl sm:text-3xl text-[#b48935] italic px-1">
                &amp;
              </span>{' '}
              Rahfa
            </h2>
          </div>
        </div>

        <div className="mt-8">
          <DateLockup />
        </div>

        <div className="mt-4 font-['Cinzel'] tracking-wider text-[#9b7022]">
          <p className="text-sm sm:text-base font-bold">LIYA AUDITORIUM</p>
          <p className="text-xs sm:text-sm text-[#5c4e3b]">CHANGALEERI ROAD, MANNARKKAD</p>
        </div>

        <OrnamentalDivider className="mt-12 text-[#b48935]" />
      </RevealSection>

      {/* 2. Save The Date Flip Card */}
      <RevealSection className="py-12">
        <SaveTheDateCard />
      </RevealSection>

      {/* 3. Counting The Moments */}
      <RevealSection className="py-12">
        <SectionHeading>COUNTING THE MOMENTS</SectionHeading>
        <CountdownTimer />
      </RevealSection>

      {/* 4. The Celebration (Venue) */}
      <RevealSection className="py-12">
        <SectionHeading>THE CELEBRATION</SectionHeading>
        <div className="emerald-card mx-auto max-w-md rounded-sm p-6 sm:p-8 text-[#2c2318] shadow-[0_18px_42px_-18px_rgba(74,56,22,0.2)] border border-[#b48935]/45">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#dfba73]/20 text-[#9b7022]">
            <MapPin className="h-6 w-6 text-[#9b7022]" />
          </div>
          <p className="mt-3 font-['Cinzel'] text-xl sm:text-2xl tracking-wider text-[#9b7022] font-bold">
            {VENUE.name}
          </p>
          <p className="mt-1 text-base sm:text-lg font-serif text-[#3d3122]">
            {VENUE.address}
          </p>

          <DiamondRule className="mx-auto my-4 h-3 w-32 text-[#b48935]/70" />

          <div className="space-y-1 font-serif text-lg">
            <p className="flex items-center justify-center gap-2 text-[#8c641c] font-medium">
              <Calendar className="h-4 w-4" /> {VENUE.dateLabel}
            </p>
            <p className="flex items-center justify-center gap-2 text-[#5c4e3b]">
              <Clock className="h-4 w-4" /> {VENUE.timeLabel}
            </p>
          </div>

          <a
            href={VENUE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#9b7022] bg-[#9b7022] px-7 py-3 font-['Cinzel'] text-xs tracking-[0.3em] text-[#fffdf8] transition hover:bg-[#825c18] shadow-md cursor-pointer"
          >
            <Navigation className="h-3.5 w-3.5" />
            VENUE LOCATION
          </a>
        </div>
      </RevealSection>

      {/* 5. With the Blessings of Our Families */}
      <RevealSection className="py-12">
        <SectionHeading>WITH THE BLESSINGS OF OUR FAMILIES</SectionHeading>
        <div className="space-y-8 max-w-md mx-auto">
          {COUPLES.map((couple, idx) => (
            <div key={couple.id} className="space-y-6">
              {idx > 0 && <OrnamentalDivider className="text-[#b48935] py-2" />}

              <div className="emerald-card rounded-sm p-6 sm:p-7 shadow-[0_16px_38px_-18px_rgba(74,56,22,0.18)] space-y-5">
                <div>
                  <p className="font-['Cinzel'] text-[10px] tracking-[0.35em] text-[#8c641c]/80 uppercase mb-1">
                    {couple.first.role}
                  </p>
                  <p className="font-['Great_Vibes'] text-4xl sm:text-5xl text-[#9b7022]">
                    {couple.first.name}
                  </p>
                  <p className="mt-1 text-base sm:text-lg text-[#2c2318]/90 font-serif">
                    {couple.first.parents}
                  </p>
                  <p className="text-sm text-[#7a581c] font-serif italic">{couple.first.house}</p>
                </div>

                <OrnamentalDivider className="text-[#b48935]/70" />

                <div>
                  <p className="font-['Cinzel'] text-[10px] tracking-[0.35em] text-[#8c641c]/80 uppercase mb-1">
                    {couple.second.role}
                  </p>
                  <p className="font-['Great_Vibes'] text-4xl sm:text-5xl text-[#9b7022]">
                    {couple.second.name}
                  </p>
                  <p className="mt-1 text-base sm:text-lg text-[#2c2318]/90 font-serif">
                    {couple.second.parents}
                  </p>
                  <p className="text-sm text-[#7a581c] font-serif italic">{couple.second.house}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </RevealSection>

      {/* 6. A Sacred Covenant */}
      <RevealSection className="py-12">
        <SectionHeading>A SACRED COVENANT</SectionHeading>
        <div className="space-y-6 max-w-lg mx-auto">
          <div className="rounded-sm border border-[#b48935]/40 bg-[#fffdf8] p-6 shadow-[0_16px_38px_-18px_rgba(74,56,22,0.18)]">
            <p
              className="font-['Amiri'] text-xl sm:text-2xl leading-loose text-[#9b7022]"
              dir="rtl"
              lang="ar"
            >
              وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm sm:text-base italic text-[#3d3122] font-serif">
              “And among His signs is that He created for you spouses from among yourselves so that
              you may find tranquility in them, and He placed between you affection and mercy.”
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-[#8c641c] font-['Cinzel']">
              — Surah Ar-Rum (30:21)
            </p>
          </div>
        </div>
      </RevealSection>

      {/* 7. Wishes & Blessings */}
      <RevealSection className="py-12">
        <SectionHeading>WISHES &amp; BLESSINGS</SectionHeading>
        <WishesSection />
      </RevealSection>

      {/* 8. Closing Dua & Footer */}
      <RevealSection className="pt-12 pb-28">
        <OrnamentalDivider className="text-[#b48935]" />
        <div className="mt-8 space-y-4 max-w-md mx-auto">
          <p
            className="font-['Amiri'] text-2xl sm:text-3xl leading-loose text-[#9b7022]"
            dir="rtl"
            lang="ar"
          >
            بَارَكَ ٱللَّٰهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm sm:text-base italic text-[#3d3122] font-serif">
            “May Allah bless you both, shower His blessings upon you, and unite you in goodness.”
          </p>
          <p className="font-serif text-lg text-[#8c641c] pt-2">
            Your presence and prayers will make our day even more special.
          </p>
          <div className="pt-6 space-y-1">
            <p className="font-['Great_Vibes'] text-4xl sm:text-5xl text-[#9b7022]">
              Musthafa &amp; Rinsha
            </p>
            <p className="font-['Great_Vibes'] text-4xl sm:text-5xl text-[#9b7022]">
              Nadheer &amp; Rahfa
            </p>
          </div>
        </div>
      </RevealSection>
    </main>
  );
}
