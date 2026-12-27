import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { muhabConfig } from '../../config/muhabConfig';
import { ChevronDown, MessageSquare, Phone, ExternalLink } from 'lucide-react';

export const ContactHubFaqSection: React.FC = () => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = isAr
    ? [
        {
          q: 'هل يمكنني الإبقاء على نظام الكاشير الحالي؟',
          a: 'نعم، باقة النمو (150 ر.س/شهرياً) تعمل بجانب نظام الكاشير الحالي لديك لتمنحك تقييمي ونظام الطلبات المباشرة للكاشير والرابط الموحد دون تغيير الكاشير.',
        },
        {
          q: 'ما الذي يقدمه نظام فودس تحديداً؟',
          a: 'فودس يركز على سرعة تشغيل المطاعم والكافيهات: كاشير سحابي سريع، طلب مباشر من الطاولة عبر QR، وتوجيه فوري للطلبات لشاشة المطبخ بدون أي عمولة على الطلبات.',
        },
        {
          q: 'هل توجد أي عمولة خفية على الطلبات؟',
          a: 'لا، عمولة مهاب على طلباتك هي 0% دائماً. تدفع فقط الاشتراك الشهري أو السنوي المعلن.',
        },
        {
          q: 'كم يستغرق إطلاق النظام؟',
          a: 'باقة النمو والمنظومة الكاملة تُجهز وتُسلّم لك جاهزة خلال 24 إلى 48 ساعة. أما المواقع المخصصة بالكامل فتستغرق من 7 إلى 14 يوماً حسب حجم المشروع.',
        },
        {
          q: 'هل أستطيع شراء تقييمي منفرداً ثم الترقية لاحقاً؟',
          a: 'نعم. يمكنك البدء بتقييمي منفرداً (149 ر.س/شهرياً) أو بوينت باس، والترقية للمنظومة الكاملة في أي وقت.',
        },
        {
          q: 'هل أملك النطاق وبيانات عملائي بالكامل؟',
          a: 'نعم، تملك 100% من النطاق (الدومين)، قاعدة بيانات عملائك، والكود المصدري لموقعك المخصص.',
        },
      ]
    : [
        {
          q: 'Can I keep my current POS system?',
          a: 'Yes. MUHAB Growth (150 SAR/mo) runs right alongside your existing POS, adding Taqyeemi, direct cashier ordering, and your unified Smart Bio Link with zero disruption.',
        },
        {
          q: 'What does Foodus focus on?',
          a: 'Foodus is built strictly for fast POS ordering, QR table ordering, live kitchen display routing, and faster floor turnover with 0% order commission.',
        },
        {
          q: 'Are there any hidden per-order commissions?',
          a: 'Never. MUHAB charges 0% commission on your orders. You only pay the transparent subscription rate shown above.',
        },
        {
          q: 'How long does launch take?',
          a: 'Growth and Full OS packages are configured and delivered within 24 to 48 hours. Custom Flagship Websites take 7 to 14 days.',
        },
        {
          q: 'Can I start with Taqyeemi standalone and upgrade later?',
          a: 'Yes. You can activate Taqyeemi standalone (149 SAR/mo) today and upgrade to MUHAB Full OS anytime.',
        },
        {
          q: 'Do I own my domain and customer data?',
          a: '100%. You retain full ownership of your domain, customer database, and custom website source code.',
        },
      ];

  const handoffSteps = isAr
    ? [
        'اختر باقتك وأرسل اسمك ورقم جوالك',
        'شارك شعارك وقائمتك عبر واتساب',
        'يجهز فريق مهاب كل شيء خلال 48 ساعة',
      ]
    : [
        'Pick your package with name and phone',
        'Send your logo and menu on WhatsApp',
        'Our team configures and launches in 48h',
      ];

  const directWhatsAppUrl = `https://wa.me/${muhabConfig.whatsappNumber}?text=${encodeURIComponent(
    isAr
      ? 'السلام عليكم فريق مهاب، أود استشارة سريعة لاختيار الباقة الأنسب لنشاطي.'
      : 'Hi MUHAB team, I would like quick advice on choosing the best package for my business.'
  )}`;

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[#060A14] px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-7 text-start">
          <h2
            className={`text-2xl sm:text-3xl font-bold text-[#F8FAFC] mb-6 text-balance ${
              isAr ? 'leading-[1.25]' : 'leading-[1.15] tracking-tight'
            }`}
          >
            {isAr ? 'الأسئلة الشائعة' : 'Frequently asked questions'}
          </h2>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full min-h-[52px] flex items-center justify-between gap-4 py-5 text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E5D3B3]"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#F8FAFC]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E5D3B3]' : 'text-[#8B9BB4]'
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="editorial-surface-featured p-6 sm:p-8 text-start">
            <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2">
              {isAr ? 'نجهز لك كل شيء خلال 48 ساعة' : 'Live within 48 hours'}
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
              {isAr
                ? 'بدون نماذج تسجيل طويلة. تواصل مباشرة عبر واتساب أو الهاتف وسنبدأ الإعداد فوراً.'
                : 'No self-serve signup forms. Message us on WhatsApp or call to start setup immediately.'}
            </p>

            <ol className="space-y-2.5 mb-7 pb-6 border-b border-white/[0.08]">
              {handoffSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-xs sm:text-sm text-[#CBD5E1]">
                  <span className="font-mono font-semibold text-[#E5D3B3] tabular-nums shrink-0">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="space-y-3">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] py-3 px-5 rounded-lg bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isAr ? 'محادثة واتساب مباشرة' : 'Chat on WhatsApp'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={muhabConfig.telHref}
                dir="ltr"
                className="w-full min-h-[46px] py-3 px-5 rounded-lg bg-[#060A14] hover:bg-[#101829] border border-white/[0.14] text-[#F8FAFC] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
              >
                <Phone className="w-4 h-4 text-[#E5D3B3]" />
                <span>{muhabConfig.formattedPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHubFaqSection;
