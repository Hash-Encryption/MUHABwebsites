import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { X, Check, ArrowLeft, ArrowRight } from 'lucide-react';

export const EcosystemComparisonSection: React.FC = () => {
  const { language, isRTL } = useLanguage();
  const isAr = language === 'ar';

  const oldWayItems = isAr
    ? [
        '5 اشتراكات منفصلة (كاشير + منيو + ولاء + تقييمات + بيجر)',
        'بيانات عملاء مفقودة وغير مترابطة بين الأنظمة',
        'أجهزة نداء بلاستيكية تتلف وتضيع وتحتاج شحن يومي',
        'فواتير شهرية متعددة وعمولات خفية على الطلبات',
      ]
    : [
        '5 disconnected subscriptions (POS, menu, loyalty, reviews, buzzers)',
        'Fragmented customer data with zero cross-tool sync',
        'Plastic hardware buzzers that break, get lost, and require charging',
        'Multiple monthly invoices and hidden per-order commissions',
      ];

  const loopSteps = isAr
    ? [
        { title: 'فودس', sub: 'طلب ودفع فوري' },
        { title: 'بيجر', sub: 'إشعار الجاهزية' },
        { title: 'بوينت باس', sub: 'نقاط ولاء تلقائية' },
        { title: 'تقييمي', sub: 'تقييم 5 نجوم' },
      ]
    : [
        { title: 'Foodus', sub: 'Order & Instant Pay' },
        { title: 'Pagers', sub: 'Ready Alert' },
        { title: 'PointPass', sub: 'Auto Loyalty' },
        { title: 'Taqyeemi', sub: '5-Star Review' },
      ];

  const FlowArrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="relative py-20 sm:py-24 bg-[#050706] px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-black text-[#F5F5F7] mb-3 text-balance ${
              isAr ? 'leading-[1.25]' : 'leading-tight tracking-tight'
            }`}
          >
            {isAr ? 'استبدل 5 اشتراكات بمنظومة واحدة متصلة' : 'Replace 5 Subscriptions with 1 Connected Ecosystem'}
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] text-pretty">
            {isAr
              ? 'كل تطبيق في مهاب يتحدث مع الآخر تلقائياً، لتحويل كل طلب إلى عميل دائم وتقييم حقيقي.'
              : 'Every MUHAB app talks to the next automatically, turning every single order into repeat loyalty and 5-star proof.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Dimmed Old Way Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 apple-card p-6 sm:p-8 opacity-75"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                {isAr ? 'الوضع المعتاد' : 'Before MUHAB'}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-medium text-[#71717A]">
                {isAr ? 'تشتت وتكلفة مضاعفة' : 'Fragmented & Costly'}
              </span>
            </div>

            <h3 className="text-xl font-bold text-[#F5F5F7] mb-5">
              {isAr ? 'الطريقة التقليدية' : 'The Traditional Stack'}
            </h3>

            <ul className="space-y-3.5">
              {oldWayItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#A1A1AA]">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                    <X className="w-3 h-3 text-red-400" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Luminous Unified MUHAB Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 apple-card-featured p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-semibold text-[#84FF00]">
                  {isAr ? 'الحل المتكامل' : 'Unified OS'}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#84FF00]/15 border border-[#84FF00]/30 text-[11px] font-bold text-[#84FF00]">
                  {isAr ? 'اشتراك واحد • 0% عمولة' : '1 Subscription • 0% Commission'}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-[#F5F5F7] mb-3">
                {isAr ? 'منظومة مهاب الواحدة' : 'The Unified MUHAB Ecosystem'}
              </h3>
              <p className="text-sm text-[#A1A1AA] mb-7">
                {isAr
                  ? 'رحلة عميل مؤتمتة بالكامل من لحظة مسح الباركود وحتى التقييم على خرائط جوجل:'
                  : 'One automated loop from QR scan to 5-star Google review:'}
              </p>

              {/* Connected Automated Loop */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 mb-7">
                {loopSteps.map((step, idx) => (
                  <div
                    key={step.title}
                    className="relative flex flex-col justify-between p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08]"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-bold text-[#84FF00] tabular-nums">
                        0{idx + 1}
                      </span>
                      {idx < loopSteps.length - 1 && (
                        <FlowArrow className="w-3.5 h-3.5 text-[#71717A] hidden xl:block" />
                      )}
                    </div>
                    <div className="text-sm font-bold text-[#F5F5F7]">{step.title}</div>
                    <div className="text-[11px] text-[#A1A1AA] mt-0.5">{step.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/[0.08] text-xs text-[#F5F5F7]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#84FF00]" />
                {isAr ? 'قاعدة بيانات موحدة' : 'Single unified customer database'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#84FF00]" />
                {isAr ? 'ربط مباشر مع مدى و Apple Pay' : 'Native Mada & Apple Pay'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#84FF00]" />
                {isAr ? 'إطلاق خلال 48 ساعة' : '48h Done-For-You launch'}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EcosystemComparisonSection;
