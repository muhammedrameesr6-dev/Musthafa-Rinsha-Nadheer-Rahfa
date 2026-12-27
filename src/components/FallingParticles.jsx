import { useEffect, useState } from 'react';

const SWAY_CLASSES = ['leaf-sway-1', 'leaf-sway-2', 'leaf-sway-3'];

function SlenderLeaf() {
  return (
    <svg viewBox="0 0 24 36" fill="none" className="w-full h-full drop-shadow-[0_2px_4px_rgba(92,68,22,0.28)]">
      <defs>
        <linearGradient id="slenderGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f2d68f" />
          <stop offset="35%" stopColor="#c99b42" />
          <stop offset="75%" stopColor="#9c7224" />
          <stop offset="100%" stopColor="#694a11" />
        </linearGradient>
      </defs>
      <path d="M12 2 C19 10 23 21 12 34 C1 21 5 10 12 2 Z" fill="url(#slenderGoldGrad)" />
      <path d="M12 4 Q12 18 12 32" stroke="#fff8e7" strokeWidth="0.8" opacity="0.55" strokeLinecap="round" />
    </svg>
  );
}

function CurvedLeaf() {
  return (
    <svg viewBox="0 0 32 36" fill="none" className="w-full h-full drop-shadow-[0_2px_4px_rgba(92,68,22,0.28)]">
      <defs>
        <linearGradient id="curvedGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f2d99b" />
          <stop offset="40%" stopColor="#c7983e" />
          <stop offset="85%" stopColor="#946b20" />
          <stop offset="100%" stopColor="#5c400e" />
        </linearGradient>
      </defs>
      <path d="M4 33 C11 23 14 13 28 4 C25 18 18 29 4 33 Z" fill="url(#curvedGoldGrad)" />
      <path d="M6 31 Q15 20 25 8" stroke="#fff" strokeWidth="0.75" opacity="0.55" strokeLinecap="round" />
      <path d="M12 24 Q16 22 19 23" stroke="#fff" strokeWidth="0.6" opacity="0.38" />
      <path d="M17 18 Q21 16 23 17" stroke="#fff" strokeWidth="0.6" opacity="0.38" />
    </svg>
  );
}

function PetalImage() {
  return (
    <img
      src="/assets/petal.png"
      alt=""
      className="w-full h-full object-contain"
      style={{
        filter:
          'sepia(1) hue-rotate(4deg) saturate(2.4) brightness(0.95) drop-shadow(0 2px 4px rgba(92, 68, 22, 0.25))',
      }}
    />
  );
}

function SparkleDust() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-full h-full drop-shadow-[0_0_5px_rgba(155,112,34,0.55)]">
      <defs>
        <linearGradient id="sparkleDustGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff8e1" />
          <stop offset="40%" stopColor="#dfba73" />
          <stop offset="100%" stopColor="#9b7022" />
        </linearGradient>
      </defs>
      <path
        d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
        fill="url(#sparkleDustGrad)"
      />
      <circle cx="12" cy="12" r="2.2" fill="#fffdf8" />
    </svg>
  );
}

function ParticleVisual({ type }) {
  if (type === 'slender') return <SlenderLeaf />;
  if (type === 'curved') return <CurvedLeaf />;
  if (type === 'petal') return <PetalImage />;
  return <SparkleDust />;
}

function pickParticleKind(scaleBias = 0.45) {
  const r = Math.random();
  if (r < 0.38) {
    const s = 0.8 + Math.random() * scaleBias;
    return { type: 'slender', w: Math.round(18 * s), h: Math.round(28 * s) };
  }
  if (r < 0.72) {
    const s = 0.8 + Math.random() * scaleBias;
    return { type: 'curved', w: Math.round(22 * s), h: Math.round(26 * s) };
  }
  if (r < 0.88) {
    const s = 0.75 + Math.random() * (scaleBias - 0.05);
    return { type: 'petal', w: Math.round(19 * s), h: Math.round(19 * s) };
  }
  const s = 0.65 + Math.random() * 0.4;
  return { type: 'sparkle', w: Math.round(13 * s), h: Math.round(13 * s) };
}

