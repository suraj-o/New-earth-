import { useState, useEffect } from 'react';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import MenuOpenRaw from '@/assets/icons/MenuOpen.svg?raw';
import MenuCloseRaw from '@/assets/icons/MenuClose.svg?raw';
import { NAV_LINKS, CONTENT } from '@/constants';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 outline-none ring-0 transition-[background-color,backdrop-filter,-webkit-backdrop-filter] duration-300 ease-out ${
          isScrolled || isMenuOpen
            ? 'border-b-0 bg-[#F7F4EE]/93 backdrop-blur-md backdrop-saturate-150 [box-shadow:none]'
            : 'border-b-0 bg-transparent shadow-none backdrop-blur-none backdrop-saturate-100 [box-shadow:none]'
        }`}
      >
        <Container className="relative z-10 flex h-[72px] items-center justify-between gap-4">
          <a href="#top" className="font-serif text-[1.75rem] font-medium leading-none tracking-[-0.02em] text-[#1C1C1A]" aria-label="New Earth home">
            {CONTENT.brand}
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-10 text-[0.875rem] text-[#1C1C1A]/88">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <a className="transition-colors hover:text-[#1D6B52]" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <button type="button" className="h-9 rounded-[3px] border border-[#1C1C1A]/35 bg-transparent px-4 text-[0.75rem] font-medium tracking-[0.02em] text-[#1C1C1A] transition-colors hover:border-[#1D6B52] hover:text-[#1D6B52]">
              {CONTENT.ctaJoinContributor}
            </button>
            <button type="button" className="h-9 rounded-[3px] border border-[#1C1C1A]/35 bg-transparent px-4 text-[0.75rem] font-medium tracking-[0.02em] text-[#1C1C1A] transition-colors hover:border-[#1D6B52] hover:text-[#1D6B52]">
              {CONTENT.ctaApplyCommunity}
            </button>
          </div>

          <button
            type="button"
            className="relative z-50 flex h-10 w-10 items-center justify-center rounded-md text-[#1C1C1A] md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            <Icon svgRaw={isMenuOpen ? MenuCloseRaw : MenuOpenRaw} />
          </button>
        </Container>
      </header>

      <div className={`fixed inset-0 z-40 bg-[#F7F4EE] pt-24 px-6 transition-all duration-500 ease-in-out md:hidden ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <nav className="flex flex-col gap-8">
          <ul className="flex flex-col gap-6 text-[1.25rem] font-medium text-[#1C1C1A]">
            {NAV_LINKS.map(link => (
              <li key={link.label}>
                <a onClick={() => setIsMenuOpen(false)} className="block py-2" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <button type="button" className="flex h-12 w-full items-center justify-center rounded-[3px] border border-[#1C1C1A]/35 bg-transparent text-[0.875rem] font-medium text-[#1C1C1A]">
              {CONTENT.ctaJoinContributor}
            </button>
            <button type="button" className="flex h-12 w-full items-center justify-center rounded-[3px] border border-[#1C1C1A]/35 bg-[#F7F4EE] text-[0.875rem] font-medium text-[#1C1C1A] shadow-sm">
              {CONTENT.ctaApplyCommunity}
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
