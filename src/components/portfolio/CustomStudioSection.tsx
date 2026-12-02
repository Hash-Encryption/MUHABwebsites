import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { projects } from '../../data/portfolioData';
import type { Project } from '../../types';
import { ExternalLink, Monitor, Smartphone, Zap, ShieldCheck, Layers } from 'lucide-react';

interface CustomStudioSectionProps {
  onPreviewProject: (project: Project) => void;
}

export const CustomStudioSection: React.FC<CustomStudioSectionProps> = ({ onPreviewProject }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const showcaseList = projects.slice(0, 4);
  const [selectedId, setSelectedId] = useState(showcaseList[0]?.id || 'gotcha-fresh-tea');
  const activeProject = showcaseList.find((p) => p.id === selectedId) || showcaseList[0];

  const marqueeItems = isAr
    ? ['فودس POS', 'بوينت باس', 'تقييمي NFC', 'بيجر مهاب', 'مواقع مخصصة', 'مدى و Apple Pay', 'متوافق مع ZATCA']
    : ['Foodus POS', 'PointPass Wallet', 'Taqyeemi NFC', 'MUHAB Pagers', 'Custom Flagship Sites', 'Mada & Apple Pay', 'ZATCA Ready'];

  return (
    <section id="custom-studio" className="relative py-20 sm:py-28 bg-[#050706] overflow-hidden scroll-mt-20">
      {/* Refined Horizontal Brand Marquee Divider */}
      <div className="border-y border-white/[0.06] bg-white/[0.015] py-3.5 mb-16 sm:mb-20 overflow-hidden">
        <div className="flex items-center justify-center flex-wrap gap-x-8 gap-y-2 px-4 text-xs font-medium text-[#71717A]">
          {marqueeItems.map((item) => (
            <span key={item} className="inline-flex items-center gap-2 whitespace-nowrap">
              <span className="w-1 h-1 rounded-full bg-[#84FF00]/70" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-semibold text-[#84FF00] mb-3">
            {isAr ? 'استوديو المواقع المخصصة' : 'CUSTOM FLAGSHIP WEBSITES STUDIO'}
          </p>
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-black text-[#F5F5F7] mb-3 text-balance ${
              isAr ? 'leading-[1.25]' : 'leading-tight tracking-tight'
            }`}
          >
            {isAr
              ? 'مواقع فاخرة مبرمجة من الصفر، ومربوطة بمنظومة مهاب'
              : 'Luxury Bespoke Websites, Natively Wired to MUHAB OS'}
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] text-pretty">
            {isAr
              ? 'كل موقع نبنيه لعلامتك يعمل أصلاً على منظومة فودس وبوينت باس وتقييمي بدون أي قوالب جاهزة.'
              : 'Every flagship site we code runs natively on Foodus, PointPass, and Taqyeemi underneath with zero templates.'}
          </p>
        </div>

        {/* Project Switcher Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {showcaseList.map((proj) => {
            const isActive = proj.id === activeProject?.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => setSelectedId(proj.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#84FF00] text-[#050706] shadow-[0_0_20px_rgba(132,255,0,0.25)]'
                    : 'bg-white/[0.04] text-[#A1A1AA] hover:text-[#F5F5F7] border border-white/[0.08]'
                }`}
              >
                {isAr ? proj.titleAr : proj.titleEn}
              </button>
            );
          })}
        </div>

        {/* Interactive Desktop Browser + Overlapping Mobile Phone Stage */}
        {activeProject && (
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="apple-card p-4 sm:p-8 mb-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Desktop Browser + Overlapping Phone */}
              <div className="lg:col-span-7 relative">
                {/* Desktop Browser Frame */}
                <div className="rounded-2xl bg-[#0B0E0D] border border-white/[0.1] overflow-hidden shadow-2xl">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.03] border-b border-white/[0.08]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#71717A] truncate max-w-[200px] sm:max-w-xs">
                      <Monitor className="w-3 h-3 shrink-0" />
                      <span className="truncate">{(activeProject.liveUrl || 'muhab.org').replace('https://', '')}</span>
                    </div>
                    <span className="text-[10px] text-[#84FF00] font-semibold">LIVE</span>
                  </div>

                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050706]">
                    <img
                      src={activeProject.image}
                      alt={isAr ? activeProject.titleAr : activeProject.titleEn}
                      className="w-full h-full object-cover opacity-90"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050706]/80 via-transparent to-transparent" />
                  </div>
                </div>

                {/* Overlapping Mobile Phone Preview */}
                {activeProject.devicePreview && (
                  <div className="hidden sm:flex flex-col w-44 rounded-[24px] bg-[#0B0E0D] border border-white/[0.15] p-3 shadow-2xl absolute -bottom-4 end-4 z-10">
                    <div className="flex items-center justify-between text-[10px] text-[#71717A] mb-2">
                      <Smartphone className="w-3 h-3 text-[#84FF00]" />
                      <span className="font-mono tabular-nums">{activeProject.devicePreview.rating}★</span>
                    </div>
                    <p className="text-[11px] font-bold text-[#F5F5F7] leading-snug mb-1 line-clamp-2">
                      {isAr ? activeProject.devicePreview.heroTitleAr : activeProject.devicePreview.heroTitleEn}
                    </p>
                    <span className="text-[10px] font-bold text-[#84FF00] tabular-nums">
                      {isAr ? activeProject.devicePreview.priceTagAr : activeProject.devicePreview.priceTagEn}
                    </span>
                  </div>
                )}
              </div>

              {/* Project Details & Live Preview CTA */}
              <div className="lg:col-span-5 flex flex-col items-start text-start">
                <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-xs font-medium text-[#A1A1AA] mb-4">
                  {isAr ? activeProject.categoryLabelAr : activeProject.categoryLabelEn}
                </span>

                <h3 className="text-xl sm:text-2xl font-black text-[#F5F5F7] mb-3">
                  {isAr ? activeProject.titleAr : activeProject.titleEn}
                </h3>

                <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6">
                  {isAr ? activeProject.descAr : activeProject.descEn}
                </p>

                <div className="flex flex-wrap items-center gap-3 w-full">
                  <button
                    type="button"
                    onClick={() => onPreviewProject(activeProject)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#84FF00] hover:bg-[#99ff33] text-[#050706] font-bold text-sm hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <span>{isAr ? 'معاينة الموقع حياً' : 'Live Site Preview'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] text-[#F5F5F7] text-xs font-semibold transition-colors"
                    >
                      <span>{isAr ? 'فتح الرابط المباشر' : 'Open Live URL'}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 3-Column Proof Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="apple-card p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-2">
              <Layers className="w-4 h-4 text-[#84FF00]" />
              <h4 className="text-sm font-bold text-[#F5F5F7]">
                {isAr ? 'ما تم بناؤه' : 'What Was Built'}
              </h4>
            </div>
            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              {isAr
                ? 'تصميم وبرمجة مخصصة 100% ثنائية اللغة مع تجربة طلب ودفع متكاملة بدون قوالب.'
                : '100% custom-coded bilingual storefront & interactive menu with zero off-the-shelf templates.'}
            </p>
          </div>

          <div className="apple-card p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-2">
              <Zap className="w-4 h-4 text-[#84FF00]" />
              <h4 className="text-sm font-bold text-[#F5F5F7] tabular-nums">
                {isAr ? 'سرعة أقل من 0.8 ثانية' : '< 0.8s Load Speed'}
              </h4>
            </div>
            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              {isAr
                ? 'أداء فائق على شبكات الجوال السعودية لرفع معدل التحويل وتقليل ارتداد الزوار.'
                : 'Sub-second mobile performance tuned for Saudi 5G networks and maximum checkout conversion.'}
            </p>
          </div>

          <div className="apple-card p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-2">
              <ShieldCheck className="w-4 h-4 text-[#84FF00]" />
              <h4 className="text-sm font-bold text-[#F5F5F7] tabular-nums">
                {isAr ? '0% عمولة + ربط كامل بالمنظومة' : '0% Commission + Full OS Sync'}
              </h4>
            </div>
            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              {isAr
                ? 'موقعك المخصص متصل مباشرة بفودس وبوينت باس وتقييمي وبيجر مهاب من اليوم الأول.'
                : 'Your flagship site runs natively on Foodus, PointPass, Taqyeemi, and MUHAB Pagers out of the box.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomStudioSection;
