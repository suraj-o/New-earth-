import { Container } from '@/components/ui/Container';
import { RevealSection } from '@/components/ui/RevealSection';
import { CONTENT } from '@/constants';

export function Testimonial() {
  return (
    <RevealSection className="bg-[#EDE8DE] py-32">
      <Container className="max-w-[860px] text-center">
        <blockquote className="font-serif text-[1.65rem] font-medium italic leading-[1.35] tracking-tight text-[#1C1C1A] md:text-[2.15rem] md:leading-[1.32]">
          {CONTENT.testimonial.quote}
        </blockquote>
        <div className="mt-10 text-[0.8rem] text-[#1C1C1A]/58">
          <p className="font-medium text-[#1C1C1A]/75">{CONTENT.testimonial.name}</p>
          <p className="mt-1">{CONTENT.testimonial.role}</p>
        </div>
      </Container>
    </RevealSection>
  );
}
