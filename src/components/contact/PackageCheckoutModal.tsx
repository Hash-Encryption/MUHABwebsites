import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import {
  muhabConfig,
  getDisplayPrice,
  buildWhatsAppUrl,
  type BillingCycle,
} from '../../config/muhabConfig';
import { X, ArrowUpRight, ShieldCheck } from 'lucide-react';

interface PackageCheckoutModalProps {
  isOpen: boolean;
  selectedPackageId: string;
  billingCycle: BillingCycle;
  onSelectPackageId: (id: string) => void;
  onClose: () => void;
}

interface NormalizedPackage {
  id: string;
  nameAr: string;
  nameEn: string;
  originalSAR: number;
  discountedSAR: number;
  isOneTime: boolean;
}

export const PackageCheckoutModal: React.FC<PackageCheckoutModalProps> = ({
  isOpen,
  selectedPackageId,
  billingCycle,
  onSelectPackageId,
  onClose,
}) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const allPackages: NormalizedPackage[] = useMemo(() => {
    const tierItems = muhabConfig.tiers.map((tier) => {
      const p = getDisplayPrice(tier, billingCycle);
      return {
        id: tier.id,
        nameAr: tier.nameAr,
        nameEn: tier.nameEn,
        originalSAR: p.original,
        discountedSAR: p.discounted,
        isOneTime: Boolean(tier.isOneTime),
      };
    });
    const standaloneItems = muhabConfig.standaloneItems.map((item) => ({
      id: item.id,
      nameAr: item.nameAr,
      nameEn: item.nameEn,
      originalSAR: item.originalPriceSAR,
      discountedSAR: item.discountedPriceSAR,
      isOneTime: item.isOneTime,
    }));
    return [...tierItems, ...standaloneItems];
  }, [billingCycle]);

  const activePackage =
    allPackages.find((pkg) => pkg.id === selectedPackageId) || allPackages[1] || allPackages[0];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const validatePhone = (raw: string): boolean => {
    const digits = raw.replace(/\D/g, '');
    // Accepts 05xxxxxxxx (10 digits), 5xxxxxxxx (9 digits), or 9665xxxxxxxx (12 digits)
    return /^05\d{8}$/.test(digits) || /^5\d{8}$/.test(digits) || /^9665\d{8}$/.test(digits);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = isAr
        ? 'يرجى إدخال اسمك أو اسم نشاطك التجاري'
        : 'Please enter your name or business name';
    }

    if (!validatePhone(phone)) {
      nextErrors.phone = isAr
        ? 'يرجى إدخال رقم جوال سعودي صحيح (مثال: 05XXXXXXXX)'
        : 'Please enter a valid Saudi mobile number (e.g. 05XXXXXXXX)';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const cleanDigits = phone.replace(/\D/g, '');
    const normalizedPhone = cleanDigits.startsWith('966')
      ? `+${cleanDigits}`
      : cleanDigits.startsWith('05')
      ? `+966${cleanDigits.slice(1)}`
      : `+966${cleanDigits}`;

    const packageName = isAr ? activePackage.nameAr : activePackage.nameEn;
    const billingLabel = activePackage.isOneTime
      ? isAr
        ? 'دفعة واحدة'
        : 'One-Time'
      : billingCycle === 'annual'
      ? isAr
        ? 'سنوي'
        : 'Annual'
      : isAr
      ? 'شهري'
      : 'Monthly';

    const priceLabel = `${activePackage.discountedSAR.toLocaleString()} ${isAr ? 'ر.س' : 'SAR'}${
      activePackage.isOneTime ? '' : isAr ? '/شهرياً' : '/mo'
    }`;

    // Optional non-blocking lead capture webhook
    if (muhabConfig.leadWebhookUrl) {
      try {
        fetch(muhabConfig.leadWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          keepalive: true,
          body: JSON.stringify({
            name: name.trim(),
            phone: normalizedPhone,
            packageId: activePackage.id,
            packageName,
            billingCycle: activePackage.isOneTime ? 'one-time' : billingCycle,
            timestamp: new Date().toISOString(),
          }),
        }).catch(() => {});
      } catch {}
    }

    const whatsappUrl = buildWhatsAppUrl({
      language,
      packageName,
      billingLabel,
      priceLabel,
      customerName: name.trim(),
      customerPhone: normalizedPhone,
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-modal-title"
          className="fixed inset-0 z-[140] flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Frosted Dark Glass Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full sm:max-w-lg rounded-t-[28px] sm:rounded-[28px] bg-[#0B0E0D]/95 border border-white/[0.1] shadow-[0_24px_80px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08)] p-6 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2 id="checkout-modal-title" className="text-xl font-black text-[#F5F5F7]">
                  {isAr ? 'تفعيل باقتك عبر واتساب' : 'Activate Your Package via WhatsApp'}
                </h2>
                <p className="text-xs text-[#A1A1AA] mt-1">
                  {isAr
                    ? 'أدخل اسمك ورقم جوالك فقط وسنتولى الباقي عنك.'
                    : 'Enter your name and mobile number—we handle the entire setup.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق النافذة' : 'Close modal'}
                className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Selected Package Summary + Switcher */}
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4 mb-6">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[#84FF00]">
                  {activePackage.isOneTime
                    ? isAr
                      ? 'دفعة واحدة'
                      : 'One-Time'
                    : billingCycle === 'annual'
                    ? isAr
                      ? 'خطة سنوية (وفر 20%)'
                      : 'Annual Plan (Save 20%)'
                    : isAr
                    ? 'خطة شهرية'
                    : 'Monthly Plan'}
                </span>
                <div className="flex items-baseline gap-2 tabular-nums">
                  <span className="text-xs text-[#71717A] line-through">
                    {activePackage.originalSAR.toLocaleString()}
                  </span>
                  <span className="text-base font-black text-[#F5F5F7]">
                    {activePackage.discountedSAR.toLocaleString()} {isAr ? 'ر.س' : 'SAR'}
                  </span>
                </div>
              </div>

              <label className="block text-[11px] text-[#71717A] mb-1.5" htmlFor="package-select">
                {isAr ? 'الباقة المختارة (يمكنك التغيير)' : 'Selected Package (Switch if needed)'}
              </label>
              <select
                id="package-select"
                value={activePackage.id}
                onChange={(e) => onSelectPackageId(e.target.value)}
                className="w-full rounded-xl bg-[#050706] border border-white/[0.12] px-3.5 py-2.5 text-sm font-bold text-[#F5F5F7] focus:outline-none focus:border-[#84FF00]"
              >
                {allPackages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {isAr ? pkg.nameAr : pkg.nameEn} — {pkg.discountedSAR.toLocaleString()}{' '}
                    {isAr ? 'ر.س' : 'SAR'}
                  </option>
                ))}
              </select>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold text-[#F5F5F7] mb-1.5"
                >
                  {isAr ? 'الاسم أو اسم النشاط التجاري' : 'Name or Business Name'}
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isAr ? 'مثال: مطعم الخال أو أحمد' : 'e.g. Al-Khal Dining or Ahmed'}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/[0.12] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none focus:border-[#84FF00]"
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold text-[#F5F5F7] mb-1.5"
                >
                  {isAr ? 'رقم الجوال' : 'Mobile Number'}
                </label>
                <div className="flex items-center rounded-xl bg-white/[0.04] border border-white/[0.12] focus-within:border-[#84FF00] overflow-hidden" dir="ltr">
                  <span className="px-3.5 py-3 text-sm font-mono font-bold text-[#A1A1AA] bg-white/[0.03] border-r border-white/[0.08]">
                    +966
                  </span>
                  <input
                    id="checkout-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="5XXXXXXXX"
                    className="w-full bg-transparent px-3.5 py-3 text-sm font-mono text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none tabular-nums"
                  />
                </div>
                {errors.phone && <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>}
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3.5 px-6 rounded-full bg-[#84FF00] hover:bg-[#99ff33] text-[#050706] font-black text-sm inline-flex items-center justify-center gap-2 shadow-[0_0_28px_rgba(132,255,0,0.3)] hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>
                  {isAr ? 'تأكيد والانتقال لواتساب مهاب' : 'Confirm & Open MUHAB WhatsApp'}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#71717A] text-center pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#84FF00] shrink-0" />
                <span>
                  {isAr
                    ? 'نجهز كل شيء عنك - الرد خلال دقائق بدون أي تسجيل حساب.'
                    : 'We set up everything for you—replies in minutes with zero account signup.'}
                </span>
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PackageCheckoutModal;