export function PointerBurst({ onTap }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    let nextId = 0;

    const handlePointerDown = (e) => {
      if (onTap) onTap();
      if (e.target?.closest('input, textarea')) return;

      const originX = e.clientX ?? window.innerWidth / 2;
      const originY = e.clientY ?? window.innerHeight / 3;
      const count = 11 + Math.floor(Math.random() * 5);

      const batch = Array.from({ length: count }, (_, idx) => {
        const { type, w, h } = pickParticleKind(0.55);
        const swayClass =
          type === 'sparkle'
            ? 'sparkle-twinkle'
            : SWAY_CLASSES[Math.floor(Math.random() * SWAY_CLASSES.length)];

        return {
          id: ++nextId,
          type,
          x: originX + (Math.random() - 0.5) * 44,
          y: originY + (Math.random() - 0.5) * 20,
          w,
          h,
          swayClass,
          delaySec: (idx / count) * 0.28 + Math.random() * 0.08,
          driftX: (Math.random() - 0.5) * 160,
          fallY: 190 + Math.random() * 210,
          fallDur: 2.6 + Math.random() * 1.2,
          swayDur: 1.1 + Math.random() * 0.7,
          swayDelay: -Math.random() * 1.5,
        };
      });

      setParticles((prev) => [...(prev.length > 35 ? prev.slice(prev.length - 35) : prev), ...batch]);
      const batchIds = new Set(batch.map((p) => p.id));
      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => !batchIds.has(p.id)));
      }, 4200);
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [onTap]);

  return (
    <div className="pointer-events-none fixed inset-0 z-60 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="leaf-particle"
          style={{
            left: p.x,
            top: p.y,
            width: p.w,
            height: p.h,
            '--drift-x': `${p.driftX}px`,
            '--fall-y': `${p.fallY}px`,
            '--fall-dur': `${p.fallDur}s`,
            '--delay': `${p.delaySec.toFixed(3)}s`,
          }}
        >
          <div
            className={p.swayClass}
            style={{
              '--sway-dur': `${p.swayDur}s`,
              '--sway-delay': `${p.swayDelay}s`,
            }}
          >
            <ParticleVisual type={p.type} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function FallingLeaves({ count = 18 }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: count }, (_, idx) => {
      const { type, w, h } = pickParticleKind(0.45);
      const baseLeft = (idx / count) * 100;
      const left = Math.max(2, Math.min(95, baseLeft + (Math.random() - 0.5) * (100 / count)));
      const fallDur = 7 + Math.random() * 5.5;
      const swayClass =
        type === 'sparkle'
          ? 'sparkle-twinkle'
          : SWAY_CLASSES[Math.floor(Math.random() * SWAY_CLASSES.length)];

      return {
        id: idx,
        type,
        left,
        w,
        h,
        fallDur,
        fallDelay: -Math.random() * fallDur,
        driftX: (Math.random() - 0.5) * 80,
        swayClass,
        swayDur: 1.3 + Math.random(),
        swayDelay: -Math.random() * 2,
      };
    });

    setItems(generated);
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 z-35 overflow-hidden" aria-hidden="true">
      {items.map((p) => (
        <div
          key={p.id}
          className="continuous-leaf-wrapper"
          style={{
            left: `${p.left}%`,
            width: p.w,
            height: p.h,
            '--drift-x': `${p.driftX}px`,
            '--fall-dur': `${p.fallDur}s`,
            '--fall-delay': `${p.fallDelay}s`,
          }}
        >
          <div
            className={p.swayClass}
            style={{
              '--sway-dur': `${p.swayDur}s`,
              '--sway-delay': `${p.swayDelay}s`,
            }}
          >
            <ParticleVisual type={p.type} />
          </div>
        </div>
      ))}
    </div>
  );
}
