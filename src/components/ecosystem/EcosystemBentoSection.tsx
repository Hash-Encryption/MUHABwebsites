import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { muhabConfig } from '../../config/muhabConfig';
import { Star, ExternalLink, Check, Clock, ArrowUpRight } from 'lucide-react';

interface EcosystemBentoSectionProps {
  onOpenContact?: (packageId: string) => void;
}

export const EcosystemBentoSection: React.FC<EcosystemBentoSectionProps> = ({ onOpenContact }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [kitchenStage, setKitchenStage] = useState<0 | 1 | 2>(0);
  const [walletStamps, setWalletStamps] = useState(4);
  const [selectedRating, setSelectedRating] = useState<number>(5);
  const [pagerStep, setPagerStep] = useState<0 | 1 | 2>(1);

  const stageLabel = isAr
    ? ['طلب جديد', 'قيد التحضير', 'جاهز للصالة']
    : ['New Order', 'In Prep', 'Ready for Runner'];

  const actionLabel = isAr
    ? ['إرسال للمطبخ', 'تحديد كجاهز', 'إعادة العرض']
    : ['Route to Kitchen', 'Mark Ready', 'Reset Order'];

  const scrollToPricing = () => {
    const el = document.querySelector('#pricing');
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="ecosystem"
      className="relative bg-[#060A14] px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Chapter 1: Foodus Full-Width Tablet POS + Kitchen Display Split */}
        <div className="py-20 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center border-b border-white/[0.08]">
          <div className="lg:col-span-5 text-start">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mb-4 tracking-tight">
              {isAr ? 'فودس (Foodus)' : 'Foodus'}
            </h2>
            <p className="text-base text-[#94A3B8] leading-relaxed mb-6">
              {isAr
                ? 'نظام كاشير سريع وطلب مباشر من الطاولة عبر QR. كل طلب ينتقل فوراً إلى شاشة المطبخ لتسريع التشغيل وتنظيم الصالة.'
                : 'Fast cloud POS and QR table ordering. Every item moves directly to the kitchen display for quicker floor turnover and organized service.'}
            </p>
            <ul className="space-y-2.5 mb-8 text-sm text-[#CBD5E1]">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#E5D3B3] shrink-0" />
                <span>{isAr ? 'منيو QR وطلب مباشر من الطاولة' : 'Direct QR menu and table ordering'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#E5D3B3] shrink-0" />
                <span>{isAr ? 'توجيه فوري بين الكاشير وشاشة المطبخ' : 'Instant routing between POS and kitchen screen'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#E5D3B3] shrink-0" />
                <span>{isAr ? '0% عمولة على جميع الطلبات' : '0% commission on every order'}</span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => (onOpenContact ? onOpenContact('muhab-full-os') : scrollToPricing())}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14] text-xs font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060A14]"
              >
                {isAr ? 'اطلب تفعيل فودس' : 'Activate Foodus'}
              </button>
              <button
                type="button"
                onClick={scrollToPricing}
                className="min-h-[44px] px-4 py-2.5 rounded-lg border border-white/[0.14] hover:border-white/[0.24] text-[#CBD5E1] hover:text-[#F8FAFC] text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
              >
                {isAr ? 'ضمن المنظومة الكاملة' : 'Included in Full OS'}
              </button>
            </div>
          </div>

          {/* Realistic Dual-Pane POS + KDS Workspace */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#0B1120] border border-white/[0.1] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-[#060A14] border-b border-white/[0.08] text-xs">
                <span className="font-bold text-[#F8FAFC]">
                  {isAr ? 'شاشة الكاشير والمطبخ' : 'POS & Kitchen Display'}
                </span>
                <span className="text-[#E5D3B3] font-medium tabular-nums">
                  {stageLabel[kitchenStage]}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-white/[0.08]">
                {/* Floor Order Pane */}
                <div className="p-5 text-start">
                  <p className="text-[11px] font-semibold text-[#8B9BB4] mb-3">
                    {isAr ? 'طلب الصالة' : 'Floor Ticket'}
                  </p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-[#F8FAFC] tabular-nums">
                      {isAr ? 'طاولة #07' : 'Table #07'}
                    </span>
                    <span className="text-[11px] text-[#8B9BB4]">QR</span>
                  </div>
                  <div className="space-y-2.5 text-sm border-t border-white/[0.06] pt-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[#F8FAFC]">{isAr ? '2× لاتيه مثلج' : '2× Iced Latte'}</span>
                      <span className="text-xs text-[#8B9BB4]">{isAr ? 'بار' : 'Bar'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#F8FAFC]">{isAr ? '1× كرواسون زبدة' : '1× Croissant'}</span>
                      <span className="text-xs text-[#8B9BB4]">{isAr ? 'مخبز' : 'Bakery'}</span>
                    </div>
                  </div>
                </div>

                {/* Kitchen Queue Pane */}
                <div className="p-5 bg-[#060A14]/45 flex flex-col justify-between gap-4 text-start">
                  <div>
                    <p className="text-[11px] font-semibold text-[#8B9BB4] mb-3">
                      {isAr ? 'حالة التحضير' : 'Kitchen Queue'}
                    </p>
                    <div className="space-y-2">
                      {[
                        isAr ? 'استلام الطلب على الكاشير' : 'Received on POS',
                        isAr ? 'تحضير في المطبخ' : 'Preparing at station',
                        isAr ? 'جاهز للتقديم للصالة' : 'Ready for floor runner',
                      ].map((stepText, idx) => (
                        <div
                          key={stepText}
                          className={`flex items-center gap-2.5 text-xs ${
                            idx <= kitchenStage ? 'text-[#F8FAFC]' : 'text-[#64748B]'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              idx <= kitchenStage ? 'bg-[#E5D3B3]' : 'bg-white/[0.15]'
                            }`}
                          />
                          <span>{stepText}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setKitchenStage((prev) => ((prev + 1) % 3) as 0 | 1 | 2)}
                    className={`w-full min-h-[44px] rounded-lg text-xs font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] ${
                      kitchenStage === 2
                        ? 'bg-[#101829] border border-[#E5D3B3]/40 text-[#E5D3B3]'
                        : 'bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14]'
                    }`}
                  >
                    {actionLabel[kitchenStage]}
                  </button>
                </div>
              </div>

              <div className="px-4 py-2.5 bg-[#060A14] border-t border-white/[0.08] flex items-center gap-2 text-xs text-[#8B9BB4]">
                <Clock className="w-3.5 h-3.5 text-[#E5D3B3]" />
                <span>
                  {isAr
                    ? 'تحديث فوري بين الطاولة والكاشير وشاشة المطبخ'
                    : 'Live sync across table QR, POS, and kitchen screen'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter 2: PointPass Reversed Asymmetric Split with Wallet Sheet */}
        <div className="py-20 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center border-b border-white/[0.08]">
          {/* Visual on Start */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="max-w-md mx-auto lg:mx-0 space-y-3">
              {/* Simulated Lock-Screen Push Banner */}
              <div className="rounded-xl bg-[#0B1120] border border-white/[0.08] px-4 py-3 flex items-center justify-between text-start">
                <div>
                  <p className="text-[11px] font-semibold text-[#E5D3B3]">PointPass</p>
                  <p className="text-xs text-[#F8FAFC]">
                    {walletStamps >= 6
                      ? isAr
                        ? 'اكتملت أختامك: قهوتك القادمة مجاناً'
                        : 'Pass complete: your next drink is free'
                      : isAr
                      ? `متبقي ${6 - walletStamps} زيارات للحصول على مكافأتك`
                      : `${6 - walletStamps} visits left to unlock your reward`}
                  </p>
                </div>
                <span className="text-[11px] text-[#8B9BB4] shrink-0">{isAr ? 'الآن' : 'now'}</span>
              </div>

              {/* Apple / Google Wallet Pass */}
              <div className="rounded-2xl bg-[#0F172A] border border-[#E5D3B3]/30 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="text-start">
                    <p className="text-[11px] font-medium text-[#E5D3B3]">Apple &amp; Google Wallet</p>
                    <p className="text-lg font-bold text-[#F8FAFC] mt-0.5">
                      {isAr ? 'بطاقة عضو مهاب' : 'MUHAB Member Pass'}
                    </p>
                  </div>
                  <span className="text-sm font-mono font-bold text-[#E5D3B3] tabular-nums" dir="ltr">
                    {walletStamps} / 6
                  </span>
                </div>

                <div className="grid grid-cols-6 gap-2.5 mb-5">
                  {[1, 2, 3, 4, 5, 6].map((slot) => (
                    <div
                      key={slot}
                      className={`h-11 rounded-lg border flex items-center justify-center text-xs font-bold ${
                        slot <= walletStamps
                          ? 'bg-[#E5D3B3] border-[#E5D3B3] text-[#060A14]'
                          : 'bg-[#060A14] border-white/[0.12] text-[#8B9BB4]'
                      }`}
                    >
                      {slot <= walletStamps ? <Check className="w-4 h-4 stroke-[2.5]" /> : slot}
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setWalletStamps((prev) => (prev >= 6 ? 1 : prev + 1))}
                  className="w-full min-h-[44px] rounded-lg bg-[#060A14] hover:bg-[#101829] border border-white/[0.14] text-[#F8FAFC] text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
                >
                  {walletStamps >= 6
                    ? isAr
                      ? 'إعادة تجربة البطاقة'
                      : 'Reset Pass Demo'
                    : isAr
                    ? '+ إضافة ختم زيارة'
                    : '+ Stamp Visit on Pass'}
                </button>
              </div>
            </div>
          </div>

          {/* Copy on End */}
          <div className="lg:col-span-6 order-1 lg:order-2 text-start">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mb-4 tracking-tight">
              {isAr ? 'بوينت باس (PointPass)' : 'PointPass'}
            </h2>
            <p className="text-base text-[#94A3B8] leading-relaxed mb-6 max-w-lg">
              {isAr
                ? 'بطاقات ولاء داخل محفظة Apple و Google مباشرة بدون تحميل أي تطبيق. تتحدث الأختام تلقائياً وتصل العميل إشعارات على شاشة القفل.'
                : 'Digital loyalty cards saved directly inside Apple and Google Wallet with zero app downloads and automatic lock-screen updates.'}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => (onOpenContact ? onOpenContact('pointpass-standalone') : scrollToPricing())}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0B1120] hover:bg-[#101829] border border-white/[0.14] hover:border-[#E5D3B3]/40 text-[#F8FAFC] text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
              >
                {isAr ? 'تفعيل بوينت باس' : 'Activate PointPass'}
              </button>
              <a
                href={muhabConfig.pointPassUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5D3B3] hover:text-[#F2E4C8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] rounded"
              >
                <span>pointpass.app</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Chapter 3: Taqyeemi & MUHAB Pagers Hairline Two-Column Band */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x rtl:lg:divide-x-reverse divide-white/[0.08]">
          {/* Taqyeemi */}
          <div className="py-16 lg:pe-12 flex flex-col justify-between gap-6 text-start">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] mb-3">
                {isAr ? 'تقييمي (Taqyeemi)' : 'Taqyeemi'}
              </h3>
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-6 max-w-md">
                {isAr
                  ? 'بمسحة NFC أو QR، يوجه التقييمات العالية (4-5 نجوم) لخرائط جوجل ويحفظ الملاحظات السلبية للإدارة داخلياً.'
                  : 'Via NFC or QR, sends 4 to 5 star visits straight to Google Maps while keeping lower ratings private for your team.'}
              </p>

              <div className="rounded-xl bg-[#0B1120] border border-white/[0.08] p-5 max-w-md">
                <div className="flex items-center justify-center gap-2 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setSelectedRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="w-11 h-11 rounded-lg border border-white/[0.08] hover:border-[#E5D3B3]/40 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= selectedRating ? 'text-[#E5D3B3] fill-[#E5D3B3]' : 'text-[#475569]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <div
                  className={`rounded-lg border px-4 py-2.5 text-center text-xs font-semibold ${
                    selectedRating >= 4
                      ? 'bg-[#E5D3B3]/12 border-[#E5D3B3]/35 text-[#E5D3B3]'
                      : 'bg-[#060A14] border-white/[0.12] text-[#CBD5E1]'
                  }`}
                >
                  {selectedRating >= 4
                    ? isAr
                      ? 'توجيه مباشر إلى خرائط جوجل'
                      : 'Routed to Google Maps'
                    : isAr
                    ? 'توجيه إلى ملاحظات الإدارة الخاصة'
                    : 'Routed to Private Feedback'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => (onOpenContact ? onOpenContact('taqyeemi-standalone') : scrollToPricing())}
              className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#E5D3B3] hover:text-[#F2E4C8] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] rounded"
            >
              <span>{isAr ? 'تفعيل تقييمي منفرداً أو ضمن باقة' : 'Activate Taqyeemi'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* MUHAB Pagers */}
          <div className="py-16 lg:ps-12 flex flex-col justify-between gap-6 text-start">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] mb-3">
                {isAr ? 'بيجر مهاب (Pagers)' : 'MUHAB Pagers'}
              </h3>
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-6 max-w-md">
                {isAr
                  ? 'بديل رقمي لأجهزة النداء البلاستيكية. يتابع العميل حالة طلبه من متصفح الجوال ويستلم تنبيهاً فور جاهزيته.'
                  : 'Replaces plastic hardware buzzers. Guests follow live order status in the mobile browser and get alerted when ready.'}
              </p>

              <div className="rounded-xl bg-[#0B1120] border border-white/[0.08] p-5 max-w-md space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#F8FAFC] tabular-nums">
                    {isAr ? 'طلب #42' : 'Order #42'}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-md text-xs font-semibold border ${
                      pagerStep === 2
                        ? 'bg-[#E5D3B3]/12 border-[#E5D3B3]/40 text-[#E5D3B3]'
                        : 'bg-[#060A14] border-white/[0.1] text-[#CBD5E1]'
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
                      ? 'جاهز للاستلام'
                      : 'Ready for Pickup'}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[0, 1, 2].map((step) => (
                    <div
                      key={step}
                      className={`h-2 rounded-full ${
                        step <= pagerStep ? 'bg-[#E5D3B3]' : 'bg-white/[0.08]'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setPagerStep((prev) => ((prev + 1) % 3) as 0 | 1 | 2)}
                  className="w-full min-h-[44px] rounded-lg bg-[#060A14] hover:bg-[#101829] border border-white/[0.14] text-[#F8FAFC] text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
                >
                  {isAr ? 'تحديث حالة الطلب' : 'Advance Status'}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToPricing}
              className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#E5D3B3] hover:text-[#F2E4C8] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] rounded"
            >
              <span>{isAr ? 'مشمول ضمن المنظومة الكاملة' : 'Included in Full OS'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EcosystemBentoSection;
