import { Container } from '@/components/ui/Container';
import { RevealSection } from '@/components/ui/RevealSection';
import { SectionKicker } from '@/components/ui/SectionKicker';
import { VALUES, CONTENT } from '@/constants';

export function Values() {
  return (
    <RevealSection className="py-32">
      <Container>
        <SectionKicker>{CONTENT.values.kicker}</SectionKicker>
        <h2 className="mb-14 font-serif text-[2.35rem] font-medium tracking-[-0.02em] md:text-[2.65rem]">
          {CONTENT.values.headline}
        </h2>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {VALUES.map((value) => (
            <article key={value.number}>
              <p className="font-serif text-3xl font-medium text-[#1D6B52]">{value.number}</p>
              <h3 className="mt-4 font-sans text-base font-semibold text-[#1C1C1A]">
                — {value.label}
              </h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-[#1C1C1A]/74">
                {value.text}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </RevealSection>
  );
}
