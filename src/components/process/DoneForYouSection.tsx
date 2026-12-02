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
          title: 'اختر باقتك (30 ثانية)',
          desc: 'اختر الباقة وأدخل اسمك ورقمك فقط بدون أي نماذج طويلة.',
        },
        {
          num: '02',
          title: 'محادثة واتساب مباشرة',
          desc: 'أرسل لنا شعارك ومنيوك بدون إنشاء حسابات أو تعقيد.',
        },
        {
          num: '03',
          title: 'نطلق نظامك خلال 48 ساعة',
          desc: 'فريق مهاب يجهز كل شيء ويسلمك النظام جاهزاً للعمل.',
        },
      ]
    : [
        {
          num: '01',
          title: 'Pick Your Package (30s)',
          desc: 'Select your tier and enter only your name and mobile number.',
        },
        {
          num: '02',
          title: 'Direct WhatsApp Concierge',
          desc: 'Send us your logo and menu directly with zero account signups.',
        },
        {
          num: '03',
          title: 'Live Within 48 Hours',
          desc: 'Our team configures everything and hands over your ready system.',
        },
      ];

  return (
    <section className="relative py-16 sm:py-20 bg-[#050706] px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-semibold text-[#84FF00] mb-2">
            {isAr ? 'بدون أي تعقيد تقني' : 'ZERO SELF-SETUP HASSLE'}
          </p>
          <h2
            className={`text-2xl sm:text-3xl font-black text-[#F5F5F7] text-balance ${
              isAr ? 'leading-[1.25]' : 'leading-tight tracking-tight'
            }`}
          >
            {isAr ? 'نجهز لك كل شيء' : 'We Set Up Everything For You'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="apple-card p-6 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-xs font-bold font-mono tabular-nums text-[#84FF00] mb-3">
                  {step.num}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#F5F5F7] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoneForYouSection;
