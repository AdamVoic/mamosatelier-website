import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/atelierData';
import { AtelierLogo } from './AtelierLogo';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useBodyScrollLock(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-[#30251F]/12'
            : 'bg-[#FAF7F2] border-[#30251F]/8'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-[78px] flex items-center justify-between gap-6">
          {/* Logo */}
          <a
            href="#pradzia"
            aria-label={`${BUSINESS_INFO.brandName} – grįžti į pradžią`}
            className="shrink-0 focus-visible:outline-offset-4"
          >
            <span className="hidden sm:inline-flex">
              <AtelierLogo variant="horizontal" />
            </span>
            <span className="inline-flex sm:hidden">
              <AtelierLogo variant="compact" />
            </span>
          </a>

          {/* Desktop Navigation + Primary CTA */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9 shrink-0">
            <nav aria-label="Pagrindinė navigacija" className="flex items-center gap-5 xl:gap-7">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="atelier-nav-link text-[13px] font-medium tracking-[0.04em] text-[#30251F]/85 hover:text-[#30251F] transition-colors whitespace-nowrap shrink-0 py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href={BUSINESS_INFO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#30251F] text-[#FAF7F2] hover:bg-[#3D3028] transition-colors duration-200 px-5 py-2.5 text-[12px] font-medium tracking-[0.08em] uppercase whitespace-nowrap shrink-0"
            >
              Registruotis konsultacijai
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#30251F] hover:bg-[#EFE6D9]/70 transition-colors shrink-0"
          >
            {menuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobilioji navigacija"
          className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#FAF7F2]"
        >
          <div className="h-16 px-5 flex items-center justify-between border-b border-[#30251F]/10 shrink-0">
            <a
              href="#pradzia"
              onClick={() => setMenuOpen(false)}
              aria-label={`${BUSINESS_INFO.brandName} – pradžia`}
            >
              <AtelierLogo variant="compact" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Uždaryti meniu"
              className="inline-flex items-center justify-center w-11 h-11 text-[#30251F] hover:bg-[#EFE6D9]/70 transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          <nav
            aria-label="Mobiliojo meniu nuorodos"
            className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between"
          >
            <ul className="divide-y divide-[#30251F]/10 border-b border-[#30251F]/10">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-4 font-serif text-[28px] leading-tight text-[#30251F] hover:text-[#6D5F53] transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="text-[#B69A71] text-base" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-8 space-y-4">
              <a
                href={BUSINESS_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center w-full bg-[#30251F] text-[#FAF7F2] px-6 py-4 text-[13px] font-medium tracking-[0.1em] uppercase"
              >
                Registruotis konsultacijai
              </a>

              <div className="pt-3 text-sm text-[#6D5F53] space-y-1.5">
                <p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-[#30251F] font-medium hover:underline"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
                <p>{BUSINESS_INFO.fullAddress}</p>
                <p>{BUSINESS_INFO.openingHours.fullSummary}</p>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
