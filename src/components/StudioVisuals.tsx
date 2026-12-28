import React from 'react';
import type { BlogPost, CaseStudy } from '../types';

export const AuveLogo: React.FC<{
  inverted?: boolean;
  showSub?: boolean;
  size?: 'sm' | 'md' | 'xl';
}> = ({ inverted = false, showSub = false, size = 'md' }) => {
  const color = inverted ? '#FFFFFF' : '#111111';
  const sizeClass =
    size === 'xl'
      ? 'text-[clamp(3.75rem,9vw,7.25rem)] leading-[0.88] tracking-[-0.06em]'
      : size === 'sm'
      ? 'text-[1.45rem] leading-none tracking-[-0.055em]'
      : 'text-[1.8rem] leading-none tracking-[-0.06em]';

  return (
    <span
      className="inline-flex flex-col items-center select-none whitespace-nowrap shrink-0"
      style={{ color }}
    >
      <span className={`relative font-light lowercase ${sizeClass}`}>
        auv
        <span className="relative inline-block">
          e
          <svg
            aria-hidden="true"
            viewBox="0 0 24 14"
            className={
              size === 'xl'
                ? 'absolute -top-[0.06em] left-[0.08em] w-[0.55em] h-[0.32em]'
                : 'absolute -top-[0.08em] left-[0.1em] w-[0.58em] h-[0.34em]'
            }
            fill="none"
          >
            <path
              d="M3 11L19 3"
              stroke={color}
              strokeWidth={size === 'xl' ? '2.2' : '2.8'}
              strokeLinecap="round"
            />
          </svg>
        </span>
      </span>
      {showSub && (
        <span
          className={`uppercase font-medium ${
            size === 'xl'
              ? 'text-[11px] tracking-[0.34em] mt-3'
              : 'text-[7.5px] tracking-[0.26em] mt-1'
          }`}
          style={{ color: inverted ? 'rgba(255,255,255,0.72)' : 'rgba(17,17,17,0.68)' }}
        >
          BY RABIA
        </span>
      )}
    </span>
  );
};

