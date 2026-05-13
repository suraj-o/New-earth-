import { PATHS, CONTENT } from '@/constants';
import SproutRaw from '@/assets/icons/Sprout.svg?raw';
import HandHeartRaw from '@/assets/icons/HandHeart.svg?raw';
import { PathCard } from './PathCard';

export function TwoPaths() {
  return (
    <section id="how-it-works" data-testid="two-paths-section" className="py-32 md:py-40 px-6 md:px-10" style={{ background: '#F7F4EE' }}>
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16 reveal in">
          <p className="uppercase text-[11px] tracking-[0.32em] mb-6" style={{ color: '#1D6B52' }}>
            {CONTENT.twoPaths.kicker}
          </p>
          <h2 className="font-serif text-[36px] md:text-[52px] leading-[1.05] tracking-[-0.01em]" style={{ color: '#1C1C1A' }}>
            {CONTENT.twoPaths.headline}
          </h2>
        </div>
        <div className="grid items-stretch gap-6 md:grid-cols-2 md:gap-8">
          <PathCard
            id="communities"
            testId="communities"
            kicker={PATHS.visionaries.kicker}
            headline={PATHS.visionaries.headline}
            ctaText={PATHS.visionaries.cta}
            steps={PATHS.visionaries.steps}
            iconRaw={SproutRaw}
            theme={{
              bg: 'rgba(143, 175, 153, 0.16)',
              border: 'rgba(143, 175, 153, 0.55)',
              kicker: '#1C1C1A99',
            }}
          />
          <PathCard
            id="contributors"
            testId="contributors"
            kicker={PATHS.contributors.kicker}
            headline={PATHS.contributors.headline}
            ctaText={PATHS.contributors.cta}
            steps={PATHS.contributors.steps}
            iconRaw={HandHeartRaw}
            theme={{
              bg: 'rgba(201, 192, 174, 0.28)',
              border: 'rgba(201, 192, 174, 0.7)',
              kicker: '#1C1C1A99',
            }}
          />
        </div>
      </div>
    </section>
  );
}
