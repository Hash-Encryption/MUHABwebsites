import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const AuthoritySection: React.FC = () => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const items = isAr
    ? [
        {
          metric: '100%',
          title: 'توافق كامل مع الجوال',
          desc: 'تجربة سريعة وواضحة على جميع أحجام الشاشات والهواتف.',
        },
        {
          metric: '< 0.8s',
          title: 'سرعة تحميل عالية',
          desc: 'هندسة خفيفة بدون قوالب ثقيلة لفتح الصفحات فوراً.',
        },
        {
          metric: 'Mada',
          title: 'بوابات الدفع السعودية',
          desc: 'تكامل مباشر مع مدى و Apple Pay لتجربة طلب ودفع سريعة.',
        },
        {
          metric: 'SEO',
          title: 'تهيئة محركات البحث',
          desc: 'بنية دلالية نظيفة تعزز ظهور علامتك في نتائج جوجل المحلية.',
        },
      ]
    : [
        {
          metric: '100%',
          title: 'Mobile-First Responsive',
          desc: 'Clean, thumb-friendly experience across phones, tablets, and desktops.',
        },
        {
          metric: '< 0.8s',
          title: 'Sub-Second Load Speed',
          desc: 'Lean edge-delivered architecture with zero heavy template bloat.',
        },
        {
          metric: 'Mada',
          title: 'Saudi Payment Rails',
          desc: 'Direct integration with Mada and Apple Pay for smooth checkout.',
        },
        {
          metric: 'SEO',
          title: 'Local Search Architecture',
          desc: 'Semantic structure engineered for strong Saudi Google visibility.',
        },
      ];

  return (
    <section className="relative py-16 sm:py-24 bg-[#060A14] px-4 sm:px-6 lg:px-8 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl text-start mb-10">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E5D3B3] mb-2">
            {isAr ? 'المعايير الهندسية' : 'Engineering Standards'}
          </p>
          <h2
            className={`text-2xl sm:text-3xl font-bold text-[#F8FAFC] text-balance ${
              isAr ? 'leading-[1.25]' : 'leading-[1.15] tracking-tight'
            }`}
          >
            {isAr ? 'بنية تقنية بمواصفات السوق السعودي' : 'Built for Saudi commerce speed and reliability.'}
          </h2>
        </div>

        {/* Hairline 4-Column Specification Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-white/[0.08]">
          {items.map((item) => (
            <div
              key={item.title}
              className="py-7 sm:px-6 first:sm:ps-0 last:sm:pe-0 text-start"
            >
              <span className="block text-2xl font-bold text-[#E5D3B3] tabular-nums mb-2">
                {item.metric}
              </span>
              <h3 className="text-sm font-bold text-[#F8FAFC] mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AuthoritySection;
