export function CornerLeaf({ className = '' }) {
  return (
    <svg
      viewBox="0 0 160 160"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldLeafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d8b366" />
          <stop offset="50%" stopColor="#b48935" />
          <stop offset="100%" stopColor="#855e18" />
        </linearGradient>
      </defs>
      <path
        d="M0,0 Q60,30 110,80 T150,150"
        stroke="url(#goldLeafGrad)"
        strokeWidth="1.8"
        fill="none"
        opacity="0.85"
      />
      <path
        d="M0,0 Q30,60 70,115 T120,160"
        stroke="url(#goldLeafGrad)"
        strokeWidth="1.4"
        fill="none"
        opacity="0.75"
      />
      <path
        d="M0,0 Q80,15 140,40"
        stroke="url(#goldLeafGrad)"
        strokeWidth="1.4"
        fill="none"
        opacity="0.8"
      />
      <path d="M35,18 Q45,8 55,20 Q48,32 35,18 Z" fill="url(#goldLeafGrad)" opacity="0.9" />
      <path d="M65,36 Q80,24 90,38 Q80,52 65,36 Z" fill="url(#goldLeafGrad)" opacity="0.9" />
      <path d="M98,64 Q116,52 124,68 Q112,82 98,64 Z" fill="url(#goldLeafGrad)" opacity="0.95" />
      <path d="M125,100 Q145,88 152,106 Q138,120 125,100 Z" fill="url(#goldLeafGrad)" opacity="0.95" />
      <path d="M20,40 Q10,55 25,68 Q38,55 20,40 Z" fill="url(#goldLeafGrad)" opacity="0.9" />
      <path d="M45,75 Q32,92 50,105 Q62,90 45,75 Z" fill="url(#goldLeafGrad)" opacity="0.9" />
      <path d="M72,118 Q60,136 78,148 Q90,132 72,118 Z" fill="url(#goldLeafGrad)" opacity="0.9" />
      <path d="M70,15 Q88,5 98,18 Q86,28 70,15 Z" fill="url(#goldLeafGrad)" opacity="0.85" />
      <path d="M115,30 Q135,22 142,36 Q130,48 115,30 Z" fill="url(#goldLeafGrad)" opacity="0.85" />
      <circle cx="50" cy="50" r="3.2" fill="url(#goldLeafGrad)" />
      <circle cx="85" cy="80" r="2.8" fill="url(#goldLeafGrad)" />
      <circle cx="115" cy="60" r="2.5" fill="url(#goldLeafGrad)" />
      <circle cx="35" cy="100" r="3" fill="url(#goldLeafGrad)" />
      <circle cx="138" cy="135" r="3.2" fill="url(#goldLeafGrad)" />
    </svg>
  );
}

export function OrnamentalDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-current opacity-60" />
      <svg viewBox="0 0 40 20" className="h-4 w-8" fill="currentColor">
        <path d="M20 2 c2 4 6 6 10 6 c-4 0-8 2-10 6 c-2-4-6-6-10-6 c4 0 8-2 10-6z" />
        <circle cx="4" cy="8" r="1.4" />
        <circle cx="36" cy="8" r="1.4" />
      </svg>
      <span className="h-px w-16 bg-current opacity-60" />
    </div>
  );
}

export function DiamondRule({ className = '' }) {
  return (
    <svg
      viewBox="0 0 200 12"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth=".8"
      aria-hidden="true"
    >
      <path d="M0 6 H80 M120 6 H200" />
      <path d="M100 0 L106 6 L100 12 L94 6 Z" />
      <path d="M86 6 L90 2 L94 6 L90 10 Z M106 6 L110 2 L114 6 L110 10 Z" />
    </svg>
  );
}
