import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { Smartphone, Zap, ShieldCheck, Search } from 'lucide-react';

export const AuthoritySection: React.FC = () => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const items = isAr
    ? [
        {
          icon: Smartphone,
          title: 'استجابة فائقة 100%',
          desc: 'تصميم يضع شاشة الجوال أولاً لضمان تجربة سلسة على جميع الأجهزة.',
        },
        {
          icon: Zap,
          title: 'سرعة أقل من 0.8 ثانية',
          desc: 'هندسة خفيفة بدون قوالب ثقيلة لفتح الصفحات والمنيو في أجزاء من الثانية.',
        },
        {
          icon: ShieldCheck,
          title: 'تكامل مدى و Apple Pay و ZATCA',
          desc: 'جاهزية كاملة لبوابات الدفع السعودية ومتطلبات الفوترة الإلكترونية.',
        },
        {
          icon: Search,
          title: 'تصدر محركات البحث SEO',
          desc: 'بنية برمجية نظيفة ترفع ظهور علامتك وفروعك في نتائج جوجل المحلية.',
        },
      ]
    : [
        {
          icon: Smartphone,
          title: '100% Mobile-First Responsive',
          desc: 'Engineered for thumb-friendly speed across every phone, tablet, and desktop.',
        },
        {
          icon: Zap,
          title: '< 0.8s Sub-Second Load',
          desc: 'Lean edge-delivered architecture with zero heavy template bloat.',
        },
        {
          icon: ShieldCheck,
          title: 'Mada, Apple Pay & ZATCA',
          desc: 'Native Saudi payment rails and compliant e-invoicing readiness.',
        },
        {
          icon: Search,
          title: 'Search & Local SEO Authority',
          desc: 'Clean semantic structure built to rank your brand on Saudi Google search.',
        },
      ];

  return (
    <section className="relative py-16 sm:py-24 bg-[#050706] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-semibold text-[#84FF00] mb-2">
            {isAr ? 'المعايير الهندسية والامتثال' : 'TECHNICAL AUTHORITY & COMPLIANCE'}
          </p>
          <h2
            className={`text-2xl sm:text-3xl font-black text-[#F5F5F7] text-balance ${
              isAr ? 'leading-[1.25]' : 'leading-tight tracking-tight'
            }`}
          >
            {isAr ? 'بنية تقنية بمواصفات السوق السعودي' : 'Engineered for Saudi Commerce Standards'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="apple-card p-6"
              >
                <div className="w-10 h-10 rounded-2xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#84FF00]" />
                </div>
                <h3 className="text-base font-bold text-[#F5F5F7] mb-2 tabular-nums">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AuthoritySection;
