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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#04070E]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 18 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl bg-[#0B1120] border border-white/[0.12] p-6 sm:p-8 text-start"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2 id="checkout-modal-title" className="text-xl font-bold text-[#F8FAFC]">
                  {isAr ? 'تفعيل باقتك عبر واتساب' : 'Activate Your Package via WhatsApp'}
                </h2>
                <p className="text-xs text-[#94A3B8] mt-1">
                  {isAr
                    ? 'أدخل اسمك ورقم جوالك فقط وسنتولى الإعداد عنك.'
                    : 'Enter your name and mobile number, and our team handles the setup.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق النافذة' : 'Close modal'}
                className="w-9 h-9 rounded-lg bg-[#060A14] hover:bg-[#101829] border border-white/[0.1] flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl bg-[#060A14] border border-white/[0.08] p-4 mb-6">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-medium text-[#E5D3B3]">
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
                  <span className="text-xs text-[#7C8EA6] line-through">
                    {activePackage.originalSAR.toLocaleString()}
                  </span>
                  <span className="text-base font-bold text-[#F8FAFC]">
                    {activePackage.discountedSAR.toLocaleString()} {isAr ? 'ر.س' : 'SAR'}
                  </span>
                </div>
              </div>

              <label className="block text-[11px] text-[#7C8EA6] mb-1.5" htmlFor="package-select">
                {isAr ? 'الباقة المختارة' : 'Selected Package'}
              </label>
                  <select
                    id="package-select"
                    value={activePackage.id}
                    onChange={(e) => onSelectPackageId(e.target.value)}
                    className="w-full min-h-[44px] rounded-lg bg-[#0B1120] border border-white/[0.14] px-3.5 py-2.5 text-sm font-semibold text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
                  >
                {allPackages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {isAr ? pkg.nameAr : pkg.nameEn} ({pkg.discountedSAR.toLocaleString()}{' '}
                    {isAr ? 'ر.س' : 'SAR'})
                  </option>
                ))}
              </select>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium text-[#F8FAFC] mb-1.5"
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
                  className="w-full min-h-[44px] rounded-lg bg-[#060A14] border border-white/[0.14] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#8B9BB4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-medium text-[#F8FAFC] mb-1.5"
                >
                  {isAr ? 'رقم الجوال' : 'Mobile Number'}
                </label>
                <div
                  className="flex items-center rounded-lg bg-[#060A14] border border-white/[0.14] focus-within:ring-2 focus-within:ring-[#E5D3B3] overflow-hidden"
                  dir="ltr"
                >
                  <span className="px-3.5 py-3 text-sm font-mono font-semibold text-[#94A3B8] bg-[#0B1120] border-r border-white/[0.08]">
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
                    className="w-full min-h-[44px] bg-transparent px-3.5 py-3 text-sm font-mono text-[#F8FAFC] placeholder:text-[#8B9BB4] focus:outline-none tabular-nums"
                  />
                </div>
                {errors.phone && <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>}
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3.5 px-6 rounded-lg bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>
                  {isAr ? 'تأكيد والانتقال لواتساب مهاب' : 'Confirm & Open MUHAB WhatsApp'}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#7C8EA6] text-center pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#E5D3B3] shrink-0" />
                <span>
                  {isAr
                    ? 'إعداد كامل بدون أي تسجيل حساب.'
                    : 'Done-For-You setup with zero account signup.'}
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
