import { Container } from '@/components/ui/Container';
import { RevealSection } from '@/components/ui/RevealSection';
import { SectionKicker } from '@/components/ui/SectionKicker';
import { CONTENT } from '@/constants';
import { MeetingGround } from './MeetingGround';

export function About() {
  return (
    <RevealSection id="about" className="py-32">
      <Container className="grid gap-16 md:grid-cols-2 md:items-start md:gap-20">
        <div>
          <SectionKicker>{CONTENT.about.kicker}</SectionKicker>
          <h2 className="font-serif text-[2.35rem] font-medium leading-[1.12] tracking-[-0.02em] md:text-[2.65rem]">
            {CONTENT.about.headline}
          </h2>
          <div className="mt-8 space-y-5 text-[1rem] leading-[1.75] text-[#1C1C1A]/78">
            <p>{CONTENT.about.p1}</p>
            <p>{CONTENT.about.p2}</p>
          </div>
        </div>
        <MeetingGround />
      </Container>
    </RevealSection>
  );
}
