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
  whatsappNumber: '966565114955',
  formattedPhone: '+966 56 511 4955',
  telHref: 'tel:+966565114955',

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
      bestForEn: 'Best for venues keeping their current POS while boosting reviews and loyalty',
      originalMonthlySAR: 450,
      discountedMonthlySAR: 150,
      originalAnnualMonthlySAR: 450,
      discountedAnnualMonthlySAR: 120,
      discountBadgeAr: 'وفر 66%',
      discountBadgeEn: 'SAVE 66%',
      ctaAr: 'اختر باقة النمو',
      ctaEn: 'Choose Growth',
      featuresAr: [
        'تقييمي (Taqyeemi): توجيه ذكي لتقييمات خرائط جوجل',
        'نظام طلبات وإرسال الطلبات مباشرة إلى الكاشير',
        'رابط حي موحد (Smart Bio Link) لمتجرك وفروعك',
        'يعمل بجانب نظام الكاشير الحالي لديك',
      ],
      featuresEn: [
        'Taqyeemi: Smart Google Maps review routing',
        'Direct ordering with instant dispatch to your cashier',
        'Unified Smart Bio Link for your store and branches',
        'Runs alongside your existing POS',
      ],
    },
    {
      id: 'muhab-full-os',
      kind: 'tier',
      isFeatured: true,
      nameAr: 'المنظومة الكاملة',
      nameEn: 'MUHAB Full OS',
      badgeAr: 'الأكثر اختياراً • الأعلى قيمة',
      badgeEn: 'MOST SELECTED • BEST VALUE',
      bestForAr: 'الأنسب للمطاعم والكافيهات التي تريد استبدال 5 اشتراكات بمنظومة واحدة',
      bestForEn: 'Best for restaurants and cafes replacing 5 subscriptions with 1 OS',
      originalMonthlySAR: 650,
      discountedMonthlySAR: 299,
      originalAnnualMonthlySAR: 650,
      discountedAnnualMonthlySAR: 239,
      discountBadgeAr: 'وفر 54% • عرض الإطلاق',
      discountBadgeEn: 'SAVE 54% • LAUNCH OFFER',
      dailyCostHintAr: 'أقل من 10 ريال يومياً • 0% عمولة على الطلبات',
      dailyCostHintEn: 'Under 10 SAR/day • 0% order commission',
      ctaAr: 'فعّل المنظومة الكاملة',
      ctaEn: 'Activate Full OS',
      microNoteAr: 'إعداد مجاني خلال 48 ساعة • بدون التزام طويل',
      microNoteEn: 'Free 48h Done-For-You setup • No lock-in',
      featuresAr: [
        'فودس (Foodus): كاشير سريع + منيو QR + توجيه فوري للمطبخ',
        'بوينت باس (PointPass): ولاء Apple Wallet مربوط تلقائياً بالطلبات',
        'تقييمي (Taqyeemi): مضاعفة تقييمات جوجل وعزل الملاحظات السلبية',
        'بيجر مهاب (Web Pagers): إشعارات فورية للعملاء على جوالاتهم',
        'إعداد مجاني بالكامل (Done-For-You) وتسليم خلال 48 ساعة',
      ],
      featuresEn: [
        'Foodus: Fast POS + QR menu + instant kitchen routing',
        'PointPass: Apple & Google Wallet loyalty synced to orders',
        'Taqyeemi: 5-star Google review routing & private feedback',
        'MUHAB Pagers: Hardware-free mobile order alerts',
        'Free Done-For-You setup delivered within 48 hours',
      ],
    },
    {
      id: 'custom-studio',
      kind: 'tier',
      isOneTime: true,
      nameAr: 'استوديو المواقع المخصصة',
      nameEn: 'Custom Flagship Studio',
      bestForAr: 'الأنسب للعلامات الباحثة عن موقع مبرمج بالكامل من الصفر',
      bestForEn: 'Best for flagship brands demanding a bespoke coded web experience',
      originalMonthlySAR: 3000,
      discountedMonthlySAR: 1200,
      originalAnnualMonthlySAR: 3000,
      discountedAnnualMonthlySAR: 1200,
      discountBadgeAr: 'وفر 60% • توفير الإطلاق',
      discountBadgeEn: 'SAVE 60% • LAUNCH RATE',
      ctaAr: 'اطلب تسعيرة موقعك',
      ctaEn: 'Request Custom Quote',
      featuresAr: [
        'تصميم وبرمجة مخصصة 100% بدون قوالب جاهزة',
        'ثنائي اللغة (عربي RTL + إنجليزي LTR) بسرعة أقل من 0.8 ثانية',
        'ربط أصيل مع فودس، بوينت باس، تقييمي، وبيجر مهاب',
        'بوابات دفع مدى و Apple Pay وتكامل الطلب المباشر',
        'يشمل كافة مزايا المنظومة الكاملة (كاشير، منيو QR، ولاء، تقييمات، بيجر)',
      ],
      featuresEn: [
        '100% custom-coded design and engineering with zero templates',
        'Bilingual (AR RTL + EN LTR) under 0.8s load time',
        'Natively connected to Foodus, PointPass, Taqyeemi & Pagers',
        'Mada & Apple Pay direct checkout integration',
        'Includes all Full OS modules (POS, QR menu, loyalty, reviews, pagers)',
      ],
    },
  ] as PricingTierConfig[],

  standaloneItems: [
    {
      id: 'taqyeemi-standalone',
      nameAr: 'تقييمي منفرد',
      nameEn: 'Taqyeemi Standalone',
      subtitleAr: 'شراء وتفعيل مباشر عبر مهاب لتضخيم تقييمات خرائط جوجل',
      subtitleEn: 'Direct activation via MUHAB to grow 5-star Google reviews',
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
      nameAr: 'حوامل NFC و QR',
      nameEn: 'NFC & QR Hardware Kit',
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
      labelAr: 'فودس (كاشير سريع + طلب طاولة QR + توجيه المطبخ)',
      labelEn: 'Foodus (Fast Cloud POS + QR Table Ordering + Kitchen Routing)',
      growth: false,
      fullOs: true,
      customStudio: true,
    },
    {
      labelAr: 'بوينت باس (ولاء Apple & Google Wallet)',
      labelEn: 'PointPass (Apple & Google Wallet Loyalty)',
      growth: false,
      fullOs: true,
      customStudio: true,
    },
    {
      labelAr: 'تقييمي (توجيه تقييمات جوجل الذكية)',
      labelEn: 'Taqyeemi (Smart Google Review Funnel)',
      growth: true,
      fullOs: true,
      customStudio: true,
    },
    {
      labelAr: 'بيجر مهاب (تنبيهات جاهزية الطلب عبر الجوال)',
      labelEn: 'MUHAB Pagers (Hardware-Free Order Alerts)',
      growth: false,
      fullOs: true,
      customStudio: true,
    },
    {
      labelAr: 'إرسال الطلبات مباشرة إلى الكاشير',
      labelEn: 'Direct Order Dispatch to Cashier',
      growth: true,
      fullOs: true,
      customStudio: true,
    },
    {
      labelAr: 'موقع مخصص 100% ببرمجة خاصة',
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
          'السلام عليكم فريق مهاب',
          `أرغب في تفعيل: *${packageName}* (${billingLabel} - ${priceLabel})`,
          `• الاسم / النشاط: ${customerName}`,
          `• رقم الجوال: ${customerPhone}`,
          'بانتظاركم للبدء.',
        ].join('\n')
      : [
          'Hi MUHAB team,',
          `I would like to activate: *${packageName}* (${billingLabel} - ${priceLabel})`,
          `• Name / Business: ${customerName}`,
          `• Mobile: ${customerPhone}`,
          'Ready to get started.',
        ].join('\n');

  return `https://wa.me/${muhabConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
