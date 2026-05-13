import { Container } from '@/components/ui/Container';
import { RevealSection } from '@/components/ui/RevealSection';
import { TRUSTED_COMMUNITIES } from '@/constants';

export function TrustedCommunities() {
  return (
    <RevealSection className="py-14">
      <Container>
        <p className="text-center text-[0.62rem] font-medium uppercase tracking-[0.32em] text-[#8FAF99]/70">
          {TRUSTED_COMMUNITIES.join(' · ')}
        </p>
      </Container>
    </RevealSection>
  );
}
