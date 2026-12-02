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
          a: 'نعم، باقة النمو (449 ر.س/شهرياً) تعمل بجانب نظام الكاشير الحالي لديك لتمنحك تقييمي وبوينت باس والبيجر الرقمي فوراً دون تغيير الكاشير.',
        },
        {
          q: 'ما الفرق بين فودس وبين Foodics و Qlub؟',
          a: 'فودس يجمع الكاشير السحابي (مثل Foodics) مع منيو QR والدفع الفوري على الطاولة (مثل Qlub) في اشتراك واحد، مع ربط تلقائي بالولاء والتقييمات و0% عمولة على الطلبات.',
        },
        {
          q: 'هل توجد أي عمولة خفية على الطلبات؟',
          a: 'لا، عمولة مهاب على طلباتك هي 0% دائماً. تدفع فقط الاشتراك الشهري أو السنوي الواضح، ورسوم بوابات الدفع البنكية (مدى/Apple Pay) تذهب مباشرة لحسابك.',
        },
        {
          q: 'كم يستغرق إطلاق النظام؟',
          a: 'باقة النمو والمنظومة الكاملة تُجهز وتُسلّم لك جاهزة خلال 24 إلى 48 ساعة. أما المواقع المخصصة بالكامل فتستغرق من 7 إلى 14 يوماً حسب حجم المشروع.',
        },
        {
          q: 'هل أستطيع شراء تقييمي منفرداً ثم الترقية لاحقاً؟',
          a: 'بالتأكيد. يمكنك البدء بتقييمي منفرداً (149 ر.س/شهرياً) أو بوينت باس، والترقية للمنظومة الكاملة في أي وقت بضغطة زر.',
        },
        {
          q: 'هل أملك النطاق وبيانات عملائي بالكامل؟',
          a: 'نعم، تملك 100% من النطاق (الدومين)، قاعدة بيانات عملائك، والكود المصدري لموقعك المخصص دون أي احتكار.',
        },
      ]
    : [
        {
          q: 'Can I keep my current POS system?',
          a: 'Yes. MUHAB Growth (449 SAR/mo) works right alongside your existing POS, adding Taqyeemi, PointPass, and Web Pagers with zero disruption.',
        },
        {
          q: 'How is Foodus different from Foodics and Qlub?',
          a: 'Foodus combines cloud POS with QR ordering and instant table checkout in one unified system, auto-synced with loyalty and reviews at 0% order commission.',
        },
        {
          q: 'Are there any hidden per-order commissions?',
          a: 'Never. MUHAB charges 0% commission on your orders. You only pay your transparent plan rate plus standard Mada/Apple Pay bank processing.',
        },
        {
          q: 'How long does launch take?',
          a: 'Growth and Full OS packages are configured and launched Done-For-You within 24–48 hours. Custom Flagship Websites take 7–14 days.',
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

  const directWhatsAppUrl = `https://wa.me/${muhabConfig.whatsappNumber}?text=${encodeURIComponent(
    isAr
      ? 'السلام عليكم فريق مهاب، أود استشارة سريعة لاختيار الباقة الأنسب لنشاطي.'
      : 'Hi MUHAB team, I would like quick advice on choosing the best package for my business.'
  )}`;

  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-[#050706] px-4 sm:px-6 lg:px-8 scroll-mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Right (RTL): 6 Clean Expandable FAQs */}
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold text-[#84FF00] mb-2">
            {isAr ? 'إجابات صريحة' : 'STRAIGHT ANSWERS'}
          </p>
          <h2
            className={`text-2xl sm:text-3xl font-black text-[#F5F5F7] mb-6 text-balance ${
              isAr ? 'leading-[1.25]' : 'leading-tight tracking-tight'
            }`}
          >
            {isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </h2>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="apple-card overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-start cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#F5F5F7]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#A1A1AA] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#84FF00]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed border-t border-white/[0.06] pt-3">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Left (RTL): Glowing Dark-Glass Direct Contact Card */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="apple-card-featured p-6 sm:p-8">
            <p className="text-xs font-semibold text-[#84FF00] mb-2">
              {isAr ? 'تواصل مباشر بدون نماذج' : 'DIRECT CONCIERGE'}
            </p>
            <h3 className="text-2xl font-black text-[#F5F5F7] mb-3">
              {isAr ? 'محتار أي باقة تناسب نشاطك؟' : 'Not sure which package fits your venue?'}
            </h3>
            <p className="text-sm text-[#A1A1AA] leading-relaxed mb-7">
              {isAr
                ? 'تحدث مباشرة مع فريق مهاب على واتساب أو بالاتصال الهاتفي لنرشح لك الحل الأنسب خلال دقائق.'
                : 'Message our team directly on WhatsApp or call us now for a tailored recommendation in minutes.'}
            </p>

            <div className="space-y-3">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-[#84FF00] hover:bg-[#99ff33] text-[#050706] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-[0_0_28px_rgba(132,255,0,0.28)] hover:-translate-y-0.5 active:scale-[0.98] transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isAr ? 'تحدث معنا مباشرة على واتساب' : 'Chat Directly on WhatsApp'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={muhabConfig.telHref}
                dir="ltr"
                className="w-full py-3.5 px-6 rounded-full bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.12] text-[#F5F5F7] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#84FF00]" />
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
