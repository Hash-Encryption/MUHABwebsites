import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { projects } from '../../data/portfolioData';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Star,
  ShoppingBag,
  CheckCircle2,
  Battery,
  Wifi,
  Signal,
  Clock,
  Check,
} from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface PhoneMockupProps {
  onSelectProject: (projectId: string) => void;
}

interface DishSpec {
  prepAr: string;
  prepEn: string;
  cals: string;
  dishDescAr: string;
  dishDescEn: string;
}

const DISH_SPECS: Record<string, DishSpec> = {
  'gotcha-fresh-tea': {
    prepAr: '6 دقائق',
    prepEn: '6 mins',
    cals: '240 kcal',
    dishDescAr: 'شاي ماتشا ياباني طازج مع طبقة كريمة الجبنة المالحة وكرات البوبا الطازجة.',
    dishDescEn: 'Ceremonial matcha topped with salted cheese foam and daily-cooked boba pearls.',
  },
  'alkhal-aldimashki': {
    prepAr: '12 دقيقة',
    prepEn: '12 mins',
    cals: '580 kcal',
    dishDescAr: 'شاورما دجاج متبلة على السيخ الشامي مع بطاطس، ثومية، مخلل وخبز صاج طازج.',
    dishDescEn: 'Damascene spiced chicken shawarma with fries, garlic dip, and warm saj bread.',
  },
  'ueno-saryo': {
    prepAr: '5 دقائق',
    prepEn: '5 mins',
    cals: '180 kcal',
    dishDescAr: 'ماتشا احتفالية نقية من كيوتو مخفوقة يدوياً بحليب الشوفان العضوي.',
    dishDescEn: 'Pure Kyoto ceremonial matcha hand-whisked with organic oat milk.',
  },
  lavoa: {
    prepAr: '7 دقائق',
    prepEn: '7 mins',
    cals: '310 kcal',
    dishDescAr: 'قهوة مختصة إثيوبية مع حليب مبخر وصوص الكاراميل المملح.',
    dishDescEn: 'Ethiopian single-origin espresso with steamed milk and salted caramel.',
  },
};

