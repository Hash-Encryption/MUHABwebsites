export type BillingCycle = 'monthly' | 'annual';

export interface PricingTierConfig {
  id: string;
  kind: 'tier' | 'standalone';
  isFeatured?: boolean;
  isOneTime?: boolean;
  nameAr: string;
  nameEn: string;
  badgeAr?: string;
  badgeEn?: string;
  bestForAr: string;
  bestForEn: string;
  originalMonthlySAR: number;
  discountedMonthlySAR: number;
  originalAnnualMonthlySAR: number;
  discountedAnnualMonthlySAR: number;
  discountBadgeAr: string;
  discountBadgeEn: string;
  dailyCostHintAr?: string;
  dailyCostHintEn?: string;
  ctaAr: string;
  ctaEn: string;
  microNoteAr?: string;
  microNoteEn?: string;
  featuresAr: string[];
  featuresEn: string[];
}

export interface StandaloneItemConfig {
  id: string;
  nameAr: string;
  nameEn: string;
  subtitleAr: string;
  subtitleEn: string;
  originalPriceSAR: number;
  discountedPriceSAR: number;
  isOneTime: boolean;
  badgeAr: string;
  badgeEn: string;
  externalUrl?: string;
  externalLabelAr?: string;
  externalLabelEn?: string;
}

export interface FeatureMatrixRow {
  labelAr: string;
  labelEn: string;
  growth: boolean | string;
  fullOs: boolean | string;
  customStudio: boolean | string;
}

