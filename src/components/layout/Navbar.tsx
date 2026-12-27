import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { MuhabEmblemImage } from '../common/MuhabLogo';
import { Menu, Globe } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface NavbarProps {
  onOpenContact?: () => void;
  onOpenMenu?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact, onOpenMenu }) => {
  const { language, toggleLanguage } = useLanguage();
  const isAr = language === 'ar';
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('#ecosystem');

  useEffect(() => {
    let lastScrolled = false;
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      if (scrolled !== lastScrolled) {
        lastScrolled = scrolled;
        setIsScrolled(scrolled);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: isAr ? 'المنظومة' : 'Ecosystem', href: '#ecosystem' },
    { label: isAr ? 'المواقع المخصصة' : 'Custom Studio', href: '#custom-studio' },
    { label: isAr ? 'الباقات' : 'Pricing', href: '#pricing' },
    { label: isAr ? 'تواصل معنا' : 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const sectionIds = ['ecosystem', 'custom-studio', 'pricing', 'contact'];
    const handleScrollSpy = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(`#${id}`);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    try {
      audioSynth.playHoverBlip();
    } catch {}

    const targetEl = document.querySelector(href) as HTMLElement | null;
    if (targetEl) {
      const headerOffset = 72;
      const targetTop = Math.max(0, targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset);

      window.scrollTo({ top: targetTop, behavior: 'smooth' });

      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, opts: { duration: number; force: boolean }) => void } }).__lenis;
      if (lenis && typeof lenis.scrollTo === 'function') {
        try {
          lenis.scrollTo(targetTop, { duration: 0.8, force: true });
        } catch {}
      }

      try {
        window.history.pushState(null, '', href);
      } catch {}
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      audioSynth.playHoverBlip();
    } catch {}
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number, opts: { duration: number }) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-[68px] transition-colors duration-200 border-b ${
        isScrolled
          ? 'bg-[#060A14]/95 border-white/[0.1] backdrop-blur-md'
          : 'bg-[#060A14]/85 border-white/[0.06] backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Clean Brand Wordmark */}
        <a
          href="#hero"
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060A14] rounded-lg"
        >
          <div className="w-8 h-8 rounded-lg bg-[#0B1120] border border-white/[0.1] flex items-center justify-center p-1 overflow-hidden">
            <MuhabEmblemImage size={22} />
          </div>
          <span className="font-bold text-[#F8FAFC] text-base tracking-[0.14em] leading-none">
            MUHAB
          </span>
        </a>

        {/* Desktop Single-Line Navigation */}
        <nav role="navigation" aria-label="Main Navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7 m-0 p-0 list-none">
            {navItems.map((item) => {
              const isActive = activeNav === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      handleNavClick(e, item.href);
                      setActiveNav(item.href);
                    }}
                    className={`relative py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] rounded ${
                      isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`block absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#E5D3B3] transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-transparent hover:bg-white/[0.04] border border-white/[0.1] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer whitespace-nowrap"
            aria-label="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-[#E5D3B3]" />
            <span>{isAr ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenContact?.()}
            className="inline-flex items-center justify-center rounded-lg bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14] font-bold text-xs py-2 px-4 transition-colors cursor-pointer whitespace-nowrap active:scale-[0.98]"
          >
            {isAr ? 'اطلب التفعيل' : 'Activate Now'}
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="min-h-[44px] min-w-[44px] px-3 rounded-lg text-xs font-medium bg-[#0B1120] border border-white/[0.1] text-[#E5D3B3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
            aria-label="Switch Language"
          >
            {isAr ? 'EN' : 'عربي'}
          </button>
          <button
            type="button"
            onClick={() => onOpenMenu?.()}
            className="w-[44px] h-[44px] rounded-lg bg-[#0B1120] border border-white/[0.1] text-[#F8FAFC] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
