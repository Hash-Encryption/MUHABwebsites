import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { ShieldCheck, Award, Lock, Zap } from 'lucide-react';

interface TrustBadgesProps {
  className?: string;
  variant?: 'compact' | 'full';
}

export const TrustBadges: React.FC<TrustBadgesProps> = ({
  className = '',
  variant = 'full',
}) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const badges = [
    {
      icon: Award,
      title: isAr ? 'توثيق رسمي معتمد' : 'Saudi Business Center',
      subtitle: isAr ? 'المركز السعودي للأعمال' : 'Registered Entity',
    },
    {
      icon: ShieldCheck,
      title: isAr ? 'سجل تجاري نظامي' : 'Commercial Registration',
      subtitle: isAr ? 'موثق ومعتمد تجارياً' : 'Verified Business',
    },
    {
      icon: Lock,
      title: isAr ? 'تشفير بنكي SSL' : '256-Bit SSL Encryption',
      subtitle: isAr ? 'حماية بيانات ومعاملات مشفرة' : 'Secured Connections',
    },
    {
      icon: Zap,
      title: isAr ? 'استجابة أقل من 0.8s' : 'Sub-Second Delivery',
      subtitle: isAr ? 'بنية سحابية مستقرة' : 'Edge Infrastructure',
    },
  ];

  if (variant === 'compact') {
    return (
      <div className={`grid grid-cols-2 sm:grid-cols-4 gap-3 ${className}`}>
        {badges.map((b, i) => {
          const Icon = b.icon;
          return (
            <div
              key={i}
              className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#0B1120] border border-white/[0.08] text-start"
            >
              <Icon className="w-4 h-4 text-[#E5D3B3] shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#F8FAFC] truncate">{b.title}</p>
                <p className="text-[10px] text-[#7C8EA6] truncate">{b.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-white/[0.08]">
        {badges.map((b, i) => {
          const Icon = b.icon;
          return (
            <div
              key={i}
              className="py-4 sm:py-2 sm:px-5 first:sm:ps-0 last:sm:pe-0 flex items-center gap-3 text-start"
            >
              <Icon className="w-4 h-4 text-[#E5D3B3] shrink-0" />
              <div className="min-w-0">
                <h5 className="text-xs sm:text-sm font-semibold text-[#F8FAFC] truncate">
                  {b.title}
                </h5>
                <p className="text-[11px] text-[#7C8EA6] truncate">{b.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
