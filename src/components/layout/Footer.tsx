import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { MessageSquare, Mail, Phone } from 'lucide-react';
import { MagneticSocialDock } from '../common/MagneticSocialDock';
import { MuhabEmblemImage } from '../common/MuhabLogo';

interface FooterProps {
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';

  const quickLinks = [
    { href: '#hero', label: isAr ? 'الرئيسية' : 'Home' },
    { href: '#ecosystem', label: isAr ? 'المنتجات' : 'Products' },
    { href: '#custom-studio', label: isAr ? 'المواقع المخصصة' : 'Custom Studio' },
    { href: '#pricing', label: isAr ? 'الباقات والأسعار' : 'Pricing' },
    { href: '#contact', label: isAr ? 'تواصل معنا' : 'Contact' },
  ];

  const productLinks = isAr
    ? [
        'فودس (كاشير وطلب QR وتوجيه المطبخ)',
        'بوينت باس (ولاء Apple & Google Wallet)',
        'تقييمي (توجيه تقييمات خرائط جوجل)',
        'بيجر مهاب (إشعارات جاهزية الطلب)',
        'استوديو المواقع المخصصة',
      ]
    : [
        'Foodus (POS, QR Ordering & Kitchen Routing)',
        'PointPass (Apple & Google Wallet Loyalty)',
        'Taqyeemi (Google Maps Review Routing)',
        'MUHAB Pagers (Digital Order Alerts)',
        'Custom Flagship Studio',
      ];

  return (
    <footer className="relative bg-[#04070E] border-t border-white/[0.08] pt-14 sm:pt-16 pb-20 lg:pb-10 text-[#94A3B8] text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          <div className="lg:col-span-4 flex flex-col items-start text-start">
            <a
              href="#hero"
              className="flex items-center gap-2.5 mb-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
            >
              <div className="w-9 h-9 rounded-lg bg-[#0B1120] border border-white/[0.1] flex items-center justify-center p-1 overflow-hidden">
                <MuhabEmblemImage size={24} />
              </div>
              <span className="font-bold text-[#F8FAFC] text-base tracking-[0.14em]">MUHAB</span>
            </a>

            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-4 max-w-sm">
              {t('footerDesc')}
            </p>

            <span className="text-xs font-medium text-[#E5D3B3]">
              {isAr ? 'جدة، المملكة العربية السعودية' : 'Jeddah, Saudi Arabia'}
            </span>
          </div>

          <div className="lg:col-span-2 text-start">
            <h4 className="text-[#F8FAFC] font-semibold text-sm mb-4">
              {t('footerQuickLinks')}
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs sm:text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 text-start">
            <h4 className="text-[#F8FAFC] font-semibold text-sm mb-4">
              {isAr ? 'المنتجات والخدمات' : 'Products & Studio'}
            </h4>
            <ul className="space-y-2.5">
              {productLinks.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="text-start text-xs sm:text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 text-start">
            <h4 className="text-[#F8FAFC] font-semibold text-sm mb-4">
              {t('footerContactTitle')}
            </h4>

            <div className="space-y-3 mb-5">
              <a
                href="https://wa.me/966565114955"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs sm:text-sm text-[#E5D3B3] hover:text-[#F2E4C8] font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>{t('footerWhatsApp')}</span>
              </a>

              <a
                href="mailto:muhabagency@gmail.com"
                className="flex items-center gap-2.5 text-xs sm:text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{t('footerEmail')}</span>
              </a>

              <a
                href="tel:+966565114955"
                dir="ltr"
                className="flex items-center gap-2.5 text-xs sm:text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{t('footerPhone')}</span>
              </a>
            </div>

            <MagneticSocialDock
              size="sm"
              proximityRadius={100}
              maxDisplacement={16}
              className="bg-[#0B1120] border-white/[0.08]"
            />
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8B9BB4]">
          <p>{t('footerRights')}</p>

          <div className="flex items-center gap-4 flex-wrap justify-center">
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F8FAFC] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
            >
              {isAr ? 'خريطة الموقع' : 'Sitemap'}
            </a>
            <span>•</span>
            <button
              type="button"
              onClick={onOpenContact}
              className="hover:text-[#F8FAFC] transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
            >
              {t('footerPrivacy')}
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={onOpenContact}
              className="hover:text-[#F8FAFC] transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3]"
            >
              {t('footerTerms')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
