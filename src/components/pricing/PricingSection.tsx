import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import {
  muhabConfig,
  getDisplayPrice,
  type BillingCycle,
} from '../../config/muhabConfig';
import { Check, X, ChevronDown, ExternalLink, ShieldCheck } from 'lucide-react';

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
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [matrixOpen, setMatrixOpen] = useState(false);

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
    <section
      id="pricing"
      className="relative py-20 sm:py-28 bg-[#060A14] px-4 sm:px-6 lg:px-8 border-b border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header & Billing Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl text-start">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E5D3B3] mb-3">
              {isAr ? 'الباقات والأسعار' : 'Launch Pricing'}
            </p>
            <h2
              className={`text-3xl sm:text-4xl font-bold text-[#F8FAFC] mb-3 text-balance ${
                isAr ? 'leading-[1.25]' : 'leading-[1.12] tracking-tight'
              }`}
            >
              {isAr ? 'استثمر في منظومة واحدة بدون رسوم خفية' : 'Clear pricing. Zero hidden commissions.'}
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              {isAr
                ? 'أسعار الإطلاق شاملة الإعداد الكامل عبر فريق مهاب بدون أي عمولة على الطلبات.'
                : 'Launch rates include Done-For-You onboarding and 0% commission on your orders.'}
            </p>
          </div>

          <div
            role="radiogroup"
            aria-label={isAr ? 'دورة الدفع' : 'Billing Cycle'}
            className="inline-flex self-start lg:self-auto items-center p-1 rounded-xl bg-[#0B1120] border border-white/[0.1]"
          >
            <button
              type="button"
              role="radio"
              aria-checked={billingCycle === 'monthly'}
              onClick={() => onChangeBillingCycle('monthly')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                billingCycle === 'monthly'
                  ? 'bg-[#E5D3B3] text-[#060A14]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {isAr ? 'شهري' : 'Monthly'}
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={billingCycle === 'annual'}
              onClick={() => onChangeBillingCycle('annual')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                billingCycle === 'annual'
                  ? 'bg-[#E5D3B3] text-[#060A14]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              <span>{isAr ? 'سنوي' : 'Annual'}</span>
              <span
                className={`text-[10px] font-bold ${
                  billingCycle === 'annual' ? 'text-[#060A14]/75' : 'text-[#E5D3B3]'
                }`}
              >
                {isAr ? muhabConfig.annualSavingsLabelAr : muhabConfig.annualSavingsLabelEn}
              </span>
            </button>
          </div>
        </div>

        {/* 3 Main Package Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch mb-10">
          {muhabConfig.tiers.map((tier) => {
            const prices = getDisplayPrice(tier, billingCycle);
            const isFeatured = Boolean(tier.isFeatured);

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between p-6 sm:p-8 text-start ${
                  isFeatured ? 'editorial-surface-featured' : 'editorial-surface'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 min-h-[24px]">
                    <span className="text-xs font-semibold text-[#E5D3B3]">
                      {isFeatured
                        ? isAr
                          ? tier.badgeAr
                          : tier.badgeEn
                        : isAr
                        ? tier.discountBadgeAr
                        : tier.discountBadgeEn}
                    </span>
                    {isFeatured && (
                      <span className="text-[11px] font-medium text-[#94A3B8] tabular-nums">
                        {isAr ? tier.discountBadgeAr : tier.discountBadgeEn}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-[#F8FAFC] mb-2">
                    {isAr ? tier.nameAr : tier.nameEn}
                  </h3>
                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
                    {isAr ? tier.bestForAr : tier.bestForEn}
                  </p>

                  {/* Price */}
            <div className="mb-6 pb-6 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-[#8B9BB4] line-through tabular-nums">
                        {prices.original.toLocaleString()} {isAr ? 'ر.س' : 'SAR'}
                      </span>
                      {isFeatured && (
                        <span className="text-[11px] text-[#8B9BB4]">
                          {isAr ? '(قيمة الأدوات منفردة)' : '(separately)'}
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-2">
                      {tier.isOneTime && (
                        <span className="text-xs text-[#94A3B8]">
                          {isAr ? 'يبدأ من' : 'From'}
                        </span>
                      )}
                      <span className="text-4xl font-bold text-[#F8FAFC] tabular-nums tracking-tight">
                        {prices.discounted.toLocaleString()}
                      </span>
                      <span className="text-sm text-[#94A3B8]">
                        {isAr ? 'ر.س' : 'SAR'}
                        {!tier.isOneTime && (isAr ? ' / شهرياً' : ' / mo')}
                      </span>
                    </div>

                    {tier.dailyCostHintAr && (
                      <p className="mt-2 text-xs font-medium text-[#E5D3B3] tabular-nums">
                        {isAr ? tier.dailyCostHintAr : tier.dailyCostHintEn}
                      </p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {(isAr ? tier.featuresAr : tier.featuresEn).map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                        <Check className="w-4 h-4 text-[#E5D3B3] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onSelectPackage(tier.id)}
                    className={`w-full min-h-[44px] py-3 px-5 rounded-lg text-sm font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120] ${
                      isFeatured
                        ? 'bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14]'
                        : 'bg-[#060A14] hover:bg-[#101829] text-[#F8FAFC] border border-white/[0.14] hover:border-[#E5D3B3]/40'
                    }`}
                  >
                    {isAr ? tier.ctaAr : tier.ctaEn}
                  </button>

                  {tier.microNoteAr && (
                    <p className="mt-2.5 text-center text-[11px] text-[#7C8EA6]">
                      {isAr ? tier.microNoteAr : tier.microNoteEn}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Standalone Products Bar */}
        <div className="editorial-surface p-6 sm:p-8 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 text-start">
            <h3 className="text-base sm:text-lg font-bold text-[#F8FAFC]">
              {isAr ? 'منتجات منفردة وملحقات' : 'Standalone Products & Hardware'}
            </h3>
            <span className="text-xs text-[#7C8EA6]">
              {isAr ? 'تفعيل مباشر عبر مهاب بدون باقة كاملة' : 'Direct activation without a full bundle'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-white/[0.08]">
            {muhabConfig.standaloneItems.map((item) => (
              <div
                key={item.id}
                className="py-5 md:py-0 md:px-6 first:pt-0 first:md:ps-0 last:pb-0 last:md:pe-0 flex flex-col justify-between gap-4 text-start"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h4 className="text-sm font-bold text-[#F8FAFC]">
                      {isAr ? item.nameAr : item.nameEn}
                    </h4>
                    <span className="text-[11px] font-medium text-[#E5D3B3]">
                      {isAr ? item.badgeAr : item.badgeEn}
                    </span>
                  </div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-2">
                    {isAr ? item.subtitleAr : item.subtitleEn}
                  </p>
                  {item.externalUrl && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#E5D3B3] hover:text-[#F2E4C8]"
                    >
                      <span>{isAr ? item.externalLabelAr : item.externalLabelEn}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="text-xs text-[#7C8EA6] line-through">
                      {item.originalPriceSAR}
                    </span>
                    <span className="text-lg font-bold text-[#F8FAFC]">
                      {item.discountedPriceSAR}
                    </span>
                    <span className="text-[11px] text-[#94A3B8]">
                      {isAr ? 'ر.س' : 'SAR'}
                      {!item.isOneTime && (isAr ? '/ش' : '/mo')}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(item.id)}
                    className="px-4 py-2 rounded-lg bg-[#060A14] hover:bg-[#101829] border border-white/[0.12] hover:border-[#E5D3B3]/40 text-[#F8FAFC] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {isAr ? 'اطلب الآن' : 'Order'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expandable Feature Comparison Matrix */}
        <div className="flex flex-col items-center mb-10">
          <button
            type="button"
            onClick={() => setMatrixOpen((prev) => !prev)}
            aria-expanded={matrixOpen}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1120] hover:bg-[#101829] border border-white/[0.1] text-xs font-semibold text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <span>
              {isAr ? 'مقارنة جميع المزايا بالتفصيل' : 'Compare All Features'}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[#E5D3B3] transition-transform duration-200 ${matrixOpen ? 'rotate-180' : ''}`}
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
                <div className="editorial-surface p-4 sm:p-6 overflow-x-auto">
                  <table className="w-full text-start border-collapse min-w-[560px]">
                    <thead>
                      <tr className="border-b border-white/[0.08] text-xs text-[#94A3B8]">
                        <th className="py-3 px-3 text-start font-medium">
                          {isAr ? 'الميزة' : 'Feature'}
                        </th>
                        <th className="py-3 px-3 text-center font-medium">
                          {isAr ? 'باقة النمو' : 'Growth'}
                        </th>
                        <th className="py-3 px-3 text-center font-bold text-[#E5D3B3]">
                          {isAr ? 'المنظومة الكاملة' : 'Full OS'}
                        </th>
                        <th className="py-3 px-3 text-center font-medium">
                          {isAr ? 'المواقع المخصصة' : 'Custom Studio'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] text-xs">
                      {muhabConfig.featureMatrix.map((row, idx) => (
                        <tr key={idx}>
                          <td className="py-3.5 px-3 text-[#F8FAFC]">
                            {isAr ? row.labelAr : row.labelEn}
                          </td>
                          {(['growth', 'fullOs', 'customStudio'] as const).map((col) => {
                            const val = row[col];
                            return (
                              <td key={col} className="py-3.5 px-3 text-center">
                                {typeof val === 'boolean' ? (
                                  val ? (
                                    <Check className="w-4 h-4 text-[#E5D3B3] mx-auto" />
                                  ) : (
                                    <X className="w-4 h-4 text-[#475569] mx-auto" />
                                  )
                                ) : (
                                  <span className="font-semibold text-[#F8FAFC] tabular-nums">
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

        {/* Minimal Trust Strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-2">
          {trustPills.map((pill) => (
            <div
              key={pill}
              className="inline-flex items-center gap-2 text-xs text-[#94A3B8]"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#E5D3B3] shrink-0" />
              <span>{pill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
