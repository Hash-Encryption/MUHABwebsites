import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { projects } from '../../data/portfolioData';
import type { Project } from '../../types';
import { ExternalLink, Monitor, Smartphone } from 'lucide-react';

interface CustomStudioSectionProps {
  onPreviewProject: (project: Project) => void;
}

export const CustomStudioSection: React.FC<CustomStudioSectionProps> = ({ onPreviewProject }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const showcaseList = projects.slice(0, 4);
  const [selectedId, setSelectedId] = useState(showcaseList[0]?.id || 'gotcha-fresh-tea');
  const activeProject = showcaseList.find((p) => p.id === selectedId) || showcaseList[0];

  const specs = isAr
    ? [
        {
          title: 'بناء مخصص بالكامل',
          desc: 'تصميم وبرمجة خاصة ثنائية اللغة بدون قوالب جاهزة.',
        },
        {
          title: 'سرعة أقل من 0.8 ثانية',
          desc: 'أداء عالٍ على شبكات الجوال السعودية لرفع التحويل.',
        },
        {
          title: 'ربط مباشر مع منظومة مهاب',
          desc: 'متصل أصلاً بفودس وبوينت باس وتقييمي والبيجر الرقمي.',
        },
      ]
    : [
        {
          title: '100% Custom Engineered',
          desc: 'Bespoke bilingual web architecture with zero off-the-shelf templates.',
        },
        {
          title: '< 0.8s Load Speed',
          desc: 'Tuned for Saudi mobile networks and clean conversion flow.',
        },
        {
          title: 'Native Ecosystem Sync',
          desc: 'Connected directly to Foodus, PointPass, Taqyeemi, and Pagers.',
        },
      ];

  return (
    <section
      id="custom-studio"
      className="relative py-20 sm:py-28 bg-[#060A14] border-b border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl text-start">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E5D3B3] mb-3">
              {isAr ? 'استوديو المواقع المخصصة' : 'Custom Flagship Studio'}
            </p>
            <h2
              className={`text-3xl sm:text-4xl font-bold text-[#F8FAFC] text-balance ${
                isAr ? 'leading-[1.25]' : 'leading-[1.12] tracking-tight'
              }`}
            >
              {isAr
                ? 'مواقع مبرمجة من الصفر، ومربوطة بمنظومة مهاب'
                : 'Bespoke websites engineered on the MUHAB ecosystem.'}
            </h2>
          </div>

          {/* Project Switcher Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {showcaseList.map((proj) => {
              const isActive = proj.id === activeProject?.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedId(proj.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-[#E5D3B3] border-[#E5D3B3] text-[#060A14]'
                      : 'bg-[#0B1120] border-white/[0.08] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-white/[0.16]'
                  }`}
                >
                  {isAr ? proj.titleAr : proj.titleEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Browser + Mobile Preview Stage */}
        {activeProject && (
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="editorial-surface p-5 sm:p-8 mb-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 relative">
                <div className="rounded-xl bg-[#060A14] border border-white/[0.1] overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#0B1120] border-b border-white/[0.08]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-white/15" />
                      <span className="w-2 h-2 rounded-full bg-white/15" />
                      <span className="w-2 h-2 rounded-full bg-white/15" />
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#7C8EA6] truncate max-w-[200px] sm:max-w-xs">
                      <Monitor className="w-3 h-3 shrink-0" />
                      <span className="truncate">{(activeProject.liveUrl || 'muhab.org').replace('https://', '')}</span>
                    </div>
                    <span className="text-[10px] font-medium text-[#E5D3B3]">LIVE</span>
                  </div>

                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060A14]">
                    <img
                      src={activeProject.image}
                      alt={isAr ? activeProject.titleAr : activeProject.titleEn}
                      className="w-full h-full object-cover opacity-95"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060A14]/75 via-transparent to-transparent" />
                  </div>
                </div>

                {activeProject.devicePreview && (
                  <div className="hidden sm:flex flex-col w-44 rounded-2xl bg-[#0B1120] border border-white/[0.14] p-3.5 absolute -bottom-4 end-4 z-10 shadow-2xl">
                    <div className="flex items-center justify-between text-[10px] text-[#7C8EA6] mb-2">
                      <Smartphone className="w-3 h-3 text-[#E5D3B3]" />
                      <span className="font-mono tabular-nums text-[#F8FAFC]">{activeProject.devicePreview.rating}</span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#F8FAFC] leading-snug mb-1 line-clamp-2">
                      {isAr ? activeProject.devicePreview.heroTitleAr : activeProject.devicePreview.heroTitleEn}
                    </p>
                    <span className="text-[10px] font-semibold text-[#E5D3B3] tabular-nums">
                      {isAr ? activeProject.devicePreview.priceTagAr : activeProject.devicePreview.priceTagEn}
                    </span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 flex flex-col items-start text-start">
                <span className="text-xs font-medium text-[#E5D3B3] mb-3">
                  {isAr ? activeProject.categoryLabelAr : activeProject.categoryLabelEn}
                </span>

                <h3 className="text-2xl font-bold text-[#F8FAFC] mb-3">
                  {isAr ? activeProject.titleAr : activeProject.titleEn}
                </h3>

                <p className="text-sm text-[#94A3B8] leading-relaxed mb-7">
                  {isAr ? activeProject.descAr : activeProject.descEn}
                </p>

                <div className="flex flex-wrap items-center gap-3 w-full">
                  <button
                    type="button"
                    onClick={() => onPreviewProject(activeProject)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14] font-bold text-xs transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{isAr ? 'معاينة المشروع' : 'Open Preview'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-white/[0.12] hover:border-white/[0.24] text-[#F8FAFC] text-xs font-medium transition-colors whitespace-nowrap"
                    >
                      {isAr ? 'فتح الرابط المباشر' : 'Visit Live Site'}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Hairline-Divided 3-Column Editorial Spec Band */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-white/[0.08] divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-white/[0.08]">
          {specs.map((spec) => (
            <div key={spec.title} className="py-6 md:px-6 first:md:ps-0 last:md:pe-0 text-start">
              <h4 className="text-sm font-bold text-[#F8FAFC] mb-1.5 tabular-nums">{spec.title}</h4>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">{spec.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomStudioSection;
