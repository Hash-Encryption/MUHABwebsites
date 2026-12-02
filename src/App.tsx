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
import { EcosystemComparisonSection } from './components/ecosystem/EcosystemComparisonSection';
import { EcosystemBentoSection } from './components/ecosystem/EcosystemBentoSection';
import { CustomStudioSection } from './components/portfolio/CustomStudioSection';
import { DoneForYouSection } from './components/process/DoneForYouSection';
import { PricingSection } from './components/pricing/PricingSection';
import { AuthoritySection } from './components/metrics/AuthoritySection';
import { ContactHubFaqSection } from './components/faq/ContactHubFaqSection';
import { IntroSplashScreen, NotFoundPage, FloatingWhatsApp } from './components/common';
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

  const [introExiting, setIntroExiting] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);
  const [curvedNavOpen, setCurvedNavOpen] = useState(false);

  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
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
      <div className="min-h-dvh w-full bg-[#050706] text-[#F5F5F7] flex flex-col">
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
    <div className="min-h-dvh w-full max-w-full overflow-x-hidden bg-[#050706] text-[#F5F5F7] flex flex-col selection:bg-[#84FF00]/30 selection:text-[#84FF00] ambient-glow-bg">
      {/* Global Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 inset-x-0 z-[70] h-[2px] bg-[#84FF00] origin-left rtl:origin-right pointer-events-none"
        style={{ scaleX: smoothProgress }}
      />

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && !checkoutOpen && !previewProject && !curvedNavOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            onClick={scrollToTop}
            className="hidden lg:flex fixed bottom-6 end-6 z-40 p-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-[#84FF00] backdrop-blur-xl transition-all cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Section 0: Auto-Transitioning Logo Intro */}
      <IntroSplashScreen
        onStartExit={() => setIntroExiting(true)}
        onComplete={() => setIntroFinished(true)}
      />

      {/* Sticky Global Navigation */}
      <Navbar
        onOpenContact={() => handleOpenCheckout('muhab-full-os')}
        onOpenMenu={() => setCurvedNavOpen(true)}
      />

      {/* Mobile Navigation Drawer */}
      <CurvedNavigation
        isOpen={curvedNavOpen}
        onClose={() => setCurvedNavOpen(false)}
        onOpen={() => setCurvedNavOpen(true)}
        onToggle={() => setCurvedNavOpen((prev) => !prev)}
        onOpenContact={() => handleOpenCheckout('muhab-full-os')}
        isIntroActive={!introFinished}
        isModalOpen={checkoutOpen || previewProject !== null}
      />

      {/* Main 8-Section Architecture */}
      <motion.main
        animate={{
          scale: introExiting ? 1 : 0.98,
          opacity: introExiting ? 1 : 0.4,
        }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 flex flex-col origin-center w-full max-w-full overflow-x-hidden"
      >
        {/* Section 1: Ecosystem Hero */}
        <HeroSection onSelectProject={handleSelectProjectId} />

        {/* Section 2: Replace 5 Subscriptions Reframe */}
        <EcosystemComparisonSection />

        {/* Section 3: MUHAB Ecosystem Grid (Live Demos First) */}
        <EcosystemBentoSection />

        {/* Section 4: Custom Flagship Websites Studio */}
        <CustomStudioSection onPreviewProject={(project) => setPreviewProject(project)} />

        {/* Section 5: Done-For-You 3-Step Bridge */}
        <DoneForYouSection />

        {/* Section 6: Transparent Discounted Pricing */}
        <PricingSection
          billingCycle={billingCycle}
          onChangeBillingCycle={setBillingCycle}
          onSelectPackage={(pkgId) => handleOpenCheckout(pkgId)}
        />

        {/* Section 7: Technical Authority & Saudi Compliance */}
        <AuthoritySection />

        {/* Section 8: Direct Contact Hub & Blunt FAQs */}
        <ContactHubFaqSection />
      </motion.main>

      <Footer onOpenContact={() => handleOpenCheckout('muhab-full-os')} />

      {/* Pinned WhatsApp Orb */}
      <FloatingWhatsApp
        phoneNumber={muhabConfig.whatsappNumber}
        isModalOpen={checkoutOpen || previewProject !== null || curvedNavOpen}
      />

      {/* Live Interactive Project Modal */}
      <LivePreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
        onRequestSimilar={() => handleOpenCheckout('custom-studio')}
      />

      {/* Done-For-You Package -> Name & Number -> WhatsApp Modal */}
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
