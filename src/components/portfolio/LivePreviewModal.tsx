import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import type { Project } from '../../types';
import { X, Monitor, Smartphone, CheckCircle2, ArrowUpRight, ExternalLink } from 'lucide-react';

interface LivePreviewModalProps {
  project: Project | null;
  onClose: () => void;
  onRequestSimilar: (title: string) => void;
}

export const LivePreviewModal: React.FC<LivePreviewModalProps> = ({
  project,
  onClose,
  onRequestSimilar,
}) => {
  const { language, isRTL, t } = useLanguage();
  const isAr = language === 'ar';
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && project) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#04070E]/85 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl bg-[#0B1120] border border-white/[0.12] rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col my-auto max-h-[92vh] text-start"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-white/[0.08] bg-[#060A14] flex items-center justify-between shrink-0 gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-sm font-bold text-[#F8FAFC] truncate">
                {isAr ? project.titleAr : project.titleEn}
              </span>
              <span className="hidden sm:inline-block text-xs font-medium px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08] text-[#E5D3B3]">
                {isAr ? project.categoryLabelAr : project.categoryLabelEn}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden sm:flex items-center bg-[#0B1120] p-1 rounded-lg border border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setViewMode('desktop')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    viewMode === 'desktop'
                      ? 'bg-[#E5D3B3] text-[#060A14]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>{t('modalDesktopView')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setViewMode('mobile')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    viewMode === 'mobile'
                      ? 'bg-[#E5D3B3] text-[#060A14]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>{t('modalMobileView')}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#0B1120] hover:bg-[#101829] text-[#94A3B8] hover:text-[#F8FAFC] border border-white/[0.1] transition-colors cursor-pointer"
                aria-label={t('modalClose')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="overflow-y-auto p-4 sm:p-6 space-y-6">
            <div className="w-full flex justify-center bg-[#060A14] p-3 sm:p-6 rounded-xl border border-white/[0.08] overflow-hidden">
              <div
                className={`transition-all duration-300 rounded-xl overflow-hidden border border-white/[0.1] relative ${
                  viewMode === 'desktop'
                    ? 'w-full aspect-[16/9]'
                    : 'w-[300px] aspect-[9/17]'
                }`}
              >
                <img
                  src={project.image}
                  alt={isAr ? project.titleAr : project.titleEn}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060A14] via-[#060A14]/75 to-transparent p-4 sm:p-6">
                  <span className="text-xs font-medium text-[#E5D3B3] block mb-1">
                    {isAr ? project.metricsAr : project.metricsEn}
                  </span>
                  <h4 className="text-lg sm:text-2xl font-bold text-[#F8FAFC]">
                    {isAr ? project.titleAr : project.titleEn}
                  </h4>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-5">
                <div>
                  <h4 className="text-sm font-bold text-[#F8FAFC] mb-2">
                    {isAr ? 'نبذة عن المشروع' : 'Project Overview'}
                  </h4>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {isAr ? project.fullDescAr : project.fullDescEn}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#F8FAFC] mb-2.5">
                    {t('modalHighlights')}
                  </h4>
                  <div className="space-y-2">
                    {(isAr ? project.highlightPointsAr : project.highlightPointsEn).map((point, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                        <CheckCircle2 className="w-4 h-4 text-[#E5D3B3] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#060A14] p-5 border border-white/[0.08] flex flex-col justify-between gap-5">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#7C8EA6] mb-3">
                    {t('modalTechStack')}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-[#0B1120] text-[#CBD5E1] border border-white/[0.08]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#0B1120] hover:bg-[#101829] text-[#F8FAFC] border border-white/[0.12] font-semibold text-xs transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#E5D3B3]" />
                      <span>{isAr ? 'فتح الموقع المباشر' : 'Open Live Website'}</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onRequestSimilar(isAr ? project.titleAr : project.titleEn);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#E5D3B3] hover:bg-[#F2E4C8] text-[#060A14] font-bold text-xs transition-colors cursor-pointer"
                  >
                    <span>{t('btnRequestSimilar')}</span>
                    <ArrowUpRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-[-90deg]' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