export const muhabConfig = {
  // Existing repo WhatsApp number (replace if needed)
  whatsappNumber: '966565114955',
  formattedPhone: '+966 56 511 4955',
  telHref: 'tel:+966565114955',

  // Optional Cloudflare Worker / D1 webhook URL for non-blocking lead capture
  leadWebhookUrl: '',

  pointPassUrl: 'https://pointpass.app',

  annualSavingsLabelAr: 'وفر 20% • شهران مجاناً',
  annualSavingsLabelEn: 'Save 20% • 2 Months Free',

  tiers: [
    {
      id: 'muhab-growth',
      kind: 'tier',
      nameAr: 'باقة النمو',
      nameEn: 'MUHAB Growth',
      bestForAr: 'الأنسب للمشاريع التي تملك كاشير حالي وتريد مضاعفة التقييمات والولاء',
      bestForEn: 'Best for venues keeping their current POS while boosting reviews & loyalty',
      originalMonthlySAR: 699,
      discountedMonthlySAR: 449,
      originalAnnualMonthlySAR: 699,
      discountedAnnualMonthlySAR: 359,
      discountBadgeAr: 'وفر 36%',
      discountBadgeEn: 'SAVE 36%',
      ctaAr: 'اختر باقة النمو',
      ctaEn: 'Choose Growth',
      featuresAr: [
        'تقييمي (Taqyeemi): فلترة ذكية لتقييمات خرائط جوجل',
        'بوينت باس (PointPass): بطاقات ولاء Apple و Google Wallet',
        'بيجر مهاب (Web Pagers): تنبيهات جاهزية الطلب بدون أجهزة',
        'رابط حي ذكي (Smart Bio Link) موحد لمتجرك وفروعك',
        'يعمل بسلاسة بجانب نظام الكاشير الحالي لديك',
      ],
      featuresEn: [
        'Taqyeemi: Smart Google Maps review routing funnel',
        'PointPass: Native Apple & Google Wallet loyalty cards',
        'MUHAB Pagers: Hardware-free web order status alerts',
        'Unified Smart Bio Link for branches and social traffic',
        'Works seamlessly alongside your existing POS',
      ],
    },
    {
      id: 'muhab-full-os',
      kind: 'tier',
      isFeatured: true,
      nameAr: 'المنظومة الكاملة',
      nameEn: 'MUHAB Full OS',
      badgeAr: '★ الأكثر اختياراً • الأعلى قيمة',
      badgeEn: '★ MOST POPULAR • BEST VALUE',
      bestForAr: 'الأنسب للمطاعم والكافيهات التي تريد استبدال 5 اشتراكات بمنظومة واحدة',
      bestForEn: 'Best for restaurants & cafes replacing 5 subscriptions with 1 OS',
      originalMonthlySAR: 1450,
      discountedMonthlySAR: 799,
      originalAnnualMonthlySAR: 1450,
      discountedAnnualMonthlySAR: 639,
      discountBadgeAr: 'وفر 45% • عرض الإطلاق',
      discountBadgeEn: 'SAVE 45% • LAUNCH OFFER',
      dailyCostHintAr: 'أقل من 27 ريال يومياً • 0% عمولة على الطلبات',
      dailyCostHintEn: 'Under 27 SAR/day • 0% order commission',
      ctaAr: 'فعّل المنظومة الكاملة الآن',
      ctaEn: 'Activate Full OS Now',
      microNoteAr: 'إعداد مجاني خلال 48 ساعة • بدون التزام',
      microNoteEn: 'Free 48h Done-For-You setup • No lock-in',
      featuresAr: [
        'فودس (Foodus): كاشير POS + منيو QR + دفع فوري على الطاولة',
        'بوينت باس (PointPass): ولاء Apple Wallet مربوط تلقائياً بالطلبات',
        'تقييمي (Taqyeemi): مضاعفة تقييمات جوجل وعزل الملاحظات السلبية',
        'بيجر مهاب (Web Pagers): إشعارات فورية للعملاء على جوالاتهم',
        'متجر طلب إلكتروني بهويتك الخاصة وربط مدى و Apple Pay',
        'إعداد مجاني بالكامل (Done-For-You) وتسليم خلال 48 ساعة',
      ],
      featuresEn: [
        'Foodus: Cloud POS + QR Menu + Instant Table Checkout',
        'PointPass: Auto-synced Apple & Google Wallet loyalty',
        'Taqyeemi: Smart 5-star Google review funnel & private feedback',
        'MUHAB Pagers: Zero-hardware live mobile order alerts',
        'Branded direct ordering storefront with Mada & Apple Pay',
        'Full Done-For-You onboarding & launch within 48 hours',
      ],
    },
    {
      id: 'custom-studio',
      kind: 'tier',
      isOneTime: true,
      nameAr: 'استوديو المواقع المخصصة',
      nameEn: 'Custom Flagship Studio',
      bestForAr: 'الأنسب للعلامات الفاخرة الباحثة عن موقع مبرمج بالكامل من الصفر',
      bestForEn: 'Best for flagship brands demanding a bespoke coded web experience',
      originalMonthlySAR: 12000,
      discountedMonthlySAR: 7900,
      originalAnnualMonthlySAR: 12000,
      discountedAnnualMonthlySAR: 7900,
      discountBadgeAr: 'توفير الإطلاق',
      discountBadgeEn: 'LAUNCH RATE',
      ctaAr: 'اطلب تسعيرة موقعك المخصص',
      ctaEn: 'Request Custom Quote',
      featuresAr: [
        'تصميم وبرمجة مخصصة 100% بدون قوالب جاهزة',
        'ثنائي اللغة (عربي RTL + إنجليزي LTR) بسرعة أقل من 0.8 ثانية',
        'ربط أصيل مع فودس، بوينت باس، تقييمي، وبيجر مهاب',
        'بوابات دفع مدى و Apple Pay وفوترة متوافقة مع ZATCA',
        'ملكية كاملة 100% للنطاق والكود والبيانات',
      ],
      featuresEn: [
        '100% bespoke custom-coded UI/UX with zero templates',
        'Bilingual (AR RTL + EN LTR) engineered under 0.8s load time',
        'Natively wired to Foodus, PointPass, Taqyeemi & Pagers',
        'Mada, Apple Pay & ZATCA-ready e-invoicing integration',
        '100% full ownership of domain, source code, and customer data',
      ],
    },
  ] as PricingTierConfig[],

  standaloneItems: [
    {
      id: 'taqyeemi-standalone',
      nameAr: 'تقييمي منفرد',
      nameEn: 'Taqyeemi Standalone',
      subtitleAr: 'شراء وتفعيل مباشر عبر مهاب لتضخيم تقييمات خرائط جوجل',
      subtitleEn: 'Direct activation via MUHAB to multiply 5-star Google reviews',
      originalPriceSAR: 249,
      discountedPriceSAR: 149,
      isOneTime: false,
      badgeAr: 'وفر 40%',
      badgeEn: 'SAVE 40%',
    },
    {
      id: 'pointpass-standalone',
      nameAr: 'بوينت باس منفرد',
      nameEn: 'PointPass Standalone',
      subtitleAr: 'بطاقات ولاء Apple و Google Wallet (مشمول مجاناً ضمن باقات مهاب)',
      subtitleEn: 'Apple & Google Wallet loyalty (included free in MUHAB bundles)',
      originalPriceSAR: 299,
      discountedPriceSAR: 199,
      isOneTime: false,
      badgeAr: 'وفر 33%',
      badgeEn: 'SAVE 33%',
      externalUrl: 'https://pointpass.app',
      externalLabelAr: 'زيارة موقع بوينت باس',
      externalLabelEn: 'Visit PointPass',
    },
    {
      id: 'nfc-hardware-kit',
      nameAr: 'حوامل NFC و QR الفاخرة',
      nameEn: 'Luxury NFC & QR Hardware Kit',
      subtitleAr: 'ستاندات أكريليك ومعدن مبرمجة مسبقاً بهوية نشاطك',
      subtitleEn: 'Pre-programmed custom acrylic & metal stands for tables & counters',
      originalPriceSAR: 390,
      discountedPriceSAR: 249,
      isOneTime: true,
      badgeAr: 'دفعة واحدة',
      badgeEn: 'ONE-TIME',
    },
  ] as StandaloneItemConfig[],

  featureMatrix: [
    {
      labelAr: 'فودس (كاشير سحابي + منيو QR + دفع طاولة)',
      labelEn: 'Foodus (Cloud POS + QR Menu + Table Pay)',
      growth: false,
      fullOs: true,
      customStudio: true,
    },
    {
      labelAr: 'بوينت باس (ولاء Apple & Google Wallet)',
      labelEn: 'PointPass (Apple & Google Wallet Loyalty)',
      growth: true,
      fullOs: true,
      customStudio: true,
    },
    {
      labelAr: 'تقييمي (فلترة تقييمات جوجل الذكية)',
      labelEn: 'Taqyeemi (Smart Google Review Funnel)',
      growth: true,
      fullOs: true,
      customStudio: true,
    },
    {
      labelAr: 'بيجر مهاب (تنبيهات جاهزية الطلب عبر الجوال)',
      labelEn: 'MUHAB Pagers (Hardware-Free Order Alerts)',
      growth: true,
      fullOs: true,
      customStudio: true,
    },
    {
      labelAr: 'متجر طلب إلكتروني (مدى و Apple Pay)',
      labelEn: 'Direct Ordering Storefront (Mada & Apple Pay)',
      growth: false,
      fullOs: true,
      customStudio: true,
    },
    {
      labelAr: 'موقع مخصص 100% ببرمجة خاصة وهوية فاخرة',
      labelEn: '100% Bespoke Coded Flagship Website',
      growth: false,
      fullOs: false,
      customStudio: true,
    },
    {
      labelAr: 'إعداد كامل بواسطة فريق مهاب (Done-For-You)',
      labelEn: 'Done-For-You Setup by MUHAB Team',
      growth: '24 ساعة',
      fullOs: '48 ساعة',
      customStudio: '7 - 14 يوماً',
    },
    {
      labelAr: 'عمولة على الطلبات (0% دائماً)',
      labelEn: 'Order Commission (Always 0%)',
      growth: '0%',
      fullOs: '0%',
      customStudio: '0%',
    },
  ] as FeatureMatrixRow[],
};

