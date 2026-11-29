import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Lang } from '../data/content';
import { TRUST_INFO } from '../data/content';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onDonateClick: () => void;
}

export function Navbar({ lang, onChangeLang, onDonateClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: { mr: 'संस्था परिचय', en: 'About Us' } },
    { href: '#initiatives', label: { mr: 'कार्यप्रकल्प', en: 'Initiatives' } },
    { href: '#impact', label: { mr: 'प्रभाव व सन्मान', en: 'Impact' } },
    { href: '#gallery', label: { mr: 'छायाचित्र दालन', en: 'Gallery' } },
    { href: '#contact', label: { mr: 'संपर्क', en: 'Contact' } },
  ];

  return (
    <>
      {/* Operational Institutional Ribbon (non-sticky so mobile sticky height stays well under 15%) */}
      <div className="bg-[#4F1419] text-[#F2EDE4] border-b border-[#6B1D24] no-print">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-[52px] sm:min-h-[60px] py-1.5 flex items-center justify-between gap-3 text-xs">
          <a
            href="#top"
            className="flex items-center gap-2.5 sm:gap-3.5 flex-1 sm:flex-initial min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EDE4]"
            aria-label={TRUST_INFO.fullName[lang]}
          >
            <img
              src="/assets/logo.svg"
              alt={TRUST_INFO.fullName[lang]}
              className="h-8 sm:h-10 w-auto object-contain shrink-0"
            />
            <span className="sm:hidden flex-1 min-w-0 overflow-hidden">
              <span className="animate-mobile-marquee font-editorial text-base font-semibold tracking-tight text-[#F2EDE4] whitespace-nowrap">
                <span className="pr-8">{TRUST_INFO.shortName[lang]}</span>
                <span className="pr-8" aria-hidden="true">
                  {TRUST_INFO.shortName[lang]}
                </span>
              </span>
            </span>
            <span className="hidden sm:inline font-editorial text-xl font-semibold tracking-tight text-[#F2EDE4] whitespace-nowrap">
              {TRUST_INFO.shortName[lang]}
            </span>
          </a>

          <div
            className="flex items-center bg-[#3B0E12] p-0.5 rounded-md border border-white/15 shrink-0"
            role="group"
            aria-label={lang === 'mr' ? 'भाषा निवडा' : 'Select language'}
          >
            <button
              type="button"
              onClick={() => onChangeLang('mr')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'mr'
                  ? 'bg-[#FAF8F4] text-[#4F1419]'
                  : 'text-[#F2EDE4]/80 hover:text-white'
              }`}
            >
              मराठी
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#FAF8F4] text-[#4F1419]'
                  : 'text-[#F2EDE4]/80 hover:text-white'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Bar (56px mobile / 64px desktop) */}
      <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-stone-200 no-print">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-8">
          {/* Mobile Hamburger Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden min-w-[44px] min-h-[44px] px-3 flex items-center justify-center gap-2 text-stone-800 hover:text-stone-900 rounded-md border border-stone-200 bg-white cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={lang === 'mr' ? 'मेनू उघडा' : 'Toggle menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span className="text-xs font-medium">{lang === 'mr' ? 'मेनू' : 'Menu'}</span>
          </button>

          {/* Concise single-line nav links (Desktop) */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-700"
            aria-label={lang === 'mr' ? 'मुख्य विभाग' : 'Primary Navigation'}
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 hover:text-[#6B1D24] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#6B1D24] hover:after:w-full after:transition-all after:duration-200"
              >
                {item.label[lang]}
              </a>
            ))}
          </nav>

          {/* Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDonateClick();
              }}
              className="px-4 min-h-[40px] sm:min-h-[38px] text-xs sm:text-sm font-medium text-white bg-[#6B1D24] hover:bg-[#4F1419] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D24]"
            >
              {lang === 'mr' ? 'सेवेत सहभागी व्हा' : 'Support Our Mission'}
            </button>
          </div>
        </div>

        {/* Mobile Touch Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-[#FAF8F4] border-b border-stone-200 px-4 py-4 space-y-1.5 shadow-sm">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center min-h-[44px] px-3 text-base font-medium text-stone-800 hover:bg-[#F2EDE4] rounded-md"
              >
                {item.label[lang]}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-stone-200 flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-stone-500">
                {lang === 'mr' ? 'भाषा बदला:' : 'Language:'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onChangeLang('mr');
                    setMobileOpen(false);
                  }}
                  className={`min-h-[40px] px-3.5 text-xs font-semibold rounded-md border cursor-pointer ${
                    lang === 'mr'
                      ? 'bg-[#6B1D24] text-white border-[#6B1D24]'
                      : 'bg-white text-stone-800 border-stone-300'
                  }`}
                >
                  मराठी
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onChangeLang('en');
                    setMobileOpen(false);
                  }}
                  className={`min-h-[40px] px-3.5 text-xs font-semibold rounded-md border cursor-pointer ${
                    lang === 'en'
                      ? 'bg-[#6B1D24] text-white border-[#6B1D24]'
                      : 'bg-white text-stone-800 border-stone-300'
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
