import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface NavLinkProps {
  index: number;
  label: string;
  href: string;
  sublabel?: string;
  isActive?: boolean;
  isRTL?: boolean;
  onClick: () => void;
}

export const NavLink: React.FC<NavLinkProps> = ({
  index,
  label,
  href,
  sublabel,
  isActive = false,
  isRTL = false,
  onClick,
}) => {
  const formattedIndex = String(index + 1).padStart(2, '0');

  // Staggered crisp masked slide-up (No tilted wobble - 120 FPS pure fluidity)
  const linkItemVariants: Variants = {
    initial: {
      y: '100%',
      opacity: 0,
    },
    enter: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    exit: {
      y: '40%',
      opacity: 0,
      transition: {
        duration: 0.15,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      audioSynth.playHarmonicSuccess();
    } catch {}

    // Unlock body scroll immediately so the page can scroll
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';

    const lenis = (window as unknown as { __lenis?: any }).__lenis;
    if (lenis && typeof lenis.start === 'function') {
      try {
        lenis.start();
      } catch {}
    }

    if (href.startsWith('#')) {
      // Trigger drawer close
      onClick();

      const targetId = href.replace(/^#/, '');
      const targetEl = (document.getElementById(targetId) || document.querySelector(href)) as HTMLElement | null;

      if (targetEl) {
        const headerOffset = 75;
        const targetTop = Math.max(0, targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset);

        // 1. Lenis smooth scroll if available
        if (lenis && typeof lenis.scrollTo === 'function') {
          try {
            lenis.scrollTo(targetEl, {
              offset: -headerOffset,
              duration: 0.85,
              force: true,
            });
          } catch {
            try {
              lenis.scrollTo(targetTop, { duration: 0.85, force: true });
            } catch {}
          }
        }

        // 2. Direct native browser scroll
        window.scrollTo({
          top: targetTop,
          behavior: 'smooth',
        });

        // 3. Fallback verification and scrollIntoView
        setTimeout(() => {
          document.body.style.overflow = '';
          document.documentElement.style.overflow = '';
          const currentPos = window.pageYOffset;
          if (Math.abs(currentPos - targetTop) > 100) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 120);

        try {
          window.history.pushState(null, '', href);
        } catch {}
      } else if (href === '#hero' || href === '#top') {
        if (lenis && typeof lenis.scrollTo === 'function') {
          try { lenis.scrollTo(0, { duration: 0.8, force: true }); } catch {}
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      onClick();
    }
  };

  const handleMouseEnter = () => {
    try {
      audioSynth.playHoverBlip();
    } catch {}
  };

  return (
    <div className="overflow-hidden py-0.5">
      <motion.div variants={linkItemVariants}>
        <a
          href={href}
          role="button"
          tabIndex={0}
          onClick={handleClick}
          onMouseEnter={handleMouseEnter}
          className="group relative flex items-center justify-between px-4 py-3 rounded-xl border border-white/[0.08] hover:border-[#E5D3B3]/40 transition-colors duration-200 select-none bg-[#0B1120] hover:bg-[#101829] cursor-pointer min-h-[52px]"
        >
          <div className="flex items-center gap-3 z-10">
            <div className="flex items-center justify-center px-2 py-0.5 rounded-md bg-[#060A14] border border-white/[0.08] text-[#E5D3B3] text-[10px] font-mono font-semibold shrink-0 tabular-nums">
              {formattedIndex}
            </div>

            <div className="flex flex-col text-start">
              <span
                className={`text-base sm:text-lg font-bold tracking-tight transition-colors duration-200 ${
                  isActive ? 'text-[#E5D3B3]' : 'text-[#F8FAFC] group-hover:text-[#E5D3B3]'
                }`}
              >
                {label}
              </span>

              {sublabel && (
                <span className="text-[11px] text-[#94A3B8] mt-0.5 font-medium">
                  {sublabel}
                </span>
              )}
            </div>
          </div>

          <div className="w-7 h-7 rounded-lg bg-[#060A14] group-hover:bg-[#E5D3B3] text-[#94A3B8] group-hover:text-[#060A14] border border-white/[0.08] group-hover:border-[#E5D3B3] flex items-center justify-center transition-colors duration-200 shrink-0 z-10">
            <ArrowUpRight
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                isRTL ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'
              } group-hover:-translate-y-0.5`}
            />
          </div>
        </a>
      </motion.div>
    </div>
  );
};