export function getDisplayPrice(tier: PricingTierConfig, cycle: BillingCycle) {
  if (tier.isOneTime) {
    return {
      original: tier.originalMonthlySAR,
      discounted: tier.discountedMonthlySAR,
    };
  }
  return cycle === 'annual'
    ? {
        original: tier.originalAnnualMonthlySAR,
        discounted: tier.discountedAnnualMonthlySAR,
      }
    : {
        original: tier.originalMonthlySAR,
        discounted: tier.discountedMonthlySAR,
      };
}

export function buildWhatsAppUrl(params: {
  language: 'ar' | 'en';
  packageName: string;
  billingLabel: string;
  priceLabel: string;
  customerName: string;
  customerPhone: string;
}): string {
  const { language, packageName, billingLabel, priceLabel, customerName, customerPhone } = params;
  const message =
    language === 'ar'
      ? [
          'السلام عليكم فريق مهاب 👋',
          `أرغب في تفعيل: *${packageName}* (${billingLabel} - ${priceLabel})`,
          `• الاسم / النشاط: ${customerName}`,
          `• رقم الجوال: ${customerPhone}`,
          'بانتظاركم للبدء!',
        ].join('\n')
      : [
          'Hi MUHAB team 👋',
          `I'd like to activate: *${packageName}* (${billingLabel} - ${priceLabel})`,
          `• Name / Business: ${customerName}`,
          `• Mobile: ${customerPhone}`,
          'Ready to get started!',
        ].join('\n');

  return `https://wa.me/${muhabConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
