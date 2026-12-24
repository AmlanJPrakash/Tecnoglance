import React from 'react';

interface HatchBandProps {
  variant?: 'dark' | 'light';
  heightClassName?: string;
  className?: string;
  animated?: boolean;
}

/**
 * Architectural diagonal-hatch divider band matching the crisp hairline grid
 * language across dark steel-blue and light white sections.
 */
export const HatchBand: React.FC<HatchBandProps> = ({
  variant = 'dark',
  heightClassName = 'h-12 md:h-14',
  className = '',
  animated = true,
}) => {
  const isDark = variant === 'dark';

  return (
    <div
      aria-hidden="true"
      className={`relative z-10 w-full border-y ${isDark ? 'border-white/12 bg-[#1D394B]' : 'border-[#E2E8F0] bg-white'
        } ${className}`}
    >
      <div
        className={`mx-auto max-w-[1440px] border-x ${heightClassName} ${isDark ? 'border-white/12 tc-hatch-dark' : 'border-[#E2E8F0] tc-hatch-light'
          } ${animated ? 'tc-hatch-animated' : ''}`}
      />
    </div>
  );
};

