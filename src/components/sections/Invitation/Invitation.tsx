import { Container } from '@/components/ui/Container';
import { RevealSection } from '@/components/ui/RevealSection';
import { SectionKicker } from '@/components/ui/SectionKicker';
import { CONTENT } from '@/constants';

export function Invitation() {
  return (
    <RevealSection className="bg-[#1C1C1A] py-32 text-[#F7F4EE]">
      <Container className="max-w-[720px] text-center">
        <SectionKicker className="!mb-5 !text-[#C9C0AE]/70">
          {CONTENT.invitation.kicker}
        </SectionKicker>
        <h2 className="font-serif text-[2.75rem] font-medium leading-tight tracking-[-0.02em] md:text-[3.25rem]">
          {CONTENT.invitation.headline}
        </h2>
        <p className="mx-auto mt-8 max-w-lg text-[1.05rem] leading-relaxed text-[#F7F4EE]/75">
          {CONTENT.invitation.body}
        </p>
        <div className="mt-11 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <button
            type="button"
            className="h-12 min-w-[220px] rounded-[3px] border border-[#F7F4EE] bg-[#F7F4EE] px-6 text-[0.8rem] font-medium tracking-[0.02em] text-[#1C1C1A] transition-colors hover:bg-[#EDE8DE]"
          >
            {CONTENT.ctaApplyCommunity}
          </button>
          <button
            type="button"
            className="h-12 min-w-[220px] rounded-[3px] border border-[#8FAF99]/80 bg-transparent px-6 text-[0.8rem] font-medium tracking-[0.02em] text-[#F7F4EE] transition-colors hover:border-[#F7F4EE]"
          >
            {CONTENT.ctaJoinContributor}
          </button>
        </div>
        <p className="mt-12 text-[0.62rem] font-medium uppercase tracking-[0.28em] text-[#C9C0AE]">
          {CONTENT.invitation.tags}
        </p>
      </Container>
    </RevealSection>
  );
}
