import { CONTENT, FOOTER_LINKS } from '@/constants';
import { Icon } from '@/components/ui/Icon';
import ArrowRightRaw from '@/assets/icons/ArrowRight.svg?raw';

function FooterLinkColumn({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <p className="mb-6 text-[10px] uppercase tracking-[0.32em]" style={{ color: '#8FAF99' }}>
        {title}
      </p>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} className="text-[14px] transition-colors hover:text-[#F7F4EE]" style={{ color: 'rgba(247, 244, 238, 0.78)' }}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer data-testid="site-footer" className="px-6 pt-24 pb-10 md:px-10" style={{ background: '#1C1C1A', color: '#F7F4EE' }}>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 border-b pb-20 md:grid-cols-2 md:gap-24" style={{ borderColor: 'rgba(247, 244, 238, 0.12)' }}>
          <div>
            <p className="font-serif text-[32px] leading-[1.1] md:text-[40px]" style={{ color: '#F7F4EE' }}>
              {CONTENT.footer.headline}
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed" style={{ color: 'rgba(247, 244, 238, 0.65)' }}>
              {CONTENT.footer.body}
            </p>
          </div>
          <form className="flex items-end gap-4">
            <div className="flex-1">
              <label htmlFor="ne-email" className="mb-3 block text-[10px] uppercase tracking-[0.32em]" style={{ color: 'rgba(247, 244, 238, 0.55)' }}>
                {CONTENT.footer.emailLabel}
              </label>
              <input
                id="ne-email"
                placeholder={CONTENT.footer.emailPlaceholder}
                data-testid="footer-newsletter-input"
                className="w-full bg-transparent border-0 border-b border-[#F7F4EE]/25 p-0 py-2 text-[#F7F4EE] text-[15px] focus:outline-none focus:ring-0 focus:border-[#8FAF99] placeholder:text-[#F7F4EE]/30 transition-colors shadow-none rounded-none"
                required
                type="email"
                spellCheck={false}
                autoComplete="email"
              />
            </div>
            <button type="submit" data-testid="footer-newsletter-submit" className="flex items-center gap-2 pb-2 text-[13px] tracking-wide" style={{ color: '#F7F4EE' }}>
              {CONTENT.footer.subscribeText} <Icon svgRaw={ArrowRightRaw} />
            </button>
          </form>
        </div>
        <div className="grid grid-cols-2 gap-12 pt-20 md:grid-cols-5 md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <p className="font-serif text-[26px] leading-none" style={{ color: '#F7F4EE' }}>{CONTENT.brand}</p>
            <p className="mt-4 max-w-[220px] text-[13px] leading-relaxed" style={{ color: 'rgba(247, 244, 238, 0.55)' }}>
              {CONTENT.footer.subbrand}
            </p>
          </div>
          <FooterLinkColumn title="About" links={FOOTER_LINKS.about} />
          <FooterLinkColumn title="Communities" links={FOOTER_LINKS.communities} />
          <FooterLinkColumn title="Contributors" links={FOOTER_LINKS.contributors} />
          <FooterLinkColumn title="Contact" links={FOOTER_LINKS.contact} />
        </div>
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t pt-8 md:flex-row md:items-center" style={{ borderColor: 'rgba(247, 244, 238, 0.12)' }}>
          <p className="text-[12px]" style={{ color: 'rgba(247, 244, 238, 0.5)' }}>{CONTENT.footer.copyright}</p>
          <p className="font-serif text-[15px] italic" style={{ color: 'rgba(247, 244, 238, 0.6)' }}>{CONTENT.footer.subbrand}</p>
        </div>
      </div>
    </footer>
  );
}