export const PhoneMockup: React.FC<PhoneMockupProps> = ({ onSelectProject }) => {
  const { language, isRTL } = useLanguage();
  const isAr = language === 'ar';
  const showcaseProjects = projects.slice(0, 4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [orderToast, setOrderToast] = useState(false);

  const [currentTime, setCurrentTime] = useState(() => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const current = showcaseProjects[currentIndex];
  const preview = current.devicePreview;
  const specs = DISH_SPECS[current.id] || {
    prepAr: '8 دقائق',
    prepEn: '8 mins',
    cals: '350 kcal',
    dishDescAr: current.descAr,
    dishDescEn: current.descEn,
  };

  const handleSimulateOrder = () => {
    try {
      audioSynth.playHarmonicSuccess();
    } catch {}
    setOrderToast(true);
    setTimeout(() => {
      setOrderToast(false);
    }, 3600);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % showcaseProjects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + showcaseProjects.length) % showcaseProjects.length);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % showcaseProjects.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [showcaseProjects.length, isPaused]);

  const getShortTitle = (id: string) => {
    if (isAr) {
      return id === 'gotcha-fresh-tea'
        ? 'جوتشا'
        : id === 'alkhal-aldimashki'
        ? 'الخال'
        : id === 'ueno-saryo'
        ? 'أوينو'
        : 'لافوا';
    }
    return id === 'gotcha-fresh-tea'
      ? 'Gotcha'
      : id === 'alkhal-aldimashki'
      ? 'Al-Khal'
      : id === 'ueno-saryo'
      ? 'Ueno'
      : 'Lavoa';
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex flex-col items-center justify-center w-full max-w-[320px] sm:max-w-[340px] mx-auto select-none"
    >
      {/* Clean Segmented Switcher */}
      <div className="w-full mb-4 bg-[#0B1120] border border-white/[0.08] rounded-xl p-1">
        <div className="grid grid-cols-4 gap-1 w-full">
          {showcaseProjects.map((p, idx) => {
            const isActive = currentIndex === idx;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setCurrentIndex(idx);
                  try {
                    audioSynth.playHoverBlip();
                  } catch {}
                }}
                className={`relative py-2 px-1 rounded-lg text-[11px] font-semibold transition-colors duration-200 cursor-pointer truncate ${
                  isActive ? 'text-[#060A14]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSegmentIndicator"
                    className="absolute inset-0 rounded-lg bg-[#E5D3B3]"
                    transition={{ type: 'spring', damping: 28, stiffness: 360 }}
                  />
                )}
                <span className="relative z-10">{getShortTitle(p.id)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MOBILE VIEW CARD */}
      <div className="block lg:hidden w-full">
        <div className="rounded-2xl bg-[#0B1120] border border-white/[0.1] p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id + '-mobile'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-medium px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] text-[#E5D3B3] truncate max-w-[180px]">
                  {isAr ? preview.badgeAr : preview.badgeEn}
                </span>
                <div className="flex items-center gap-1 text-xs">
                  <Star className="w-3 h-3 text-[#E5D3B3] fill-[#E5D3B3]" />
                  <span className="font-semibold text-[#F8FAFC] text-[11px] tabular-nums">{preview.rating}</span>
                </div>
              </div>

              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-3 border border-white/[0.08]">
                <img
                  src={current.image}
                  alt={isAr ? current.titleAr : current.titleEn}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060A14]/85 via-transparent to-transparent" />
                <span className="absolute bottom-2 inset-inline-start-2 text-[10px] font-medium bg-[#060A14]/90 px-2.5 py-1 rounded-md text-[#E5D3B3] border border-white/[0.1]">
                  {isAr ? preview.highlightTagAr : preview.highlightTagEn}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-2 mb-1.5">
                <h4 className="text-sm font-bold text-[#F8FAFC] truncate">
                  {isAr ? preview.heroTitleAr : preview.heroTitleEn}
                </h4>
                <span className="text-xs font-bold text-[#E5D3B3] shrink-0 tabular-nums">
                  {isAr ? preview.priceTagAr : preview.priceTagEn}
                </span>
              </div>

              <p className="text-[11px] text-[#94A3B8] leading-relaxed mb-3">
                {isAr ? specs.dishDescAr : specs.dishDescEn}
              </p>

              <div className="grid grid-cols-2 gap-2 mb-3 py-2 px-3 rounded-lg bg-[#060A14] border border-white/[0.06] text-[10px]">
                <div className="flex items-center justify-between">
                  <span className="text-[#7C8EA6]">{isAr ? 'التحضير' : 'Prep'}</span>
                  <span className="font-semibold text-[#F8FAFC] tabular-nums">{isAr ? specs.prepAr : specs.prepEn}</span>
                </div>
                <div className="flex items-center justify-between border-s border-white/[0.08] ps-2">
                  <span className="text-[#7C8EA6]">{isAr ? 'الطاقة' : 'Energy'}</span>
                  <span className="font-semibold text-[#F8FAFC] tabular-nums">{specs.cals}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSimulateOrder}
                className={`w-full py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  orderToast
                    ? 'bg-[#101829] text-[#E5D3B3] border border-[#E5D3B3]/40'
                    : 'bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14]'
                }`}
              >
                {orderToast ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تم توجيه الطلب للمطبخ' : 'Routed to Kitchen Display'}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{isAr ? preview.ctaTextAr : preview.ctaTextEn}</span>
                  </>
                )}
              </button>

              <div className="mt-3 pt-2.5 border-t border-white/[0.08] flex items-center justify-between text-[#94A3B8]">
                <button
                  type="button"
                  onClick={() => (isRTL ? nextSlide() : prevSlide())}
                  className="p-1.5 hover:text-[#F8FAFC] cursor-pointer"
                  aria-label="Previous Slide"
                >
                  {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>
                <div className="flex items-center gap-1.5">
                  {showcaseProjects.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-1 rounded-full transition-all cursor-pointer ${
                        currentIndex === idx ? 'w-5 bg-[#E5D3B3]' : 'w-1.5 bg-white/20'
                      }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => (isRTL ? prevSlide() : nextSlide())}
                  className="p-1.5 hover:text-[#F8FAFC] cursor-pointer"
                  aria-label="Next Slide"
                >
                  {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* DESKTOP OBSIDIAN DEVICE FRAME */}
      <div className="hidden lg:block relative w-[290px] xl:w-[300px] h-[590px] bg-[#0B1120] p-[9px] rounded-[46px] border border-white/[0.14] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)]">
        <div className="relative w-full h-full bg-[#060A14] rounded-[38px] overflow-hidden flex flex-col justify-between border border-white/[0.06]">
          {/* Minimal Status Bar */}
          <div className="relative z-30 pt-3 px-5 flex items-center justify-between text-[#94A3B8] text-[10px]">
            <span data-testid="phone-clock" className="font-mono text-[11px] font-semibold text-[#F8FAFC] tabular-nums">
              {currentTime}
            </span>

            <div
              onClick={() => setOrderToast((prev) => !prev)}
              className={`absolute left-1/2 -translate-x-1/2 top-2.5 h-5 bg-[#0B1120] rounded-full flex items-center justify-center px-3 border border-white/[0.1] cursor-pointer transition-all ${
                orderToast ? 'w-36 border-[#E5D3B3]/40' : 'w-20'
              }`}
            >
              {orderToast ? (
                <span className="text-[9px] font-semibold text-[#E5D3B3] whitespace-nowrap">
                  {isAr ? 'تم الإرسال للمطبخ' : 'Sent to Kitchen'}
                </span>
              ) : (
                <span className="w-8 h-1 rounded-full bg-white/15" />
              )}
            </div>

            <div className="flex items-center gap-1 text-[#F8FAFC]/80">
              <Signal className="w-2.5 h-2.5" />
              <Wifi className="w-2.5 h-2.5" />
              <Battery className="w-3 h-3" />
            </div>
          </div>

          {/* Screen Body */}
          <div className="relative flex-1 overflow-hidden pt-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full flex flex-col justify-between p-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08] text-[10px] font-medium text-[#E5D3B3] truncate max-w-[165px]">
                      {isAr ? preview.badgeAr : preview.badgeEn}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="w-2.5 h-2.5 text-[#E5D3B3] fill-[#E5D3B3]" />
                      <span className="text-[10px] font-semibold text-[#F8FAFC] tabular-nums">{preview.rating}</span>
                    </div>
                  </div>

                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-3 border border-white/[0.08]">
                    <img
                      src={current.image}
                      alt={isAr ? current.titleAr : current.titleEn}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060A14]/90 via-transparent to-transparent" />
                    <span className="absolute bottom-2 inset-inline-start-2 text-[9.5px] font-medium bg-[#060A14]/90 px-2 py-0.5 rounded-md text-[#E5D3B3] border border-white/[0.1]">
                      {isAr ? preview.highlightTagAr : preview.highlightTagEn}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h4 className="text-sm font-bold text-[#F8FAFC] truncate">
                      {isAr ? preview.heroTitleAr : preview.heroTitleEn}
                    </h4>
                    <span className="text-xs font-bold text-[#E5D3B3] shrink-0 tabular-nums">
                      {isAr ? preview.priceTagAr : preview.priceTagEn}
                    </span>
                  </div>

                  <p className="text-[10.5px] text-[#94A3B8] leading-relaxed mb-3 line-clamp-2">
                    {isAr ? specs.dishDescAr : specs.dishDescEn}
                  </p>

                  <div className="grid grid-cols-2 gap-2 mb-3 py-1.5 px-2.5 rounded-lg bg-[#0B1120] border border-white/[0.06] text-[10px]">
                    <div className="flex items-center gap-1 text-[#94A3B8]">
                      <Clock className="w-2.5 h-2.5 text-[#E5D3B3]" />
                      <span className="tabular-nums text-[#F8FAFC]">{isAr ? specs.prepAr : specs.prepEn}</span>
                    </div>
                    <div className="flex items-center justify-end text-[#94A3B8] tabular-nums">
                      {specs.cals}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    {(isAr ? preview.subItemsAr : preview.subItemsEn).slice(0, 2).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-[9.5px] text-[#94A3B8]">
                        <CheckCircle2 className="w-3 h-3 text-[#E5D3B3] shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Area */}
                <div className="pt-3 border-t border-white/[0.08] bg-[#0B1120] -mx-4 -mb-4 p-3.5 rounded-b-[34px]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] text-[#7C8EA6]">
                      {isAr ? 'السعر' : 'Total'}
                    </span>
                    <span className="text-xs font-bold text-[#F8FAFC] tabular-nums">
                      {isAr ? preview.priceTagAr : preview.priceTagEn}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleSimulateOrder}
                    className={`w-full py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      orderToast
                        ? 'bg-[#101829] text-[#E5D3B3] border border-[#E5D3B3]/40'
                        : 'bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14]'
                    }`}
                  >
                    {orderToast ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{isAr ? 'تم التوجيه للمطبخ' : 'Routed to Kitchen'}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{isAr ? preview.ctaTextAr : preview.ctaTextEn}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Order Dispatch Toast */}
                <AnimatePresence>
                  {orderToast && (
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-x-3 bottom-24 z-50 p-2.5 rounded-xl bg-[#0F172A] border border-[#E5D3B3]/40 text-start"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-[#E5D3B3] text-[#060A14] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold text-[#F8FAFC] truncate">
                            {isAr ? 'وصل الطلب لشاشة المطبخ' : 'Order Active on Kitchen Screen'}
                          </p>
                          <p className="text-[9px] text-[#94A3B8] tabular-nums">
                            {isAr ? `طلب #584 • طاولة 04 • ${specs.prepAr}` : `Order #584 • Table 04 • ${specs.prepEn}`}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="pb-2 flex justify-center pointer-events-none">
            <div className="w-24 h-1 bg-white/25 rounded-full" />
          </div>
        </div>
      </div>

      {/* Subtle Project Caption Bar */}
      <div className="hidden lg:flex mt-4 items-center justify-between w-full bg-[#0B1120] border border-white/[0.08] px-3.5 py-2.5 rounded-xl gap-3">
        <div className="min-w-0 text-start">
          <p className="text-xs font-semibold text-[#F8FAFC] truncate">
            {isAr ? current.titleAr.split('|')[0].trim() : current.titleEn.split('|')[0].trim()}
          </p>
          <p className="text-[10px] text-[#7C8EA6] truncate">
            {isAr ? current.categoryLabelAr : current.categoryLabelEn}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectProject(current.id)}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#E5D3B3] hover:text-[#F2E4C8] border border-white/[0.1] hover:border-[#E5D3B3]/40 px-3 py-1.5 rounded-lg transition-colors shrink-0 cursor-pointer"
        >
          <span>{isAr ? 'معاينة' : 'Preview'}</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
