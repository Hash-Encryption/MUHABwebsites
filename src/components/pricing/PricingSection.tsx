import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import {
  muhabConfig,
  getDisplayPrice,
  type BillingCycle,
} from '../../config/muhabConfig';
import { Check, X, ChevronDown, ExternalLink, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';

interface PricingSectionProps {
  billingCycle: BillingCycle;
  onChangeBillingCycle: (cycle: BillingCycle) => void;
  onSelectPackage: (packageId: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  billingCycle,
  onChangeBillingCycle,
  onSelectPackage,
}) => {
  const { language, isRTL } = useLanguage();
  const isAr = language === 'ar';
  const [matrixOpen, setMatrixOpen] = useState(false);

  const CtaArrow = isRTL ? ArrowLeft : ArrowRight;

  const trustPills = isAr
    ? [
        'ملكية كاملة للنطاق والبيانات',
        '0% عمولة على الطلبات',
        'توثيق سعودي رسمي',
        'ترقية أو إلغاء في أي وقت',
      ]
    : [
        '100% Domain & Data Ownership',
        '0% Order Commission',
        'Official Saudi Verification',
        'Upgrade or Cancel Anytime',
      ];

  return (
    <section id="pricing" className="relative py-20 sm:py-28 bg-[#050706] px-4 sm:px-6 lg:px-8 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold text-[#84FF00] mb-3">
            {isAr ? 'الباقات والأسعار' : 'TRANSPARENT LAUNCH PRICING'}
          </p>
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-black text-[#F5F5F7] mb-3 text-balance ${
              isAr ? 'leading-[1.25]' : 'leading-tight tracking-tight'
            }`}
          >
            {isAr ? 'استثمر في منظومة واحدة تغنيك عن الجميع' : 'One Clear Investment. Zero Hidden Fees.'}
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] text-pretty">
            {isAr
              ? 'أسعار إطلاق مخفضة شاملة الإعداد الكامل من فريق مهاب بدون أي عمولات على مبيعاتك.'
              : 'Discounted launch rates including full Done-For-You onboarding and 0% commission on your orders.'}
          </p>
        </div>

        {/* Apple-Style Segmented Billing Toggle */}
        <div className="flex flex-col items-center justify-center mb-12 sm:mb-14">
          <div
            role="radiogroup"
            aria-label={isAr ? 'دورة الفوترة' : 'Billing Cycle'}
            className="inline-flex items-center p-1.5 rounded-full bg-white/[0.04] border border-white/[0.08]"
          >
            <button
              type="button"
              role="radio"
              aria-checked={billingCycle === 'monthly'}
              onClick={() => onChangeBillingCycle('monthly')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#84FF00] text-[#050706] shadow-sm'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
              }`}
            >
              {isAr ? 'دفع شهري' : 'Monthly'}
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={billingCycle === 'annual'}
              onClick={() => onChangeBillingCycle('annual')}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                billingCycle === 'annual'
                  ? 'bg-[#84FF00] text-[#050706] shadow-sm'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
              }`}
            >
              <span>{isAr ? 'دفع سنوي' : 'Annual'}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                  billingCycle === 'annual'
                    ? 'bg-[#050706]/15 text-[#050706]'
                    : 'bg-[#84FF00]/15 text-[#84FF00]'
                }`}
              >
                {isAr ? muhabConfig.annualSavingsLabelAr : muhabConfig.annualSavingsLabelEn}
              </span>
            </button>
          </div>
        </div>

        {/* 3 Main Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch mb-10">
          {muhabConfig.tiers.map((tier) => {
            const prices = getDisplayPrice(tier, billingCycle);
            const isFeatured = Boolean(tier.isFeatured);

            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between p-6 sm:p-8 transition-transform duration-300 ${
                  isFeatured
                    ? 'apple-card-featured lg:scale-[1.04] lg:-translate-y-2 z-10'
                    : 'apple-card'
                }`}
              >
                {/* Floating Top Badge on Featured Middle Tier */}
                {isFeatured && (
                  <div className="mb-4 inline-flex self-start items-center px-3.5 py-1 rounded-full bg-[#84FF00] text-[#050706] text-[11px] font-black tracking-wide">
                    {isAr ? tier.badgeAr : tier.badgeEn}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl font-black text-[#F5F5F7]">
                      {isAr ? tier.nameAr : tier.nameEn}
                    </h3>
                    <span className="px-2.5 py-1 rounded-full bg-[#84FF00]/15 border border-[#84FF00]/30 text-[11px] font-bold text-[#84FF00] tabular-nums">
                      {isAr ? tier.discountBadgeAr : tier.discountBadgeEn}
                    </span>
                  </div>

                  <p className="text-xs text-[#A1A1AA] leading-relaxed mb-6">
                    {isAr ? tier.bestForAr : tier.bestForEn}
                  </p>

                  {/* Price Block */}
                  <div className="mb-6 pb-6 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-[#71717A] line-through tabular-nums">
                        {prices.original.toLocaleString()} {isAr ? 'ر.س' : 'SAR'}
                      </span>
                      {isFeatured && (
                        <span className="text-[11px] text-[#71717A]">
                          {isAr ? '(قيمة الأدوات منفردة)' : '(tools separately)'}
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-2">
                      {tier.isOneTime && (
                        <span className="text-xs font-medium text-[#A1A1AA]">
                          {isAr ? 'يبدأ من' : 'Starting from'}
                        </span>
                      )}
                      <span className="text-4xl font-black text-[#F5F5F7] tabular-nums tracking-tight">
                        {prices.discounted.toLocaleString()}
                      </span>
                      <span className="text-sm font-semibold text-[#A1A1AA]">
                        {isAr ? 'ر.س' : 'SAR'}
                        {!tier.isOneTime && (isAr ? ' / شهرياً' : ' / mo')}
                      </span>
                    </div>

                    {tier.dailyCostHintAr && (
                      <p className="mt-2 text-xs font-semibold text-[#84FF00] tabular-nums">
                        {isAr ? tier.dailyCostHintAr : tier.dailyCostHintEn}
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3 mb-8">
                    {(isAr ? tier.featuresAr : tier.featuresEn).map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#F5F5F7]/90">
                        <Check className="w-4 h-4 text-[#84FF00] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectPackage(tier.id)}
                    className={`w-full py-3.5 px-6 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:scale-[0.98] ${
                      isFeatured
                        ? 'bg-[#84FF00] hover:bg-[#99ff33] text-[#050706] shadow-[0_0_28px_rgba(132,255,0,0.3)]'
                        : 'bg-white/[0.08] hover:bg-white/[0.14] text-[#F5F5F7] border border-white/[0.12]'
                    }`}
                  >
                    <span>{isAr ? tier.ctaAr : tier.ctaEn}</span>
                    <CtaArrow className="w-4 h-4" />
                  </button>

                  {tier.microNoteAr && (
                    <p className="mt-2.5 text-center text-[11px] text-[#A1A1AA]">
                      {isAr ? tier.microNoteAr : tier.microNoteEn}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Layer B: Standalone & Hardware Bar */}
        <div className="apple-card p-6 sm:p-8 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h3 className="text-base sm:text-lg font-bold text-[#F5F5F7]">
              {isAr ? 'تحتاج منتجاً واحداً فقط أو إضافات؟' : 'Need a Standalone App or Hardware Kit?'}
            </h3>
            <span className="text-xs text-[#71717A]">
              {isAr ? 'تفعيل مباشر عبر مهاب بدون اشتراك كامل' : 'Direct activation via MUHAB without a full bundle'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {muhabConfig.standaloneItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h4 className="text-sm font-bold text-[#F5F5F7]">
                      {isAr ? item.nameAr : item.nameEn}
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-[10px] font-bold text-[#84FF00]">
                      {isAr ? item.badgeAr : item.badgeEn}
                    </span>
                  </div>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed mb-3">
                    {isAr ? item.subtitleAr : item.subtitleEn}
                  </p>
                  {item.externalUrl && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-[#84FF00] hover:underline mb-2"
                    >
                      <span>{isAr ? item.externalLabelAr : item.externalLabelEn}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="text-xs text-[#71717A] line-through">
                      {item.originalPriceSAR}
                    </span>
                    <span className="text-lg font-black text-[#F5F5F7]">
                      {item.discountedPriceSAR}
                    </span>
                    <span className="text-[11px] text-[#A1A1AA]">
                      {isAr ? 'ر.س' : 'SAR'}
                      {!item.isOneTime && (isAr ? '/ش' : '/mo')}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(item.id)}
                    className="px-4 py-2 rounded-full bg-white/[0.08] hover:bg-[#84FF00] hover:text-[#050706] text-[#F5F5F7] text-xs font-bold transition-colors cursor-pointer"
                  >
                    {isAr ? 'اطلب الآن' : 'Order Now'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expandable Full Feature Matrix */}
        <div className="flex flex-col items-center mb-10">
          <button
            type="button"
            onClick={() => setMatrixOpen((prev) => !prev)}
            aria-expanded={matrixOpen}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-bold text-[#F5F5F7] transition-colors cursor-pointer"
          >
            <span>
              {isAr ? 'عرض مقارنة جميع المزايا بالتفصيل' : 'Compare All Features in Detail'}
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${matrixOpen ? 'rotate-180' : ''}`}
            />
          </button>

          <AnimatePresence>
            {matrixOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="w-full overflow-hidden mt-6"
              >
                <div className="apple-card p-4 sm:p-6 overflow-x-auto">
                  <table className="w-full text-start border-collapse min-w-[560px]">
                    <thead>
                      <tr className="border-b border-white/[0.08] text-xs text-[#A1A1AA]">
                        <th className="py-3 px-3 text-start font-semibold">
                          {isAr ? 'الميزة' : 'Feature'}
                        </th>
                        <th className="py-3 px-3 text-center font-semibold">
                          {isAr ? 'باقة النمو' : 'Growth'}
                        </th>
                        <th className="py-3 px-3 text-center font-bold text-[#84FF00]">
                          {isAr ? 'المنظومة الكاملة' : 'Full OS'}
                        </th>
                        <th className="py-3 px-3 text-center font-semibold">
                          {isAr ? 'المواقع المخصصة' : 'Custom Studio'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] text-xs">
                      {muhabConfig.featureMatrix.map((row, idx) => (
                        <tr key={idx}>
                          <td className="py-3.5 px-3 text-[#F5F5F7]">
                            {isAr ? row.labelAr : row.labelEn}
                          </td>
                          {(['growth', 'fullOs', 'customStudio'] as const).map((col) => {
                            const val = row[col];
                            return (
                              <td key={col} className="py-3.5 px-3 text-center">
                                {typeof val === 'boolean' ? (
                                  val ? (
                                    <Check className="w-4 h-4 text-[#84FF00] mx-auto" />
                                  ) : (
                                    <X className="w-4 h-4 text-[#71717A] mx-auto" />
                                  )
                                ) : (
                                  <span className="font-semibold text-[#F5F5F7] tabular-nums">
                                    {val}
                                  </span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Trust Pills Strip */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {trustPills.map((pill) => (
            <div
              key={pill}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.025] border border-white/[0.08] text-xs text-[#A1A1AA]"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#84FF00] shrink-0" />
              <span>{pill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
