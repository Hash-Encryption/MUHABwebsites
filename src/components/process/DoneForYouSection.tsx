import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

export const DoneForYouSection: React.FC = () => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const steps = isAr
    ? [
        {
          num: '01',
          title: 'اختر باقتك',
          desc: 'حدد الباقة المناسبة وأدخل اسمك ورقم جوالك فقط بدون أي نماذج طويلة.',
        },
        {
          num: '02',
          title: 'تنسيق مباشر عبر واتساب',
          desc: 'أرسل شعارك وقائمتك عبر محادثة واتساب مباشرة بدون تسجيل حسابات.',
        },
        {
          num: '03',
          title: 'نطلق نظامك خلال 48 ساعة',
          desc: 'فريق مهاب يجهز الإعدادات بالكامل ويسلمك المنظومة جاهزة للتشغيل.',
        },
      ]
    : [
        {
          num: '01',
          title: 'Select your package',
          desc: 'Pick the tier that fits your venue and share only your name and phone number.',
        },
        {
          num: '02',
          title: 'WhatsApp concierge handoff',
          desc: 'Send your logo and menu directly in WhatsApp with zero self-serve signup.',
        },
        {
          num: '03',
          title: 'Live within 48 hours',
          desc: 'Our team configures every module and delivers your workspace ready to operate.',
        },
      ];

  return (
    <section className="relative py-20 sm:py-24 bg-[#060A14] px-4 sm:px-6 lg:px-8 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl text-start mb-12">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E5D3B3] mb-2">
            {isAr ? 'آلية التفعيل' : 'Done-For-You Onboarding'}
          </p>
          <h2
            className={`text-2xl sm:text-3xl font-bold text-[#F8FAFC] text-balance ${
              isAr ? 'leading-[1.25]' : 'leading-[1.15] tracking-tight'
            }`}
          >
            {isAr ? 'نجهز لك كل شيء بدون عناء تقني' : 'We handle the entire setup for you.'}
          </h2>
        </div>

        {/* Clean Horizontal Numbered Editorial Rail */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/[0.08] divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-white/[0.08]">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="py-7 md:px-7 first:md:ps-0 last:md:pe-0 text-start"
            >
              <span className="inline-block text-xs font-mono font-semibold text-[#E5D3B3] tabular-nums mb-3">
                {step.num}
              </span>
              <h3 className="text-lg font-bold text-[#F8FAFC] mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoneForYouSection;
