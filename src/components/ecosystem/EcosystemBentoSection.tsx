import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { muhabConfig } from '../../config/muhabConfig';
import {
  CreditCard,
  Wallet,
  Star,
  Bell,
  ExternalLink,
  CheckCircle2,
  ArrowDown,
  Plus,
} from 'lucide-react';

export const EcosystemBentoSection: React.FC = () => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  // Interactive demo states
  const [foodusPaid, setFoodusPaid] = useState(false);
  const [walletStamps, setWalletStamps] = useState(4);
  const [selectedRating, setSelectedRating] = useState<number>(5);
  const [pagerStep, setPagerStep] = useState<0 | 1 | 2>(1);

  const scrollToPricing = () => {
    const el = document.querySelector('#pricing');
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="ecosystem" className="relative py-20 sm:py-28 bg-[#050706] px-4 sm:px-6 lg:px-8 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs font-semibold text-[#84FF00] mb-3">
            {isAr ? 'معاينة حية للمنظومة' : 'LIVE ECOSYSTEM DEMOS'}
          </p>
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-black text-[#F5F5F7] mb-3 text-balance ${
              isAr ? 'leading-[1.25]' : 'leading-tight tracking-tight'
            }`}
          >
            {isAr ? 'أربعة تطبيقات مترابطة تعمل كنظام واحد' : 'Four Connected Apps. One Seamless Experience.'}
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] text-pretty">
            {isAr
              ? 'جرّب التفاعل المباشر مع كل تطبيق أدناه قبل اختيار باقتك.'
              : 'Interact with each live product preview below before choosing your package.'}
          </p>
        </div>

        {/* 2x2 Apple-style Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* 1. Foodus */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="apple-card p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-[#84FF00]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#F5F5F7]">
                      {isAr ? 'فودس (Foodus)' : 'Foodus'}
                    </h3>
                    <p className="text-xs text-[#71717A]">
                      {isAr ? 'بديل Foodics + Qlub' : 'POS + QR Menu + Table Pay'}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-[11px] font-medium text-[#A1A1AA]">
                  {isAr ? 'كاشير + دفع طاولة' : 'Core POS'}
                </span>
              </div>

              <p className="text-sm text-[#A1A1AA] mb-5">
                {isAr
                  ? 'نقاط بيع سحابية ومنيو QR ذكي يتيح للعميل الطلب والدفع على الطاولة بضغطة Apple Pay دون انتظار الفاتورة.'
                  : 'Cloud POS and smart QR menu letting guests order and pay at the table via Apple Pay in seconds.'}
              </p>

              {/* Interactive Foodus Demo */}
              <div className="rounded-2xl bg-[#0B0E0D] border border-white/[0.08] p-4 mb-5">
                <div className="flex items-center justify-between text-xs text-[#A1A1AA] mb-3">
                  <span>{isAr ? 'طاولة #07 • فاتورة مفتوحة' : 'Table #07 • Open Check'}</span>
                  <span className="font-mono tabular-nums text-[#F5F5F7]">68.00 SAR</span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#71717A] mb-4 pb-3 border-b border-white/[0.06]">
                  <span>{isAr ? '2× لاتيه مثلج + 1× كرواسون' : '2x Iced Latte + 1x Croissant'}</span>
                  <span>0% {isAr ? 'عمولة' : 'Fee'}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setFoodusPaid((prev) => !prev)}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    foodusPaid
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-[#84FF00] text-[#050706] hover:bg-[#99ff33]'
                  }`}
                >
                  {foodusPaid ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{isAr ? 'تم الدفع بنجاح عبر Apple Pay ✓' : 'Paid via Apple Pay ✓'}</span>
                    </>
                  ) : (
                    <span>{isAr ? 'جرّب الدفع الفوري على الطاولة' : 'Simulate Instant Table Pay'}</span>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={scrollToPricing}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#84FF00] hover:underline cursor-pointer"
              >
                <span>{isAr ? 'مشمول في الباقة الكاملة' : 'Included in Full OS'}</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

          {/* 2. PointPass */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="apple-card p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-[#84FF00]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#F5F5F7]">
                      {isAr ? 'بوينت باس (PointPass)' : 'PointPass'}
                    </h3>
                    <p className="text-xs text-[#71717A]">
                      {isAr ? 'Apple & Google Wallet' : 'Apple & Google Wallet Loyalty'}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#84FF00]/10 border border-[#84FF00]/25 text-[11px] font-semibold text-[#84FF00]">
                  {isAr ? 'مشمول مجاناً ضمن باقات مهاب' : 'Free in MUHAB Bundles'}
                </span>
              </div>

              <p className="text-sm text-[#A1A1AA] mb-5">
                {isAr
                  ? 'بطاقة ولاء رقمية داخل محفظة Apple و Google بدون تحميل أي تطبيق، مع إشعارات قفل الشاشة التلقائية.'
                  : 'Digital loyalty cards inside Apple & Google Wallet with zero app downloads and lock-screen push alerts.'}
              </p>

              {/* Interactive Wallet Card Preview */}
              <div className="rounded-2xl bg-gradient-to-br from-[#111915] to-[#080B0A] border border-white/[0.1] p-4 mb-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#F5F5F7]">
                    {isAr ? 'بطاقة الولاء • Apple Wallet' : 'Loyalty Pass • Apple Wallet'}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-[#84FF00]">
                    {walletStamps} / 6
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-2 mb-4">
                  {[1, 2, 3, 4, 5, 6].map((slot) => (
                    <div
                      key={slot}
                      className={`h-8 rounded-lg flex items-center justify-center text-xs font-bold border ${
                        slot <= walletStamps
                          ? 'bg-[#84FF00]/20 border-[#84FF00]/40 text-[#84FF00]'
                          : 'bg-white/[0.03] border-white/[0.08] text-[#71717A]'
                      }`}
                    >
                      {slot <= walletStamps ? '✓' : slot}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setWalletStamps((prev) => (prev >= 6 ? 1 : prev + 1))}
                  className="w-full py-2 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-[#F5F5F7] text-xs font-semibold transition-colors cursor-pointer"
                >
                  {walletStamps >= 6
                    ? isAr
                      ? '🎉 اكتملت المكافأة! (إعادة التجربة)'
                      : '🎉 Reward Unlocked! (Reset Demo)'
                    : isAr
                    ? '+ أضف ختم زيارة للبطاقة'
                    : '+ Stamp Loyalty Visit'}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={scrollToPricing}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#84FF00] hover:underline cursor-pointer"
              >
                <span>{isAr ? 'مشمول في الباقات' : 'Included in Packages'}</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <a
                href={muhabConfig.pointPassUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#A1A1AA] hover:text-[#F5F5F7]"
              >
                <span>{isAr ? 'موقع بوينت باس' : 'PointPass Site'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </motion.div>

          {/* 3. Taqyeemi */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="apple-card p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center">
                    <Star className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#F5F5F7]">
                      {isAr ? 'تقييمي (Taqyeemi)' : 'Taqyeemi'}
                    </h3>
                    <p className="text-xs text-[#71717A]">
                      {isAr ? 'فلترة تقييمات NFC / QR' : 'Smart NFC/QR Review Funnel'}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-[11px] font-medium text-[#A1A1AA]">
                  {isAr ? 'شراء وتفعيل مباشر عبر مهاب' : 'Direct via MUHAB'}
                </span>
              </div>

              <p className="text-sm text-[#A1A1AA] mb-5">
                {isAr
                  ? 'بمسحة واحدة يوجه العملاء السعداء (4-5 نجوم) لخرائط جوجل، ويحول الملاحظات السلبية (1-3 نجوم) للوحة خاصة.'
                  : 'One tap routes happy guests (4–5★) straight to Google Maps, while 1–3★ feedback goes to your private dashboard.'}
              </p>

              {/* Interactive Rating Funnel Preview */}
              <div className="rounded-2xl bg-[#0B0E0D] border border-white/[0.08] p-4 mb-5">
                <div className="flex items-center justify-center gap-2 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setSelectedRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= selectedRating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-[#71717A]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <div
                  className={`text-center text-xs font-semibold py-2 px-3 rounded-xl border ${
                    selectedRating >= 4
                      ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                      : 'bg-amber-500/10 border-amber-500/25 text-amber-300'
                  }`}
                >
                  {selectedRating >= 4
                    ? isAr
                      ? 'توجيه فوري إلى خرائط جوجل (تقييم عام 5★)'
                      : 'Routed to Google Maps (Public 5★ Review)'
                    : isAr
                    ? 'توجيه إلى نموذج ملاحظات خاص بالإدارة'
                    : 'Routed to Private Manager Feedback'}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={scrollToPricing}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#84FF00] hover:underline cursor-pointer"
              >
                <span>{isAr ? 'مشمول أو متاح منفرداً' : 'Bundled or Standalone'}</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

          {/* 4. MUHAB Pagers */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="apple-card p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center">
                    <Bell className="w-5 h-5 text-[#84FF00]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#F5F5F7]">
                      {isAr ? 'بيجر مهاب (Pagers)' : 'MUHAB Pagers'}
                    </h3>
                    <p className="text-xs text-[#71717A]">
                      {isAr ? 'إشعارات ويب بدون أجهزة' : 'Hardware-Free Web Alerts'}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-[11px] font-medium text-[#A1A1AA]">
                  {isAr ? 'مشمول في باقات مهاب' : 'Included in Bundles'}
                </span>
              </div>

              <p className="text-sm text-[#A1A1AA] mb-5">
                {isAr
                  ? 'وداعاً لأجهزة النداء البلاستيكية. يتتبع العميل حالة طلبه مباشرة من متصفح الجوال ويستلم تنبيهاً فور جاهزيته.'
                  : 'Eliminate plastic buzzers. Guests track live order status in their mobile browser and get notified when ready.'}
              </p>

              {/* Interactive Order Status Mockup */}
              <div className="rounded-2xl bg-[#0B0E0D] border border-white/[0.08] p-4 mb-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#F5F5F7] tabular-nums">
                    {isAr ? 'طلب #42' : 'Order #42'}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      pagerStep === 2
                        ? 'bg-[#84FF00]/20 text-[#84FF00]'
                        : 'bg-white/[0.06] text-[#A1A1AA]'
                    }`}
                  >
                    {pagerStep === 0
                      ? isAr
                        ? 'تم الاستلام'
                        : 'Received'
                      : pagerStep === 1
                      ? isAr
                        ? 'قيد التحضير'
                        : 'Preparing'
                      : isAr
                      ? 'جاهز للاستلام 🔔'
                      : 'Ready for Pickup 🔔'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPagerStep((prev) => ((prev + 1) % 3) as 0 | 1 | 2)}
                  className="w-full py-2 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-[#F5F5F7] text-xs font-semibold transition-colors cursor-pointer"
                >
                  {isAr ? 'تحديث حالة الطلب ←' : 'Advance Order Status →'}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={scrollToPricing}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#84FF00] hover:underline cursor-pointer"
              >
                <span>{isAr ? 'مشمول في الباقات' : 'Included in Packages'}</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Future Expansion Footer Strip */}
        <div className="mt-8 apple-card p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-start">
            <div className="w-9 h-9 rounded-xl bg-[#84FF00]/15 border border-[#84FF00]/30 flex items-center justify-center shrink-0">
              <Plus className="w-4 h-4 text-[#84FF00]" />
            </div>
            <p className="text-sm font-semibold text-[#F5F5F7]">
              {isAr
                ? 'مستقبل يتوسع معك: أي تطبيق جديد تطلقه مهاب ينضم لمنظومتك بضغطة زر'
                : 'Future-Proof Expansion: Every new MUHAB module connects to your ecosystem in one click'}
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToPricing}
            className="shrink-0 px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-[#84FF00] hover:text-[#050706] text-[#F5F5F7] border border-white/[0.1] text-xs font-bold transition-all cursor-pointer"
          >
            {isAr ? 'اختر باقتك الآن' : 'Choose Your Package'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default EcosystemBentoSection;
