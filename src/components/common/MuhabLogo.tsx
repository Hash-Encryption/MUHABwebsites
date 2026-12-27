import React from 'react';
import { getAssetUrl } from '../../utils/assets';

interface MuhabLogoMarkProps {
  className?: string;
  size?: number | string;
  animate?: boolean;
}

export const MuhabLogoMark: React.FC<MuhabLogoMarkProps> = ({ 
  className = '', 
  size = 48,
}) => {
  return (
    <img
      src={getAssetUrl('muhab-emblem.png')}
      alt="Muhab Group Emblem"
      style={{ width: size, height: size }}
      className={`object-contain shrink-0 rounded-xl ${className}`}
    />
  );
};

export const MuhabLogoImage: React.FC<{ 
  className?: string; 
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero' | 'custom';
  customClass?: string;
}> = ({ 
  className = '', 
  size = 'md',
  customClass = ''
}) => {
  const sizeClasses = {
    sm: 'h-8 sm:h-9',
    md: 'h-10 sm:h-12',
    lg: 'h-16 sm:h-20',
    xl: 'h-24 sm:h-32',
    hero: 'w-full max-w-sm sm:max-w-md md:max-w-lg h-auto',
    custom: customClass
  };

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <img
        src={getAssetUrl('muhab-logo.webp')}
        alt="MUHAB Studio - Saudi Webmakers"
        className={`object-contain drop-shadow-[0_15px_35px_rgba(0,0,0,0.8)] ${sizeClasses[size]}`}
      />
    </div>
  );
};

export const MuhabEmblemImage: React.FC<{
  size?: number | string;
  className?: string;
}> = ({ size = 36, className = '' }) => {
  return (
    <img
      src={getAssetUrl('muhab-emblem.png')}
      alt="MUHAB Emblem"
      style={{ width: size, height: size }}
      className={`object-contain shrink-0 drop-shadow-[0_4px_12px_rgba(166,255,46,0.3)] ${className}`}
    />
  );
};

export const MuhabLogoFull: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <MuhabLogoMark size={72} className="mb-2" />
      <div className="flex flex-col items-center">
        <span className="font-black text-white text-2xl tracking-[0.25em] leading-none">
          MUHAB
        </span>
        <div className="flex items-center gap-2 my-1">
          <span className="w-5 h-[1px] bg-[#a6ff2e]/60" />
          <span className="text-[10px] font-bold text-[#a6ff2e] tracking-[0.2em] uppercase">
            Saudi Webmakers
          </span>
          <span className="w-5 h-[1px] bg-[#a6ff2e]/60" />
        </div>
        <span className="text-[8px] text-slate-400 tracking-[0.3em] font-semibold uppercase mt-0.5">
          Websites. Growth. Reputation.
        </span>
      </div>
    </div>
  );
};
