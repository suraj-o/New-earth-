import { CONTENT } from '@/constants';

interface CommunityCardProps {
  index: string;
  badge: string;
  name: string;
  meta: string;
  description: string;
  tag: string;
}

export function CommunityCard({ index, badge, name, meta, description, tag }: CommunityCardProps) {
  return (
    <article className="rounded-[4px] border border-[#8FAF99]/45 bg-[#F7F4EE] p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1D6B52]">
      <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#8FAF99]">
        {index} · {badge}
      </p>
      <h3 className="mt-4 font-serif text-2xl font-medium tracking-tight">{name}</h3>
      <p className="mt-2 text-[0.8rem] text-[#1C1C1A]/62">{meta}</p>
      <p className="mt-5 text-[0.92rem] leading-relaxed text-[#1C1C1A]/78">{description}</p>
      <div className="mt-8 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-[#8FAF99]/25 pt-6">
        <span className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#8FAF99]">
          {tag}
        </span>
        <a href="#" className="text-[0.875rem] font-medium text-[#1D6B52] underline-offset-4 hover:underline">
          {CONTENT.featured.learnMore}
        </a>
      </div>
    </article>
  );
}
