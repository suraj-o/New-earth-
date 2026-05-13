import { Icon } from '@/components/ui/Icon';

interface Step {
  n: string;
  title: string;
  body: string;
}

interface PathCardProps {
  id: string;
  testId: string;
  kicker: string;
  headline: string;
  ctaText: string;
  steps: readonly Step[];
  iconRaw: string;
  theme: {
    bg: string;
    border: string;
    kicker: string;
  };
}

export function PathCard({
  id,
  testId,
  kicker,
  headline,
  ctaText,
  steps,
  iconRaw,
  theme,
}: PathCardProps) {
  return (
    <article
      id={id}
      data-testid={`path-card-${testId}`}
      className="reveal in relative flex h-full flex-col p-10 md:p-14"
      style={{ background: theme.bg, border: `1px solid ${theme.border}` }}
    >
      <div className="mb-10 flex items-start justify-between">
        <div>
          <p className="mb-4 text-[11px] uppercase tracking-[0.32em]" style={{ color: theme.kicker }}>
            {kicker}
          </p>
          <h3 className="font-serif text-[32px] leading-[1.05] md:text-[40px]" style={{ color: '#1C1C1A' }}>
            {headline}
          </h3>
        </div>
        <div
          className="hidden h-12 w-12 items-center justify-center rounded-full sm:flex"
          style={{ border: `1px solid ${theme.border}`, color: '#1D6B52' }}
        >
          <Icon svgRaw={iconRaw} />
        </div>
      </div>
      
      <ol className="mb-10 space-y-7">
        {steps.map((step) => (
          <li key={step.n} className="grid grid-cols-[auto_1fr] items-start gap-5">
            <span className="font-serif pt-1 text-[26px] leading-none" style={{ color: '#1D6B52' }}>
              {step.n}
            </span>
            <div>
              <p className="font-serif text-[22px] leading-tight" style={{ color: '#1C1C1A' }}>
                {step.title}
              </p>
              <p className="mt-1 text-[15px] leading-[1.65]" style={{ color: '#1C1C1A99' }}>
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
      
      <button
        type="button"
        data-testid={`path-cta-${testId}`}
        className="mt-auto flex h-11 w-full items-center justify-center rounded-[3px] border border-[#1C1C1A]/35 bg-transparent px-8 text-[0.85rem] font-medium text-[#1C1C1A] transition-all hover:bg-[#1C1C1A]/5 md:w-auto"
      >
        {ctaText}
      </button>
    </article>
  );
}
