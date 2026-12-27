import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { LanguageProvider } from './context/LanguageContext';
import { muhabConfig, type BillingCycle } from './config/muhabConfig';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

import { Navbar } from './components/layout/Navbar';
import { CurvedNavigation } from './components/navigation';
import { HeroSection } from './components/hero/HeroSection';
import { EcosystemBentoSection } from './components/ecosystem/EcosystemBentoSection';
import { CustomStudioSection } from './components/portfolio/CustomStudioSection';
import { PricingSection } from './components/pricing/PricingSection';
import { ContactHubFaqSection } from './components/faq/ContactHubFaqSection';
import { NotFoundPage, FloatingWhatsApp } from './components/common';
import { Footer } from './components/layout/Footer';
import { LivePreviewModal } from './components/portfolio/LivePreviewModal';
import { PackageCheckoutModal } from './components/contact/PackageCheckoutModal';
import { projects } from './data/portfolioData';
import type { Project } from './types';

export function AppContent() {
  const [isNotFound] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const normalized = window.location.pathname
      .replace(/\/+$/, '')
      .replace(/^\/muhab-agency(?:\/|$)/i, '')
      .replace(/^\/index\.html$/i, '');
    return normalized !== '' && normalized !== '/';
  });

  const [curvedNavOpen, setCurvedNavOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState<string>('muhab-full-os');
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const { scrollYProgress, scrollY } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 350, damping: 30 });

  useEffect(() => {
    if (isNotFound) return;
    const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

    const lenis = new Lenis({
      duration: isTouch ? 0.85 : 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.0,
      syncTouch: false,
    });

    (window as unknown as { __lenis: Lenis }).__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    let lastBackToTop = false;
    const unsub = scrollY.on('change', (latest) => {
      const nextBackToTop = latest > 900;
      if (nextBackToTop !== lastBackToTop) {
        lastBackToTop = nextBackToTop;
        setShowBackToTop(nextBackToTop);
      }
    });

    return () => {
      gsap.ticker.remove(tickerCb);
      unsub();
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [scrollY, isNotFound]);

  const scrollToTop = () => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenCheckout = (packageId?: string) => {
    if (packageId) {
      setSelectedPackageId(packageId);
    }
    setCheckoutOpen(true);
  };

  const handleSelectProjectId = (id: string) => {
    const found = projects.find((p) => p.id === id);
    if (found) {
      setPreviewProject(found);
    }
  };

  useEffect(() => {
    const isLocked = checkoutOpen || previewProject !== null;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;

    if (isLocked) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }

    return () => {
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [checkoutOpen, previewProject]);

  if (isNotFound) {
    return (
      <div className="min-h-dvh w-full bg-[#060A14] text-[#F8FAFC] flex flex-col">
        <NotFoundPage onOpenContact={() => handleOpenCheckout('muhab-full-os')} />
        <PackageCheckoutModal
          isOpen={checkoutOpen}
          selectedPackageId={selectedPackageId}
          billingCycle={billingCycle}
          onSelectPackageId={setSelectedPackageId}
          onClose={() => setCheckoutOpen(false)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-dvh w-full max-w-full overflow-x-hidden bg-[#060A14] text-[#F8FAFC] flex flex-col selection:bg-[#E5D3B3]/25 selection:text-[#F8FAFC]">
      <motion.div
        className="fixed top-0 inset-x-0 z-[70] h-[2px] bg-[#E5D3B3] origin-left rtl:origin-right pointer-events-none"
        style={{ scaleX: smoothProgress }}
      />

      <AnimatePresence>
        {showBackToTop && !checkoutOpen && !previewProject && !curvedNavOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            onClick={scrollToTop}
            className="hidden lg:flex fixed bottom-6 end-6 z-40 p-3 rounded-full bg-[#0B1120] hover:bg-[#101829] border border-white/[0.12] hover:border-[#E5D3B3]/40 text-[#E5D3B3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D3B3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060A14]"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <Navbar
        onOpenContact={() => handleOpenCheckout('muhab-full-os')}
        onOpenMenu={() => setCurvedNavOpen(true)}
      />

      <CurvedNavigation
        isOpen={curvedNavOpen}
        onClose={() => setCurvedNavOpen(false)}
        onOpen={() => setCurvedNavOpen(true)}
        onToggle={() => setCurvedNavOpen((prev) => !prev)}
        onOpenContact={() => handleOpenCheckout('muhab-full-os')}
        isIntroActive={false}
        isModalOpen={checkoutOpen || previewProject !== null}
      />

      {/* Streamlined Flagship Product-Company Flow */}
      <main className="flex-1 flex flex-col w-full max-w-full overflow-x-hidden">
        <HeroSection
          onSelectProject={handleSelectProjectId}
          onOpenContact={() => handleOpenCheckout('muhab-full-os')}
        />

        <EcosystemBentoSection onOpenContact={(pkgId) => handleOpenCheckout(pkgId)} />

        <CustomStudioSection onPreviewProject={(project) => setPreviewProject(project)} />

        <PricingSection
          billingCycle={billingCycle}
          onChangeBillingCycle={setBillingCycle}
          onSelectPackage={(pkgId) => handleOpenCheckout(pkgId)}
        />

        <ContactHubFaqSection />
      </main>

      <Footer onOpenContact={() => handleOpenCheckout('muhab-full-os')} />

      <FloatingWhatsApp
        phoneNumber={muhabConfig.whatsappNumber}
        isModalOpen={checkoutOpen || previewProject !== null || curvedNavOpen}
      />

      <LivePreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
        onRequestSimilar={() => handleOpenCheckout('custom-studio')}
      />

      <PackageCheckoutModal
        isOpen={checkoutOpen}
        selectedPackageId={selectedPackageId}
        billingCycle={billingCycle}
        onSelectPackageId={setSelectedPackageId}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
