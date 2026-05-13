import { useState, useEffect } from 'react';
import { HERO_WORDS, CONTENT, GRAIN_TEXTURE_URL } from '@/constants';
import { Icon } from '@/components/ui/Icon';
import ChevronDownRaw from '@/assets/icons/ChevronDown.svg?raw';

function HeroGrainLayer() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 bg-[#F7F4EE]"
      aria-hidden
      style={{
        backgroundImage: GRAIN_TEXTURE_URL,
        backgroundSize: 'clamp(560px, 92vw, 980px) clamp(560px, 92vw, 980px)',
        backgroundRepeat: 'repeat',
        backgroundPosition: '0 0',
        mixBlendMode: 'multiply',
        opacity: 0.38,
      }}
    />
  );
}

export function Hero() {
  const [activeWord, setActiveWord] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveWord((prev) => (prev + 1) % HERO_WORDS.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="top" className="relative z-10 flex min-h-dvh flex-col overflow-x-hidden bg-[#F7F4EE]">
      <div className="pointer-events-none absolute inset-0 z-0">
        <HeroGrainLayer />
      </div>
      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-4 pb-24 pt-[72px] text-center">
        <div className="flex w-full max-w-[1000px] flex-col items-center">
          <p className="mb-9 text-[0.62rem] font-medium uppercase tracking-[0.38em] text-[#8FAF99]">
            {CONTENT.hero.kicker}
          </p>
          <h1 className="w-full font-serif text-[3.25rem] font-medium leading-[1.15] tracking-[-0.025em] text-[#1C1C1A] sm:text-[5rem] md:text-[5.25rem] md:leading-[1.1]">
            <span className="block">{CONTENT.hero.headlinePre}</span>
            <span key={activeWord} className="block text-[#1D6B52] italic animate-word min-h-[1.2em]">
              {HERO_WORDS[activeWord]}
            </span>
            <span className="block">{CONTENT.hero.headlinePost}</span>
          </h1>
          <p className="mt-12 max-w-xl text-[1.1rem] leading-relaxed text-[#1C1C1A]/65 md:text-[1.25rem]">
            {CONTENT.hero.subheadline}
          </p>
          <div className="mt-14 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <button type="button" className="h-12 min-w-[240px] rounded-[3px] border border-[#1D6B52] bg-[#1D6B52] px-8 text-[0.8rem] font-medium tracking-[0.02em] text-[#F7F4EE] transition-all hover:bg-[#165843] hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
              {CONTENT.hero.ctaPrimary}
            </button>
            <button type="button" className="h-12 min-w-[240px] rounded-[3px] border border-[#1C1C1A]/45 bg-transparent px-8 text-[0.8rem] font-medium tracking-[0.02em] text-[#1C1C1A] transition-all hover:border-[#1D6B52] hover:text-[#1D6B52] hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
              {CONTENT.hero.ctaSecondary}
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[0.55rem] font-medium uppercase tracking-[0.34em] text-[#8FAF99] animate-scroll">
        <span>{CONTENT.hero.scrollText}</span>
        <Icon className="text-[#8FAF99]" aria-hidden svgRaw={ChevronDownRaw} />
      </div>
    </section>
  );
}
