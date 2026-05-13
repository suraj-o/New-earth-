import { Container } from '@/components/ui/Container';
import { RevealSection } from '@/components/ui/RevealSection';
import { SectionKicker } from '@/components/ui/SectionKicker';
import { FEATURED_COMMUNITIES, CONTENT } from '@/constants';
import { CommunityCard } from './CommunityCard';

export function FeaturedCommunities() {
  return (
    <RevealSection id="communities" className="py-32">
      <Container>
        <SectionKicker>{CONTENT.featured.kicker}</SectionKicker>
        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="font-serif text-[2.35rem] font-medium tracking-[-0.02em] md:text-[2.65rem]">
            {CONTENT.featured.headline}
          </h2>
          <a
            href="#"
            className="shrink-0 text-[0.875rem] font-medium text-[#1D6B52] underline-offset-4 hover:underline"
          >
            {CONTENT.featured.linkText}
          </a>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {FEATURED_COMMUNITIES.map((c) => (
            <CommunityCard key={c.name} {...c} />
          ))}
        </div>
      </Container>
    </RevealSection>
  );
}
