import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { Check, Star } from 'lucide-react';

interface HeroSectionProps {
  onSelectProject?: (id: string) => void;
  onOpenContact?: () => void;
}

type SuiteTab = 'foodus' | 'pointpass' | 'taqyeemi' | 'pagers';

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [activeTab, setActiveTab] = useState<SuiteTab>('foodus');
  const [selectedTable, setSelectedTable] = useState('T-04');
  const [kitchenSent, setKitchenSent] = useState(false);
  const [walletStamps, setWalletStamps] = useState(4);
  const [rating, setRating] = useState(5);
  const [pagerStep, setPagerStep] = useState<0 | 1 | 2>(1);

  const tabs: { id: SuiteTab; label: string; desc: string }[] = [
    {
      id: 'foodus',
      label: isAr ? 'فودس' : 'Foodus',
      desc: isAr ? 'كاشير وطلب QR وتوجيه المطبخ' : 'POS, QR & Kitchen Routing',
    },
    {
      id: 'pointpass',
      label: isAr ? 'بوينت باس' : 'PointPass',
      desc: isAr ? 'بطاقات ولاء Wallet' : 'Wallet Loyalty Pass',
    },
    {
      id: 'taqyeemi',
      label: isAr ? 'تقييمي' : 'Taqyeemi',
      desc: isAr ? 'توجيه تقييمات جوجل' : 'NFC Review Routing',
    },
    {
      id: 'pagers',
      label: isAr ? 'بيجر مهاب' : 'Pagers',
      desc: isAr ? 'إشعارات جاهزية الطلب' : 'Digital Order Alerts',
    },
  ];

  const tables = [
    { id: 'T-01', state: isAr ? 'متاحة' : 'Open' },
    { id: 'T-02', state: isAr ? 'طلب نشط' : 'Active' },
    { id: 'T-03', state: isAr ? 'متاحة' : 'Open' },
    { id: 'T-04', state: isAr ? 'قيد الإعداد' : 'In Prep' },
    { id: 'T-05', state: isAr ? 'جاهز' : 'Ready' },
    { id: 'T-06', state: isAr ? 'متاحة' : 'Open' },
  ];

  const scrollToEcosystem = () => {
    const el = document.querySelector('#ecosystem');
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[92dvh] bg-[#060A14] text-[#F8FAFC] flex flex-col justify-center pt-24 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Editorial Copy Column */}
        <div className="lg:col-span-5 flex flex-col items-start text-start">
          <h1
            className={`text-4xl sm:text-5xl font-bold text-[#F8FAFC] mb-5 text-balance ${
              isAr ? 'leading-[1.2]' : 'leading-[1.08] tracking-tight'
            }`}
          >
            {isAr ? (
              <>
                <span className="block">الأنظمة الرقمية</span>
                <span className="block text-[#E5D3B3]">للمطاعم والعلامات</span>
              </>
            ) : (
              <>
                <span className="block">Software for modern</span>
                <span className="block text-[#E5D3B3]">venues and brands.</span>
              </>
            )}
          </h1>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed mb-8 max-w-md text-pretty">
            {isAr
              ? 'مهاب تبني وتشغّل أربعة منتجات متصلة: فودس، بوينت باس، تقييمي، بيجر مهاب، إضافة إلى المواقع المخصصة.'
              : 'Muhab builds four connected products: Foodus, PointPass, Taqyeemi, and digital Pagers, plus custom-coded websites.'}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onOpenContact?.()}
              className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 rounded-lg bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14] font-bold text-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060A14]"
            >
              {isAr ? 'اطلب التفعيل عبر واتساب' : 'Activate via WhatsApp'}
            </button>

            <button
              type="button"
              onClick={scrollToEcosystem}
              className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 rounded-lg bg-transparent hover:bg-white/[0.04] text-[#F8FAFC] border border-white/[0.14] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060A14]"
            >
              {isAr ? 'استعرض المنتجات' : 'Explore Products'}
            </button>
          </div>
        </div>

        {/* Interactive MUHAB Product Suite Stage */}
        <div className="lg:col-span-7 w-full">
          <div className="rounded-2xl bg-[#0B1120] border border-white/[0.1] overflow-hidden">
            {/* Suite Switcher Bar */}
            <div
              role="tablist"
              aria-label={isAr ? 'منتجات مهاب' : 'MUHAB Product Suite'}
              className="grid grid-cols-2 sm:grid-cols-4 border-b border-white/[0.08] bg-[#060A14]/70"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative min-h-[54px] px-3 py-3 text-start transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E5D3B3] ${
                      isActive ? 'bg-[#0B1120] text-[#F8FAFC]' : 'text-[#8B9BB4] hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span className="block text-xs font-bold leading-tight">{tab.label}</span>
                    <span className="block text-[11px] text-[#8B9BB4] mt-0.5 truncate">{tab.desc}</span>
                    {isActive && (
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#E5D3B3]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Interactive Workspace */}
            <div className="p-5 sm:p-6 min-h-[340px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {activeTab === 'foodus' && (
                  <motion.div
                    key="foodus"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-4 flex-1"
                  >
                    {/* Floor Map */}
                    <div className="sm:col-span-7 flex flex-col">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-[#F8FAFC]">
                          {isAr ? 'خريطة الصالة المباشرة' : 'Live Floor Map'}
                        </span>
                        <span className="text-[11px] text-[#8B9BB4]">
                          {isAr ? 'اضغط على طاولة' : 'Select a table'}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2.5">
                        {tables.map((t) => {
                          const isSelected = selectedTable === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => {
                                setSelectedTable(t.id);
                                setKitchenSent(false);
                              }}
                              className={`min-h-[68px] rounded-xl p-3 text-start border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] ${
                                isSelected
                                  ? 'bg-[#101829] border-[#E5D3B3]/50 text-[#F8FAFC]'
                                  : 'bg-[#060A14] border-white/[0.08] text-[#94A3B8] hover:border-white/[0.18]'
                              }`}
                            >
                              <span className="block text-xs font-mono font-bold tabular-nums" dir="ltr">
                                {t.id}
                              </span>
                              <span className={`block text-[11px] mt-1 ${isSelected ? 'text-[#E5D3B3]' : 'text-[#8B9BB4]'}`}>
                                {t.state}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Order Ticket -> Kitchen Display Dispatch */}
                    <div className="sm:col-span-5 rounded-xl bg-[#060A14] border border-white/[0.08] p-4 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
                          <span className="text-xs font-bold text-[#F8FAFC] tabular-nums" dir="ltr">
                            {selectedTable}
                          </span>
                          <span className="text-[11px] text-[#E5D3B3] font-medium">
                            {kitchenSent
                              ? isAr
                                ? 'على شاشة المطبخ'
                                : 'On Kitchen Screen'
                              : isAr
                              ? 'طلب QR جديد'
                              : 'New QR Order'}
                          </span>
                        </div>

                        <div className="space-y-2.5 text-xs mb-5">
                          <div className="flex items-center justify-between text-[#F8FAFC]">
                            <span>{isAr ? '2× فلات وايت' : '2× Flat White'}</span>
                            <span className="text-[#8B9BB4]">{isAr ? 'البار' : 'Bar'}</span>
                          </div>
                          <div className="flex items-center justify-between text-[#F8FAFC]">
                            <span>{isAr ? '1× كرواسون لوز' : '1× Almond Croissant'}</span>
                            <span className="text-[#8B9BB4]">{isAr ? 'المخبز' : 'Bakery'}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setKitchenSent((prev) => !prev)}
                        className={`w-full min-h-[44px] rounded-lg text-xs font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] ${
                          kitchenSent
                            ? 'bg-[#101829] border border-[#E5D3B3]/40 text-[#E5D3B3]'
                            : 'bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14]'
                        }`}
                      >
                        {kitchenSent
                          ? isAr
                            ? 'تم التوجيه للمطبخ'
                            : 'Routed to Kitchen'
                          : isAr
                          ? 'إرسال لشاشة المطبخ'
                          : 'Send to Kitchen'}
                      </button>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'pointpass' && (
                  <motion.div
                    key="pointpass"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-col justify-center max-w-md mx-auto w-full py-2"
                  >
                    <div className="rounded-xl bg-[#0F172A] border border-[#E5D3B3]/30 p-5 sm:p-6">
                      <div className="flex items-center justify-between mb-5">
                        <div>
                          <p className="text-[11px] font-semibold text-[#E5D3B3]">
                            Apple &amp; Google Wallet
                          </p>
                          <p className="text-base font-bold text-[#F8FAFC] mt-0.5">
                            {isAr ? 'بطاقة الولاء الرقمية' : 'Member Loyalty Pass'}
                          </p>
                        </div>
                        <span className="text-sm font-mono font-bold text-[#E5D3B3] tabular-nums" dir="ltr">
                          {walletStamps} / 6
                        </span>
                      </div>

                      <div className="grid grid-cols-6 gap-2 mb-5">
                        {[1, 2, 3, 4, 5, 6].map((slot) => (
                          <div
                            key={slot}
                            className={`h-10 rounded-lg border flex items-center justify-center text-xs font-bold ${
                              slot <= walletStamps
                                ? 'bg-[#E5D3B3] border-[#E5D3B3] text-[#060A14]'
                                : 'bg-[#060A14] border-white/[0.12] text-[#8B9BB4]'
                            }`}
                          >
                            {slot <= walletStamps ? <Check className="w-4 h-4 stroke-[2.5]" /> : slot}
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setWalletStamps((prev) => (prev >= 6 ? 1 : prev + 1))}
                        className="w-full min-h-[44px] rounded-lg bg-[#060A14] hover:bg-[#101829] border border-white/[0.14] text-[#F8FAFC] text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
                      >
                        {walletStamps >= 6
                          ? isAr
                            ? 'اكتملت المكافأة • إعادة التجربة'
                            : 'Reward Unlocked • Reset Demo'
                          : isAr
                          ? '+ إضافة ختم زيارة'
                          : '+ Stamp Visit'}
                      </button>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'taqyeemi' && (
                  <motion.div
                    key="taqyeemi"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-col justify-center max-w-md mx-auto w-full py-2"
                  >
                    <div className="rounded-xl bg-[#060A14] border border-white/[0.1] p-6 text-center">
                      <p className="text-sm font-semibold text-[#F8FAFC] mb-1">
                        {isAr ? 'كيف كانت تجربتك اليوم؟' : 'How was your visit today?'}
                      </p>
                      <p className="text-xs text-[#8B9BB4] mb-5">
                        {isAr ? 'اختر عدد النجوم لمعاينة مسار التوجيه' : 'Select a rating to test smart routing'}
                      </p>

                      <div className="flex items-center justify-center gap-2 mb-6">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            aria-label={`${star} stars`}
                            className="w-11 h-11 rounded-lg border border-white/[0.08] hover:border-[#E5D3B3]/40 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
                          >
                            <Star
                              className={`w-5 h-5 ${
                                star <= rating ? 'text-[#E5D3B3] fill-[#E5D3B3]' : 'text-[#475569]'
                              }`}
                            />
                          </button>
                        ))}
                      </div>

                      <div
                        className={`rounded-lg border px-4 py-3 text-xs font-semibold ${
                          rating >= 4
                            ? 'bg-[#E5D3B3]/12 border-[#E5D3B3]/40 text-[#E5D3B3]'
                            : 'bg-[#0F172A] border-white/[0.14] text-[#F8FAFC]'
                        }`}
                      >
                        {rating >= 4
                          ? isAr
                            ? 'توجيه مباشر إلى خرائط جوجل (عام)'
                            : 'Routed to Google Maps (Public)'
                          : isAr
                          ? 'توجيه إلى ملاحظات الإدارة (خاص)'
                          : 'Routed to Manager Feedback (Private)'}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'pagers' && (
                  <motion.div
                    key="pagers"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-col justify-center max-w-md mx-auto w-full py-2"
                  >
                    <div className="rounded-xl bg-[#060A14] border border-white/[0.1] p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-base font-bold text-[#F8FAFC] tabular-nums">
                          {isAr ? 'طلب #042' : 'Order #042'}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-md text-xs font-semibold border ${
                            pagerStep === 2
                              ? 'bg-[#E5D3B3]/12 border-[#E5D3B3]/40 text-[#E5D3B3]'
                              : 'bg-[#0B1120] border-white/[0.1] text-[#CBD5E1]'
                          }`}
                        >
                          {pagerStep === 0
                            ? isAr
                              ? 'تم الاستلام'
                              : 'Received'
                            : pagerStep === 1
                            ? isAr
                              ? 'قيد التحضير'
                              : 'Preparing'
                            : isAr
                            ? 'جاهز للاستلام'
                            : 'Ready for Pickup'}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 mb-6">
                        {[0, 1, 2].map((step) => (
                          <div
                            key={step}
                            className={`h-2 rounded-full ${
                              step <= pagerStep ? 'bg-[#E5D3B3]' : 'bg-white/[0.08]'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setPagerStep((prev) => ((prev + 1) % 3) as 0 | 1 | 2)}
                        className="w-full min-h-[44px] rounded-lg bg-[#0B1120] hover:bg-[#101829] border border-white/[0.14] text-[#F8FAFC] text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
                      >
                        {isAr ? 'تحديث حالة الطلب' : 'Advance Order Status'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Subtle Suite Footer */}
              <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs text-[#8B9BB4]">
                <span>
                  {isAr
                    ? 'معاينة تفاعلية داخل المتصفح • بدون تثبيت تطبيقات'
                    : 'Interactive preview • Runs in any browser'}
                </span>
                <span className="text-[#CBD5E1] font-medium tabular-nums">
                  {isAr ? '0% عمولة على الطلبات' : '0% Order Commission'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
