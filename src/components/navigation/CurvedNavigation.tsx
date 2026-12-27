import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { NavLink } from './NavLink';
import { MuhabEmblemImage } from '../common/MuhabLogo';
import { audioSynth } from '../../utils/audioSynth';
import { 
  MapPin, 
  ArrowUpRight, 
  Globe,
  Clock,
  MessageSquare,
  ShieldCheck,
  Zap,
  X
} from 'lucide-react';


interface CurvedNavigationProps {
  isOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  onToggle?: () => void;
  onOpenContact?: () => void;
  isIntroActive?: boolean;
  isModalOpen?: boolean;
}

export const CurvedNavigation: React.FC<CurvedNavigationProps> = ({
  isOpen: controlledIsOpen,
  onClose: controlledOnClose,
  onOpenContact,
}) => {
  const { language, isRTL, toggleLanguage, t } = useLanguage();
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [saudiTime, setSaudiTime] = useState('');

  // Allow controlled or uncontrolled operation
  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  // Real-time Riyadh Clock (GMT+3)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Riyadh',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setSaudiTime(timeStr);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleClose = useCallback(() => {
    try {
      audioSynth.playHoverBlip();
    } catch {}
    if (isControlled) {
      controlledOnClose?.();
    } else {
      setInternalIsOpen(false);
    }
  }, [isControlled, controlledOnClose]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  const navItems = [
    {
      label: language === 'ar' ? 'الرئيسية' : 'Home',
      sublabel: language === 'ar' ? 'منظومة الأعمال الرقمية' : 'Digital Commerce Ecosystem',
      href: '#hero',
    },
    {
      label: language === 'ar' ? 'المنظومة' : 'Ecosystem',
      sublabel: language === 'ar' ? 'فودس، بوينت باس، تقييمي، بيجر' : 'Foodus, PointPass, Taqyeemi, Pagers',
      href: '#ecosystem',
    },
    {
      label: language === 'ar' ? 'المواقع المخصصة' : 'Custom Sites',
      sublabel: language === 'ar' ? 'معاينة حية لمشاريعنا الفاخرة' : 'Live Flagship Showcases',
      href: '#custom-studio',
    },
    {
      label: language === 'ar' ? 'الباقات والأسعار' : 'Pricing',
      sublabel: language === 'ar' ? 'عروض الإطلاق الشاملة' : 'Launch Packages & Add-ons',
      href: '#pricing',
    },
    {
      label: language === 'ar' ? 'تواصل معنا' : 'Contact',
      sublabel: language === 'ar' ? 'الأسئلة الشائعة والواتساب المباشر' : 'FAQs & Direct WhatsApp',
      href: '#contact',
    },
  ];

  const socials = [
    { name: 'LinkedIn', href: 'https://linkedin.com' },
    { name: 'X', href: 'https://x.com' },
    { name: 'Instagram', href: 'https://instagram.com' },
    { name: 'GitHub', href: 'https://github.com' },
  ];

  // Snappy 0.28s Bezier Curtain Wipe Variants (Zero lag, instantaneous response)
  const drawerVariants: Variants = {
    initial: {
      x: isRTL ? '-100%' : '100%',
    },
    enter: {
      x: '0%',
      transition: {
        duration: 0.28,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    exit: {
      x: isRTL ? '-100%' : '100%',
      transition: {
        duration: 0.18,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  // Staggered list container variants
  const navListVariants: Variants = {
    initial: {
      transition: {
        staggerChildren: 0.02,
        staggerDirection: -1,
      },
    },
    enter: {
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.04,
      },
    },
    exit: {
      transition: {
        staggerChildren: 0.01,
        staggerDirection: -1,
      },
    },
  };

  // Sub-content fade in
  const subContentVariants: Variants = {
    initial: { opacity: 0, y: 15 },
    enter: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.35,
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    exit: {
      opacity: 0,
      y: 10,
      transition: { duration: 0.15 },
    },
  };

  return (
    <>
      {/* AnimatePresence for Backdrop & Curved Drawer (Mobile drawer on small viewports) */}
      <AnimatePresence>
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
            className="fixed inset-0 z-[120]"
          >
            {/* Deep Obsidian Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleClose}
              className="fixed inset-0 bg-[#04070E]/85 backdrop-blur-sm"
            />

            {/* Editorial Navigation Drawer */}
            <motion.aside
              variants={drawerVariants}
              initial="initial"
              animate="enter"
              exit="exit"
              className={`fixed top-0 h-[100dvh] max-h-[100dvh] w-full sm:w-[460px] md:w-[540px] bg-[#060A14] text-[#F8FAFC] shadow-2xl z-[125] flex flex-col justify-between p-5 sm:p-8 overflow-y-auto overscroll-contain touch-pan-y border-white/[0.1] ${
                isRTL
                  ? 'left-0 border-r'
                  : 'right-0 border-l'
              }`}
            >
              {/* Top Hairline Accent */}
              <div className="absolute top-0 inset-x-0 h-[1px] bg-[#E5D3B3]/40" />

              {/* Drawer Top Header Area with Dedicated Close Button */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 shrink-0 gap-3">
                {/* Brand */}
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#0B1120] border border-white/[0.1] flex items-center justify-center p-1 overflow-hidden shrink-0">
                    <MuhabEmblemImage size={20} />
                  </div>
                  <span className="font-bold text-[#F8FAFC] text-sm tracking-[0.14em]">
                    MUHAB
                  </span>
                </div>

                {/* Header Controls */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      try { audioSynth.playHoverBlip(); } catch {}
                      toggleLanguage();
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0B1120] border border-white/[0.1] text-[#E5D3B3] hover:bg-[#101829] transition-colors cursor-pointer min-h-[36px]"
                    aria-label="Switch Language"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>{language === 'ar' ? 'EN' : 'عربي'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B1120] hover:bg-[#101829] text-[#F8FAFC] border border-white/[0.1] transition-colors cursor-pointer shrink-0 font-medium text-xs min-h-[36px]"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-3.5 h-3.5 text-[#E5D3B3]" />
                    <span>{language === 'ar' ? 'إغلاق' : 'Close'}</span>
                  </button>
                </div>
              </div>

              {/* Main Content Area: Split Navigation & Executive Showcase on Desktop */}
              <div className="my-auto py-3 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-6 items-center">
                {/* Main Nav Links (Staggered Entrance) */}
                <motion.nav
                  variants={navListVariants}
                  initial="initial"
                  animate="enter"
                  exit="exit"
                  className="md:col-span-7 flex flex-col gap-1 sm:gap-2"
                >
                  {navItems.map((item, idx) => (
                    <NavLink
                      key={item.href}
                      index={idx}
                      label={item.label}
                      sublabel={item.sublabel}
                      href={item.href}
                      isRTL={isRTL}
                      onClick={handleClose}
                    />
                  ))}
                </motion.nav>

                {/* Executive Concierge Panel (Desktop / Tablet) */}
                <motion.div
                  variants={subContentVariants}
                  initial="initial"
                  animate="enter"
                  exit="exit"
                  className="hidden md:flex md:col-span-5 flex-col gap-4 border-s border-white/[0.08] ps-6"
                >
                  <div className="p-4 rounded-xl bg-[#0B1120] border border-white/[0.08] space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#E5D3B3]">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{language === 'ar' ? 'توقيت الرياض' : 'Riyadh Time'}</span>
                      </span>
                      <span className="font-semibold tabular-nums">{saudiTime || '11:00:00 AM'}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0B1120] border border-[#E5D3B3]/25 space-y-3">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[#E5D3B3]" />
                      <span className="text-xs font-bold text-[#F8FAFC]">
                        {language === 'ar' ? 'تفعيل سريع عبر واتساب' : 'Direct WhatsApp'}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                      {language === 'ar'
                        ? 'تواصل مباشرة لاختيار الباقة المناسبة وبدء الإعداد خلال 48 ساعة.'
                        : 'Message our team directly to pick your package and launch within 48h.'}
                    </p>

                    <a
                      href="https://wa.me/966565114955?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%81%D8%B1%D9%8A%D9%82%20%D9%85%D9%87%D8%A7%D8%A8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-3 rounded-lg bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14] text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>{language === 'ar' ? 'محادثة واتساب' : 'Open WhatsApp'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px] text-[#94A3B8]">
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-[#0B1120] border border-white/[0.08]">
                      <Zap className="w-3 h-3 text-[#E5D3B3]" />
                      <span>&lt; 0.8s Speed</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-[#0B1120] border border-white/[0.08]">
                      <ShieldCheck className="w-3 h-3 text-[#E5D3B3]" />
                      <span>0% Commission</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Drawer Sub-Content Footer */}
              <motion.div
                variants={subContentVariants}
                initial="initial"
                animate="enter"
                exit="exit"
                className="pt-4 border-t border-white/[0.08] flex flex-col gap-3 shrink-0"
              >
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                  <div className="flex items-center justify-between sm:justify-start gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0B1120] border border-white/[0.08] text-[10px] text-[#94A3B8]">
                      <MapPin className="w-3 h-3 text-[#E5D3B3]" />
                      <span>{t('locationPill')}</span>
                    </span>

                    <a
                      href="https://wa.me/966565114955"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="md:hidden flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#0B1120] border border-[#E5D3B3]/30 text-[#E5D3B3]"
                    >
                      <MessageSquare className="w-3 h-3" />
                      <span>{language === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      if (onOpenContact) onOpenContact();
                    }}
                    className="w-full sm:w-auto py-2.5 px-5 rounded-lg bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[42px]"
                  >
                    <span>{language === 'ar' ? 'اطلب التفعيل' : 'Activate Now'}</span>
                    <ArrowUpRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-[-90deg]' : ''}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#7C8EA6]">
                  <span>{language === 'ar' ? 'تابع مهاب' : 'Follow MUHAB'}</span>
                  <div className="flex items-center gap-3">
                    {socials.map((s, idx) => (
                      <a
                        key={idx}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#F8FAFC] transition-colors text-[11px]"
                      >
                        {s.name}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

