import React from 'react';

export type StageBackdropId = 'studio-mesh' | 'editorial-grid' | 'alpine-dusk' | 'app-surface';

export interface StageBackdropOption {
  id: StageBackdropId;
  label: string;
}

export const STAGE_BACKDROPS: readonly StageBackdropOption[] = [
  { id: 'studio-mesh', label: 'Studio Mesh' },
  { id: 'editorial-grid', label: 'Editorial Grid' },
  { id: 'alpine-dusk', label: 'Alpine Dusk' },
  { id: 'app-surface', label: 'App Surface' },
];

interface StageBackdropLayerProps {
  backdrop: StageBackdropId;
}

/**
 * Pure local SVG & CSS optical test scenes designed to make liquidglass.dev's
 * Snell's law rim refraction, curvature, and RGB chromatic dispersion unmistakably visible.
 */
export const StageBackdropLayer: React.FC<StageBackdropLayerProps> = ({ backdrop }) => {
  if (backdrop === 'editorial-grid') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#F3F4F7]">
        {/* Crisp architectural ruler grid */}
        <svg
          className="absolute inset-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="nb-grid-sm" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="rgba(17, 19, 24, 0.08)"
                strokeWidth="1"
              />
            </pattern>
            <pattern id="nb-grid-lg" width="120" height="120" patternUnits="userSpaceOnUse">
              <rect width="120" height="120" fill="url(#nb-grid-sm)" />
              <path
                d="M 120 0 L 0 0 0 120"
                fill="none"
                stroke="rgba(17, 19, 24, 0.18)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#nb-grid-lg)" />
        </svg>

        {/* High-contrast geometric forms specifically positioned behind the glass rim */}
        <div
          className="absolute left-[14%] top-[14%] h-44 w-44 rounded-full"
          style={{
            background: 'linear-gradient(135deg, #FF5E3A 0%, #FF2D55 100%)',
          }}
        />
        <div
          className="absolute right-[16%] top-[20%] h-52 w-52 rounded-[40px] rotate-12"
          style={{
            background: 'linear-gradient(145deg, #0A84FF 0%, #5E5CE6 100%)',
          }}
        />
        <div
          className="absolute bottom-[14%] left-[26%] h-40 w-80 rounded-full -rotate-6"
          style={{
            background: 'linear-gradient(90deg, #111318 0%, #3A3F4B 100%)',
          }}
        />
        <div
          className="absolute bottom-[20%] right-[20%] h-36 w-36 rounded-full"
          style={{
            background: 'linear-gradient(135deg, #30D158 0%, #00C7BE 100%)',
          }}
        />

        {/* Bold diagonal stripes to reveal bezel refraction bending */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between px-8 opacity-85">
          <span className="font-mono text-5xl font-bold tracking-tighter text-[#111318]">
            01
          </span>
          <span className="font-mono text-5xl font-bold tracking-tighter text-[#111318]">
            34px
          </span>
        </div>
      </div>
    );
  }

  if (backdrop === 'alpine-dusk') {
    return (
      <div
        className="relative h-full w-full overflow-hidden"
        style={{
          background:
            'linear-gradient(160deg, #0D1426 0%, #1C2D4F 36%, #5B3E6C 68%, #D97E6A 92%, #F3B98E 100%)',
        }}
      >
        {/* Warm sunlit atmospheric bands */}
        <div
          className="absolute -left-16 top-[16%] h-64 w-[70%] rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255, 179, 128, 0.52) 0%, rgba(255, 179, 128, 0) 70%)',
          }}
        />
        <div
          className="absolute -right-12 top-[34%] h-72 w-[65%] rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(102, 165, 255, 0.45) 0%, rgba(102, 165, 255, 0) 72%)',
          }}
        />

        {/* Crisp silhouetted alpine ridges for distinct edge refraction */}
        <svg
          className="absolute inset-x-0 bottom-0 h-[62%] w-full"
          viewBox="0 0 1200 420"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 240 L180 140 L340 210 L540 90 L760 200 L960 110 L1200 190 L1200 420 L0 420 Z"
            fill="rgba(22, 28, 48, 0.55)"
          />
          <path
            d="M0 300 L220 200 L420 270 L640 165 L850 260 L1050 180 L1200 245 L1200 420 L0 420 Z"
            fill="rgba(14, 18, 32, 0.82)"
          />
          <line
            x1="0"
            y1="145"
            x2="1200"
            y2="145"
            stroke="rgba(255, 255, 255, 0.16)"
            strokeWidth="1.5"
          />
          <line
            x1="0"
            y1="230"
            x2="1200"
            y2="230"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  if (backdrop === 'app-surface') {
    const mockRows = [
      { title: 'Brand Guidelines 2026.fig', meta: 'Updated 12m ago · 42 MB', color: '#0A84FF' },
      { title: 'Slightly iOS System Tokens.json', meta: 'Updated 1h ago · 128 KB', color: '#5E5CE6' },
      { title: 'iOS Navigation Flows.sketch', meta: 'Updated yesterday · 18 MB', color: '#FF5E3A' },
      { title: 'Checkout Motion Specs.mp4', meta: 'Updated 2d ago · 84 MB', color: '#30D158' },
      { title: 'Q4 Design Audit Notes.md', meta: 'Updated 4d ago · 64 KB', color: '#FF9F0A' },
      { title: 'Iconography Master Grid.svg', meta: 'Updated 6d ago · 4.2 MB', color: '#AF52DE' },
    ];

    return (
      <div className="relative flex h-full w-full flex-col bg-[#FFFFFF] p-6 text-[#111318]">
        <div className="mb-4 flex items-center justify-between border-b border-[#ECEEF2] pb-3">
          <div>
            <div className="text-base font-semibold tracking-tight text-[#111318]">
              Workspace Files
            </div>
            <div className="text-xs text-[#6B7280]">6 items · Synced across devices</div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-7 w-20 rounded-md bg-[#111318]" />
            <div className="h-7 w-7 rounded-md bg-[#E5E7EB]" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {mockRows.map((row) => (
            <div
              key={row.title}
              className="flex items-center gap-3 rounded-xl border border-[#ECEEF2] bg-[#FAFBFD] p-3"
            >
              <div
                className="h-10 w-10 shrink-0 rounded-lg"
                style={{ backgroundColor: row.color }}
              />
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-[#111318]">{row.title}</div>
                <div className="truncate text-xs text-[#6B7280]">{row.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Default: "studio-mesh" — rich multi-band optical light ribbon backdrop tailored for Light & Dark glass
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #DCE7F7 0%, #EEF2FA 42%, #F5E6DC 76%, #E5DCF5 100%)',
      }}
    >
      {/* Saturated chromatic ribbons directly behind the center so rim refraction pops */}
      <div
        className="absolute -left-20 top-[10%] h-72 w-[62%] -rotate-12 rounded-full opacity-85"
        style={{
          background: 'linear-gradient(90deg, #3B82F6 0%, #6366F1 55%, #A855F7 100%)',
          filter: 'blur(36px)',
        }}
      />
      <div
        className="absolute -right-16 bottom-[8%] h-72 w-[60%] rotate-12 rounded-full opacity-80"
        style={{
          background: 'linear-gradient(90deg, #F97316 0%, #FB7185 52%, #EC4899 100%)',
          filter: 'blur(36px)',
        }}
      />
      <div
        className="absolute left-[24%] top-[36%] h-44 w-[52%] rounded-full opacity-70"
        style={{
          background: 'linear-gradient(90deg, #14B8A6 0%, #0EA5E9 100%)',
          filter: 'blur(28px)',
        }}
      />

      {/* Fine crisp architectural curves so optical bending at the 34px glass rim is unmistakably sharp */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 900 560"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="none" stroke="rgba(255, 255, 255, 0.55)" strokeWidth="2">
          <path d="M -50 120 Q 250 40, 450 170 T 950 140" />
          <path d="M -50 220 Q 260 150, 470 270 T 950 250" />
          <path d="M -50 320 Q 270 250, 480 370 T 950 360" />
          <path d="M -50 420 Q 280 350, 490 470 T 950 460" />
        </g>
        <g fill="none" stroke="rgba(17, 19, 24, 0.12)" strokeWidth="1">
          <line x1="225" y1="0" x2="225" y2="560" />
          <line x1="450" y1="0" x2="450" y2="560" />
          <line x1="675" y1="0" x2="675" y2="560" />
          <line x1="0" y1="280" x2="900" y2="280" />
        </g>
      </svg>
    </div>
  );
};