export const ProjectVisual: React.FC<{
  theme: CaseStudy['visualTheme'];
  variant?: 'card' | 'hero' | 'compact' | 'app';
  appIndex?: number;
}> = ({ theme, variant = 'card', appIndex = 0 }) => {
  const imageMap: Partial<
    Record<
      CaseStudy['visualTheme'],
      { src: string; alt: string; className?: string; bg?: string }
    >
  > = {
    'almost-valentine': {
      src: '/assets/aistudio/Carousel_3_9c3e573b.jpg',
      alt: 'Almost Valentine — A Love Story, Almost brand identity',
      className:
        'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]',
      bg: 'bg-[#A9244B]',
    },
    soleva: {
      src: '/assets/aistudio/001_0fc11aa2.jpg',
      alt: 'Soleva — Step With Certainty shoebox packaging',
      className:
        'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]',
      bg: 'bg-[#EFEFEF]',
    },
    vorea: {
      src: '/assets/aistudio/Frame_1000012576_e9e0539a.jpg',
      alt: 'b-noir — Quiet Luxury in Motion editorial brand visual',
      className:
        'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]',
      bg: 'bg-[#EAE6DE]',
    },
    aelia: {
      src: '/assets/aistudio/1_a92f5bbc.jpg',
      alt: 'Aelia — The Fragrance Of Golden Hours visual identity',
      className:
        'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]',
      bg: 'bg-[#23140D]',
    },
    nazakat: {
      src: '/assets/aistudio/Nazakat_1_2448a4f4.jpg',
      alt: 'Nazakat Jewels luxury jewelry brand identity',
      className:
        'w-full h-full object-cover object-[50%_45%] transition-transform duration-700 group-hover:scale-[1.04]',
      bg: 'bg-[#261B14]',
    },
    ambers: {
      src: '/assets/aistudio/Frame_1000012500_135b7a1a.jpg',
      alt: "Amber's Studio golden interior brand identity",
      className:
        'w-full h-full object-cover object-[50%_46%] scale-[1.06] transition-transform duration-700 group-hover:scale-[1.1]',
      bg: 'bg-[#2B1F1B]',
    },
  };

  const photo = imageMap[theme];
  if (photo) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${photo.bg || 'bg-[#F4F4F5]'}`}>
        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          className={photo.className}
        />
      </div>
    );
  }

  if (theme === 'almost') {
    return (
      <div className="relative w-full h-full bg-[#121214] overflow-hidden flex items-center justify-center p-6 text-white">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#d81159]/10" />
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-[2px] bg-[#d81159]" />
            <span className="text-[10px] tracking-[0.28em] uppercase text-white/60">
              Edition 003
            </span>
            <span className="w-8 h-[2px] bg-[#d81159]" />
          </div>
          <div className="text-5xl sm:text-6xl font-extrabold tracking-[-0.06em] leading-none">
            almost<span className="text-[#d81159]">.</span>
          </div>
          <div className="mt-4 flex gap-2">
            <span className="w-10 h-14 bg-white text-[#111] rounded-sm flex items-end p-1.5 text-[7px] font-bold tracking-wider uppercase transition-transform duration-500 group-hover:-translate-y-1">
              XS/M
            </span>
            <span className="w-10 h-14 bg-[#d81159] text-white rounded-sm flex items-end p-1.5 text-[7px] font-bold tracking-wider uppercase transition-transform duration-500 group-hover:translate-y-1">
              DROP
            </span>
            <span className="w-10 h-14 border border-white/30 text-white rounded-sm flex items-end p-1.5 text-[7px] font-bold tracking-wider uppercase">
              2026
            </span>
          </div>
        </div>
      </div>
    );
  }


  if (theme === 'herbelle') {
    return (
      <div className="relative w-full h-full bg-[#E5ECE6] overflow-hidden flex items-center justify-center p-6">
        <div className="absolute -top-10 right-6 w-36 h-36 rounded-full border border-[#1E2A22]/15" />
        <div className="relative z-10 bg-[#FAFBF9] border border-[#1E2A22]/10 shadow-lg rounded-md px-6 py-5 flex items-center gap-5 transition-transform duration-500 group-hover:scale-[1.02]">
          <div className="w-10 h-20 rounded-full bg-[#1E2A22] flex flex-col items-center justify-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DCE5DE]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#d81159]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#8A9A8F]" />
          </div>
          <div>
            <div className="text-[9px] uppercase tracking-[0.25em] text-[#4C5C51]">
              Botanical Formula
            </div>
            <div className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#1E2A22] mt-0.5">
              Herbelle
            </div>
            <div className="text-[10px] text-[#5E6E63] mt-1 font-mono tabular-nums">
              pH 5.4 · 100% Vegan
            </div>
          </div>
        </div>
      </div>
    );
  }

  // b-noir
  return (
    <div className="relative w-full h-full bg-[#09090B] overflow-hidden flex items-center justify-center p-6 text-white">
      <div className="absolute inset-6 border border-white/12 rounded-sm" />
      <div className="relative z-10 flex items-center gap-6">
        <div className="text-left">
          <div className="text-[9px] tracking-[0.3em] uppercase text-white/50">
            Accessories House
          </div>
          <div className="text-4xl sm:text-5xl font-bold tracking-[-0.06em] mt-1">
            b<span className="text-[#d81159]">—</span>noir
          </div>
          <div className="text-[10px] text-white/60 mt-2">Digital Flagship · Identity</div>
        </div>
      </div>
    </div>
  );
};

export const BlogVisual: React.FC<{ pattern: BlogPost['visualPattern'] }> = ({ pattern }) => {
  const configs: Record<
    BlogPost['visualPattern'],
    { bg: string; label: string; accent: React.ReactNode }
  > = {
    studio: {
      bg: 'bg-[#F1F1F3]',
      label: '01 / Studio Notes',
      accent: (
        <div className="flex items-end gap-2">
          <div className="w-8 h-16 bg-[#111111] rounded-xs" />
          <div className="w-8 h-24 bg-[#d81159] rounded-xs" />
          <div className="w-8 h-12 bg-[#D4D4D8] rounded-xs" />
        </div>
      ),
    },
    pricing: {
      bg: 'bg-[#161618] text-white',
      label: '02 / Value System',
      accent: (
        <div className="relative flex items-center justify-center">
          <div className="w-20 h-20 rounded-full border-2 border-[#d81159] flex items-center justify-center text-xs font-mono">
            VALUE
          </div>
          <div className="w-12 h-12 rounded-full bg-white/15 -ml-5 backdrop-blur-sm" />
        </div>
      ),
    },
    business: {
      bg: 'bg-[#F8EBF0]',
      label: '03 / Decisions',
      accent: (
        <div className="grid grid-cols-3 gap-2">
          <span className="w-6 h-6 bg-[#111111] rounded-full" />
          <span className="w-6 h-6 bg-[#d81159] rounded-sm" />
          <span className="w-6 h-6 border-2 border-[#111111] rounded-full" />
          <span className="w-6 h-6 bg-[#111111]/20 rounded-sm" />
          <span className="w-6 h-6 bg-[#111111] rounded-full" />
          <span className="w-6 h-6 bg-[#d81159]/30 rounded-full" />
        </div>
      ),
    },
    taste: {
      bg: 'bg-[#ECEAE5]',
      label: '04 / Curation',
      accent: (
        <div className="flex items-center -space-x-3">
          <div className="w-14 h-20 bg-white border border-black/15 shadow-sm -rotate-6" />
          <div className="w-14 h-20 bg-[#111111] shadow-md rotate-3 flex items-center justify-center">
            <span className="w-3 h-3 rounded-full bg-[#d81159]" />
          </div>
          <div className="w-14 h-20 bg-[#D4D4D8] rotate-12" />
        </div>
      ),
    },
    ai: {
      bg: 'bg-[#F2F2F4]',
      label: '05 / Frameworks',
      accent: (
        <div className="w-40 space-y-2">
          <div className="h-2.5 bg-[#111111] rounded-full w-4/5" />
          <div className="h-2.5 bg-[#d81159] rounded-full w-1/2" />
          <div className="h-2.5 bg-[#111111]/20 rounded-full w-full" />
        </div>
      ),
    },
    auve: {
      bg: 'bg-[#111111] text-white',
      label: '06 / Manifesto',
      accent: <AuveLogo inverted size="md" />,
    },
  };

  const c = configs[pattern];

  return (
    <div className={`relative w-full h-full ${c.bg} p-6 flex flex-col justify-between overflow-hidden`}>
      <div className="flex justify-end">
        <span className="text-[10px] font-mono opacity-55 tracking-wide">{c.label}</span>
      </div>
      <div className="flex items-center justify-center pb-8">{c.accent}</div>
    </div>
  );
};

export const ServiceVisual: React.FC<{
  type: 'brand' | 'uiux' | 'social';
  focusLabel?: string;
}> = ({ type, focusLabel }) => {
  if (type === 'brand') {
    return (
      <div className="relative w-full h-full bg-[#F2F2F3] p-6 flex items-center justify-center overflow-hidden">
        <div className="relative w-full max-w-[260px] h-48">
          <div className="absolute left-0 bottom-3 w-36 h-40 bg-white border border-black/10 rounded-lg shadow-sm -rotate-6 p-4 flex flex-col justify-between transition-transform duration-500 group-hover:-rotate-12">
            <span className="text-[9px] font-mono text-[#666]">GUIDELINES</span>
            <div className="flex gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[#111111]" />
              <span className="w-5 h-5 rounded-full bg-[#d81159]" />
              <span className="w-5 h-5 rounded-full bg-[#E4E4E7]" />
            </div>
          </div>
          <div className="absolute right-0 top-2 w-40 h-42 bg-[#111111] text-white rounded-lg shadow-xl rotate-3 p-4 flex flex-col justify-between transition-transform duration-500 group-hover:rotate-6">
            <div className="flex justify-between items-center">
              <span className="text-lg font-serif italic">Aa</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#d81159]" />
            </div>
            <div>
              <div className="text-xs font-semibold">Identity System</div>
              <div className="text-[10px] text-white/60">Logo · Type · Color</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'uiux') {
    return (
      <div className="relative w-full h-full bg-[#ECECEF] p-6 flex items-center justify-center overflow-hidden">
        <div className="relative w-full max-w-[300px] bg-white rounded-xl shadow-lg border border-black/8 overflow-hidden transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between px-3 py-2 border-b border-black/5 bg-[#FAFAFB]">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#d81159]" />
              <span className="w-2 h-2 rounded-full bg-black/15" />
              <span className="w-2 h-2 rounded-full bg-black/15" />
            </div>
            <span className="text-[9px] font-mono text-[#666] truncate max-w-[140px]">
              {focusLabel || 'Web App UI'}
            </span>
          </div>
          <div className="p-4 space-y-3">
            <div className="h-3 w-2/5 bg-[#111111] rounded-xs" />
            <div className="grid grid-cols-3 gap-2">
              <div className="h-14 bg-[#F2F2F4] rounded-md" />
              <div className="h-14 bg-[#d81159]/12 border border-[#d81159]/25 rounded-md" />
              <div className="h-14 bg-[#F2F2F4] rounded-md" />
            </div>
            <div className="space-y-1.5">
              <div className="h-2 bg-black/10 rounded-full w-full" />
              <div className="h-2 bg-black/10 rounded-full w-4/5" />
            </div>
            <div className="flex justify-end">
              <div className="px-3 py-1 bg-[#d81159] text-white text-[9px] font-semibold rounded-sm">
                Continue
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // social
  return (
    <div className="relative w-full h-full bg-[#F5F5F7] p-6 flex items-center justify-center overflow-hidden">
      <div className="grid grid-cols-3 gap-2.5 w-full max-w-[260px]">
        <div className="aspect-[4/5] bg-[#111111] rounded-md p-2.5 flex flex-col justify-between text-white transition-transform duration-500 group-hover:-translate-y-1">
          <span className="text-[7px] uppercase tracking-widest text-white/60">01</span>
          <span className="text-[10px] font-semibold leading-tight">Quiet Luxury</span>
        </div>
        <div className="aspect-[4/5] bg-[#d81159] rounded-md p-2.5 flex flex-col justify-between text-white translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
          <span className="text-[7px] uppercase tracking-widest text-white/80">02</span>
          <span className="font-serif italic text-sm leading-tight">Carousel Slide</span>
        </div>
        <div className="aspect-[4/5] bg-white border border-black/10 rounded-md p-2.5 flex flex-col justify-between text-[#111111] transition-transform duration-500 group-hover:-translate-y-1">
          <span className="text-[7px] uppercase tracking-widest text-[#666]">03</span>
          <span className="text-[10px] font-bold leading-tight">Story Kit</span>
        </div>
      </div>
    </div>
  );
};
