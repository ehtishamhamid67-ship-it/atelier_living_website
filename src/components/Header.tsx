import React, { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  bagCount: number;
  onOpenSearch: () => void;
  onOpenBag: () => void;
  onOpenConsultation: (defaultService?: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'Our Philosophy', href: '#philosophy' },
  { label: 'Interior Services', href: '#services' },
  { label: 'Journal', href: '#journal' },
];

export const Header: React.FC<HeaderProps> = ({
  bagCount,
  onOpenSearch,
  onOpenBag,
  onOpenConsultation,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 border-b border-[#D5D0C8]/80 ${
          scrolled ? 'bg-[#FFFFFF]/95 backdrop-blur-md' : 'bg-[#F7F5F0]'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-[70px] lg:h-[88px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-element typographic wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="font-serif text-[1.35rem] sm:text-[1.5rem] lg:text-[1.65rem] font-medium tracking-[0.14em] uppercase text-[#1D1D1B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#292824]"
          >
            Atelier Living
          </a>

          {/* Zone 2: Concise single-line text links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 text-[14px] font-medium text-[#292824]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="relative py-1 whitespace-nowrap shrink-0 text-[#292824]/85 hover:text-[#1D1D1B] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-[#292824] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#292824]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Minimal utility icons + Primary Action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search pieces and articles"
              className="w-10 h-10 flex items-center justify-center text-[#292824] hover:text-[#1D1D1B] hover:bg-[#EEEAE2] rounded-[3px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open selection bag (${bagCount} items)`}
              className="relative w-10 h-10 flex items-center justify-center text-[#292824] hover:text-[#1D1D1B] hover:bg-[#EEEAE2] rounded-[3px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
              {bagCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-[16px] px-1 bg-[#292824] text-[#F7F5F0] text-[10px] font-medium tabular-nums rounded-full flex items-center justify-center leading-none">
                  {bagCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenConsultation('Interior Consultation')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#292824] text-[#FFFFFF] text-[13px] font-medium tracking-[0.04em] rounded-[3px] hover:bg-[#1D1D1B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
            >
              Book a Consultation
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden w-11 h-11 flex items-center justify-center text-[#292824] hover:bg-[#EEEAE2] rounded-[3px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-[#1D1D1B]/45 backdrop-blur-[2px]"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 bottom-0 w-full max-w-[360px] bg-[#F7F5F0] border-l border-[#D5D0C8] flex flex-col justify-between p-6 transition-transform duration-200 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#D5D0C8]">
              <span className="font-serif text-lg tracking-[0.14em] uppercase text-[#1D1D1B]">
                Atelier Living
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 flex items-center justify-center text-[#292824] hover:bg-[#EEEAE2] rounded-[3px] focus-visible:outline-2 focus-visible:outline-[#292824]"
              >
                <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile Links" className="mt-8 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="py-3.5 font-serif text-[1.65rem] text-[#292824] hover:text-[#1D1D1B] border-b border-[#D5D0C8]/50 transition-colors focus-visible:outline-2 focus-visible:outline-[#292824]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#D5D0C8] space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConsultation('Interior Consultation');
              }}
              className="w-full py-3.5 px-6 bg-[#292824] text-[#FFFFFF] text-sm font-medium tracking-[0.04em] rounded-[3px] hover:bg-[#1D1D1B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
            >
              Book a Consultation
            </button>
            <p className="text-xs text-[#777968] text-center">
              Thoughtful design. Timeless living.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
};
