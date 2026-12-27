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
        'اشتراكات شهرية متفرقة وعمولات خفية على الطلبات',
      ]
    : [
        '5 disconnected subscriptions (POS, menu, loyalty, reviews, buzzers)',
        'Fragmented customer data with zero cross-tool sync',
        'Plastic hardware buzzers that break, get lost, and require charging',
        'Fragmented monthly subscriptions and hidden per-order commissions',
      ];

  const loopSteps = isAr
    ? [
        { num: '01', title: 'فودس', sub: 'طلب وتوجيه للمطبخ' },
        { num: '02', title: 'بيجر مهاب', sub: 'إشعار الجاهزية' },
        { num: '03', title: 'بوينت باس', sub: 'نقاط ولاء تلقائية' },
        { num: '04', title: 'تقييمي', sub: 'تقييم 5 نجوم' },
      ]
    : [
        { num: '01', title: 'Foodus', sub: 'Order & Kitchen Route' },
        { num: '02', title: 'Pagers', sub: 'Ready Alert' },
        { num: '03', title: 'PointPass', sub: 'Auto Loyalty' },
        { num: '04', title: 'Taqyeemi', sub: '5-Star Review' },
      ];

  const FlowArrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="relative py-20 sm:py-24 bg-[#060A14] px-4 sm:px-6 lg:px-8 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl text-start mb-10 sm:mb-12">
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#F8FAFC] mb-3 text-balance ${
              isAr ? 'leading-[1.25]' : 'leading-[1.15] tracking-tight'
            }`}
          >
            {isAr ? 'استبدل 5 اشتراكات بمنظومة واحدة متصلة' : 'Replace five disconnected tools with one operating system.'}
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            {isAr
              ? 'كل تطبيق في مهاب يتصل بالآخر تلقائياً لتحويل كل طلب إلى زيارة متكررة وتقييم حقيقي.'
              : 'Every MUHAB module hands off automatically to the next, turning each order into repeat loyalty and public proof.'}
          </p>
        </div>

        {/* Single Unified Editorial Split Container */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="editorial-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x rtl:lg:divide-x-reverse divide-white/[0.08]"
        >
          {/* Fragmented Stack Column */}
          <div className="lg:col-span-5 p-6 sm:p-9 bg-[#060A14]/60 text-start">
            <span className="text-xs font-medium tracking-[0.1em] uppercase text-[#7C8EA6] block mb-4">
              {isAr ? 'قبل مهاب' : 'Fragmented Stack'}
            </span>
            <h3 className="text-xl font-bold text-[#F8FAFC] mb-5">
              {isAr ? 'الطريقة التقليدية' : 'Multiple Separate Vendors'}
            </h3>
            <ul className="space-y-3.5">
              {oldWayItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#94A3B8]">
                  <X className="w-4 h-4 text-[#7C8EA6] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Unified MUHAB Column */}
          <div className="lg:col-span-7 p-6 sm:p-9 bg-[#0B1120] flex flex-col justify-between text-start">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-medium tracking-[0.1em] uppercase text-[#E5D3B3]">
                  {isAr ? 'منظومة مهاب الموحدة' : 'Unified MUHAB OS'}
                </span>
                <span className="text-xs font-semibold text-[#94A3B8]">
                  {isAr ? 'اشتراك واحد • 0% عمولة' : '1 Subscription • 0% Commission'}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] mb-6">
                {isAr ? 'رحلة عميل متصلة من الطلب حتى التقييم' : 'One connected guest loop from order to review'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 mb-7">
                {loopSteps.map((step, idx) => (
                  <div
                    key={step.num}
                    className="p-4 rounded-xl bg-[#060A14] border border-white/[0.08] flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono font-semibold text-[#E5D3B3] tabular-nums">
                        {step.num}
                      </span>
                      {idx < loopSteps.length - 1 && (
                        <FlowArrow className="w-3.5 h-3.5 text-[#7C8EA6] hidden xl:block" />
                      )}
                    </div>
                    <div className="text-sm font-bold text-[#F8FAFC]">{step.title}</div>
                    <div className="text-xs text-[#94A3B8] mt-0.5">{step.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-5 border-t border-white/[0.08] text-xs text-[#CBD5E1]">
              <span className="inline-flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#E5D3B3]" />
                {isAr ? 'قاعدة بيانات موحدة' : 'Unified customer database'}
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#E5D3B3]" />
                {isAr ? 'دعم مدى و Apple Pay' : 'Mada & Apple Pay support'}
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#E5D3B3]" />
                {isAr ? 'إعداد وتسليم خلال 48 ساعة' : '48h Done-For-You launch'}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EcosystemComparisonSection;
