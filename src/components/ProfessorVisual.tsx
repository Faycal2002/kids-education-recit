import type { ReactNode } from "react";

/**
 * Futuristic AI professor illustration built from layered SVG + CSS.
 * Purely decorative: no images or external assets.
 */
export default function ProfessorVisual() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[540px]"
      role="img"
      aria-label="Illustration of Hissa, a futuristic holographic AI professor"
    >
      {/* Ambient glow */}
      <div className="absolute inset-[12%] animate-pulse-glow rounded-full bg-primary/40 blur-3xl" />
      <div className="absolute inset-[28%] rounded-full bg-lavender/25 blur-2xl" />

      {/* Orbit rings */}
      <div className="absolute inset-[4%] animate-spin-slow rounded-full border border-dashed border-lavender/20">
        <span className="absolute top-[6%] left-[22%] h-2.5 w-2.5 rounded-full bg-lavender shadow-[0_0_14px_3px_rgb(167_139_250/0.8)]" />
      </div>
      <div className="absolute inset-[14%] animate-spin-reverse rounded-full border border-lavender/10">
        <span className="absolute right-[2%] bottom-[30%] h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_3px_rgb(124_58_237/0.9)]" />
        <span className="absolute top-[10%] right-[18%] h-1.5 w-1.5 rounded-full bg-snow/80" />
      </div>

      {/* Professor */}
      <div className="absolute inset-0 animate-float">
        <svg viewBox="0 0 400 460" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="head" cx="38%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#F5F3FF" />
              <stop offset="45%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#4C1D95" />
            </radialGradient>
            <linearGradient id="robe" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#312E81" />
              <stop offset="100%" stopColor="#0B1020" />
            </linearGradient>
            <linearGradient id="cap" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1F2937" />
              <stop offset="100%" stopColor="#111827" />
            </linearGradient>
            <linearGradient id="trim" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
            <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="platform" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
            </radialGradient>
            <clipPath id="face">
              <rect x="138" y="160" width="124" height="82" rx="38" />
            </clipPath>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Light beam + holographic platform */}
          <polygon points="80,430 320,430 260,120 140,120" fill="url(#beam)" />
          <ellipse cx="200" cy="432" rx="160" ry="24" fill="url(#platform)" />
          <ellipse cx="200" cy="432" rx="140" ry="18" fill="none" stroke="#A78BFA" strokeOpacity="0.6" />
          <ellipse cx="200" cy="432" rx="100" ry="12" fill="none" stroke="#A78BFA" strokeOpacity="0.35" strokeDasharray="4 6" />

          {/* Robe / shoulders */}
          <path d="M66 430 Q74 322 160 298 L240 298 Q326 322 334 430 Z" fill="url(#robe)" stroke="#A78BFA" strokeOpacity="0.35" />
          <path d="M160 298 L200 356 L240 298" fill="#0B1020" stroke="url(#trim)" strokeWidth="4" strokeLinejoin="round" />
          <path d="M118 340 Q140 380 132 430" fill="none" stroke="#A78BFA" strokeOpacity="0.25" strokeWidth="2" />
          <path d="M282 340 Q260 380 268 430" fill="none" stroke="#A78BFA" strokeOpacity="0.25" strokeWidth="2" />
          {/* Chest core */}
          <circle cx="200" cy="388" r="16" fill="none" stroke="#A78BFA" strokeOpacity="0.5" />
          <circle cx="200" cy="388" r="8" fill="#A78BFA" filter="url(#glow)" />

          {/* Neck */}
          <rect x="178" y="264" width="44" height="38" rx="10" fill="#4C1D95" />
          <path d="M180 280 H220 M180 290 H220" stroke="#A78BFA" strokeOpacity="0.5" strokeWidth="2" />

          {/* Ears / antenna nodes */}
          <circle cx="122" cy="196" r="13" fill="url(#head)" />
          <circle cx="278" cy="196" r="13" fill="url(#head)" />
          <circle cx="122" cy="196" r="4.5" fill="#F8FAFC" filter="url(#glow)" />
          <circle cx="278" cy="196" r="4.5" fill="#F8FAFC" filter="url(#glow)" />

          {/* Head */}
          <ellipse cx="200" cy="190" rx="78" ry="86" fill="url(#head)" />
          <path d="M150 150 Q170 128 200 126" fill="none" stroke="#F8FAFC" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />

          {/* Face plate */}
          <rect x="138" y="160" width="124" height="82" rx="38" fill="#0B1020" stroke="#A78BFA" strokeOpacity="0.6" strokeWidth="2" />
          <g clipPath="url(#face)">
            <rect x="138" y="196" width="124" height="10" fill="#A78BFA" opacity="0.15" className="animate-scan" />
          </g>

          {/* Glasses + eyes */}
          <g filter="url(#glow)">
            <circle cx="173" cy="197" r="8" fill="#A78BFA" />
            <circle cx="227" cy="197" r="8" fill="#A78BFA" />
          </g>
          <circle cx="175.5" cy="194.5" r="2.4" fill="#F8FAFC" />
          <circle cx="229.5" cy="194.5" r="2.4" fill="#F8FAFC" />
          <circle cx="173" cy="197" r="19" fill="none" stroke="#E9E5FF" strokeWidth="2.5" />
          <circle cx="227" cy="197" r="19" fill="none" stroke="#E9E5FF" strokeWidth="2.5" />
          <path d="M192 195 Q200 189 208 195" fill="none" stroke="#E9E5FF" strokeWidth="2.5" strokeLinecap="round" />

          {/* Smile */}
          <path d="M184 224 Q200 233 216 224" fill="none" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round" filter="url(#glow)" />

          {/* Mortarboard */}
          <path d="M142 104 L142 128 Q200 146 258 128 L258 104 Z" fill="url(#cap)" />
          <polygon points="200,62 298,92 200,122 102,92" fill="url(#cap)" stroke="#A78BFA" strokeOpacity="0.5" strokeWidth="1.5" />
          <circle cx="200" cy="92" r="4" fill="#A78BFA" />
          <path d="M200 92 Q250 92 284 100 L288 138" fill="none" stroke="url(#trim)" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="282" y="136" width="12" height="18" rx="3" fill="#A78BFA" filter="url(#glow)" />
        </svg>
      </div>

      {/* Floating info cards */}
      <FloatingCard className="top-[10%] left-0 animate-float-slow sm:left-[-2%]">
        <p className="text-[10px] tracking-widest text-muted uppercase sm:text-xs">Physics · Lesson 3</p>
        <p className="mt-1 font-display text-base font-semibold text-snow sm:text-lg">
          E = mc<sup>2</sup>
        </p>
      </FloatingCard>

      <FloatingCard className="top-[56%] right-0 animate-float sm:top-[40%] [animation-delay:-2s] sm:right-[-4%]">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <path d="m5 12 4.5 4.5L19 7" />
            </svg>
          </span>
          <p className="text-xs font-medium text-snow sm:text-sm">Lesson ready</p>
        </div>
      </FloatingCard>

      <FloatingCard className="bottom-[12%] left-[2%] w-40 animate-float-slow [animation-delay:-4s] sm:w-48">
        <div className="flex items-center justify-between text-[10px] text-muted sm:text-xs">
          <span>Memory strength</span>
          <span className="text-lavender">92%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-primary to-lavender" />
        </div>
      </FloatingCard>
    </div>
  );
}

function FloatingCard({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`absolute rounded-2xl border border-white/10 bg-navy/70 px-3 py-2.5 shadow-[0_8px_32px_-8px_rgb(0_0_0/0.6)] backdrop-blur-md sm:px-4 sm:py-3 ${className}`}
    >
      {children}
    </div>
  );
}
