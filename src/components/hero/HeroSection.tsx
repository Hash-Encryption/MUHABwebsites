import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { PhoneMockup } from './PhoneMockup';
import { ShieldCheck, Zap, Star, ArrowDown, Play } from 'lucide-react';

interface HeroSectionProps {
  onSelectProject: (id: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectProject }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-dvh bg-[#050706] text-[#F5F5F7] flex flex-col justify-center pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Subtle single radial ambient glow */}
      <div className="absolute top-1/4 start-1/2 -translate-x-1/2 w-[680px] h-[480px] bg-[#84FF00]/[0.045] rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Content Side */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col items-start text-start"
        >
          {/* Eyebrow Pill */}
          <div className="mb-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-[#A1A1AA]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#84FF00]" />
            <span>
              {isAr
                ? 'منظومة مهاب المتكاملة • جدة، السعودية'
                : 'MUHAB Unified Ecosystem • Jeddah, Saudi Arabia'}
            </span>
          </div>

          {/* Bold 3-Line Headline */}
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl xl:text-[52px] font-black text-[#F5F5F7] mb-5 text-balance ${
              isAr ? 'leading-[1.25]' : 'leading-[1.1] tracking-tight'
            }`}
          >
            {isAr ? (
              <>
                <span className="block">منظومة واحدة تدير مطعمك،</span>
                <span className="block">تضاعف تقييماتك،</span>
                <span className="block text-[#84FF00]">وتبني موقعك الفاخر</span>
              </>
            ) : (
              <>
                <span className="block">One Ecosystem to Run Your Venue,</span>
                <span className="block">Multiply Your Reviews,</span>
                <span className="block text-[#84FF00]">&amp; Build Your Flagship Site</span>
              </>
            )}
          </h1>

          {/* Concise Subheadline */}
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-8 max-w-xl text-pretty">
            {isAr
              ? 'استبدل اشتراكاتك المتفرقة بمنظومة سعودية متصلة: فودس للكاشير والدفع، بوينت باس للولاء، تقييمي لخرائط جوجل، البيجر الرقمي، والمواقع المخصصة.'
              : 'Replace fragmented tools with one connected Saudi operating system: Foodus POS & table pay, PointPass Wallet loyalty, Taqyeemi reviews, Web Pagers, and Custom Flagship Websites.'}
          </p>

          {/* Two CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => scrollToSection('#pricing')}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#84FF00] hover:bg-[#99ff33] text-[#050706] font-bold text-sm sm:text-base shadow-[0_0_28px_rgba(132,255,0,0.28)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <span>{isAr ? 'استكشف الباقات وعروض الإطلاق' : 'Explore Launch Packages'}</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('#ecosystem')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-[#F5F5F7] border border-white/[0.1] font-semibold text-sm sm:text-base hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-[#84FF00] fill-[#84FF00]" />
              <span>{isAr ? 'جرّب المعاينة الحية' : 'Try Live Demo'}</span>
            </button>
          </div>

          {/* 3 Compact Proof Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/[0.025] border border-white/[0.08] text-xs text-[#F5F5F7]">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
              <span className="font-semibold tabular-nums">4.9/5</span>
              <span className="text-[#A1A1AA]">{isAr ? 'تقييم العملاء' : 'Client Rating'}</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/[0.025] border border-white/[0.08] text-xs text-[#F5F5F7]">
              <Zap className="w-3.5 h-3.5 text-[#84FF00] shrink-0" />
              <span className="font-semibold tabular-nums">
                {isAr ? 'سرعة أقل من 0.8 ثانية' : '< 0.8s Speed'}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/[0.025] border border-white/[0.08] text-xs text-[#F5F5F7]">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="font-medium">
                {isAr ? 'دعم مدى و Apple Pay و ZATCA' : 'Mada, Apple Pay & ZATCA'}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Visual Side: Preserved Interactive Live Phone Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col items-center justify-center w-full"
        >
          <PhoneMockup onSelectProject={onSelectProject} />
          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] font-medium text-[#A1A1AA]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#84FF00]" />
            <span>{isAr ? 'مدعوم بالكامل بمنظومة مهاب' : 'Fully Powered by the MUHAB Ecosystem'}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
