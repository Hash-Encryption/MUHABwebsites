import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { MessageSquare } from 'lucide-react';

interface FloatingWhatsAppProps {
  phoneNumber?: string;
  className?: string;
  isModalOpen?: boolean;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  phoneNumber = '966565114955',
  className = '',
  isModalOpen = false,
}) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  if (isModalOpen) return null;

  const handleClick = () => {
    const defaultMsg = isAr
      ? 'السلام عليكم فريق مهاب، أود الاستفسار عن الباقات وخطوات التفعيل.'
      : 'Hi MUHAB team, I would like to inquire about packages and activation.';
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMsg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className={`hidden lg:flex fixed bottom-6 start-6 z-40 ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0B1120] hover:bg-[#101829] border border-white/[0.14] hover:border-[#E5D3B3]/40 text-[#F8FAFC] text-xs font-semibold shadow-xl transition-colors cursor-pointer"
        aria-label={isAr ? 'محادثة مباشرة عبر واتساب' : 'Direct WhatsApp Chat'}
      >
        <MessageSquare className="w-4 h-4 text-[#E5D3B3]" />
        <span>{isAr ? 'واتساب مباشر' : 'WhatsApp'}</span>
      </button>
    </div>
  );
};
