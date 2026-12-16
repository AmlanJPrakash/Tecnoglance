import React from 'react';
import { motion } from 'framer-motion';

export type CardGraphicVariant =
  | 'annotation'
  | 'lidar'
  | 'mapping'
  | 'cad'
  | 'telecom'
  | 'ai'
  | 'land'
  | 'gis'
  | 'software'
  | 'tiles'
  | 'shield'
  | 'pulse';

const PALETTES: Record<CardGraphicVariant, { bg: string; primary: string; secondary: string }> = {
  annotation: { bg: '#366684', primary: '#4D86A8', secondary: '#DB8D53' },
  lidar: { bg: '#254D66', primary: '#3B7294', secondary: '#E09D69' },
  mapping: { bg: '#DB8D53', primary: '#E7A675', secondary: '#366684' },
  cad: { bg: '#2F5B76', primary: '#497F9F', secondary: '#DB8D53' },
  telecom: { bg: '#C67A42', primary: '#DF9B68', secondary: '#254D66' },
  ai: { bg: '#1D394B', primary: '#366684', secondary: '#DB8D53' },
  land: { bg: '#3C7564', primary: '#549682', secondary: '#DB8D53' },
  gis: { bg: '#366684', primary: '#568EAE', secondary: '#E4A16D' },
  software: { bg: '#284D65', primary: '#3F7292', secondary: '#DB8D53' },
  tiles: { bg: '#366684', primary: '#4C84A6', secondary: '#DB8D53' },
  shield: { bg: '#DB8D53', primary: '#E5A370', secondary: '#1D394B' },
  pulse: { bg: '#2B536C', primary: '#43799B', secondary: '#DB8D53' },
};

/**
 * Solid-color bold geometric animated SVG headers for cards,
 * inspired by Bytebase's solid-fill geometric card illustrations.
 */
export const CardSvgGraphic: React.FC<{ variant: CardGraphicVariant }> = ({ variant }) => {
  const { bg, primary, secondary } = PALETTES[variant];

  return (
    <div
      className="relative h-36 w-full overflow-hidden border-b border-[#E2E8F0]"
      style={{ backgroundColor: bg }}
    >
      <svg
        viewBox="0 0 360 144"
        fill="none"
        className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        preserveAspectRatio="xMidYMid slice"
      >
        {(variant === 'annotation' || variant === 'ai' || variant === 'software') && (
          <g>
            {/* Large solid geometric semi-circles & shifting blocks */}
            <motion.path
              d="M360 0 A 72 72 0 0 0 288 72 L 360 72 Z"
              fill={primary}
              animate={{ x: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M360 72 A 72 72 0 0 0 288 144 L 360 144 Z"
              fill={secondary}
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '360px 144px' }}
            />
            <motion.rect
              x="28"
              y="26"
              width="76"
              height="92"
              rx="6"
              fill={primary}
              animate={{ y: [26, 20, 26] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="148"
              cy="72"
              r="28"
              fill={secondary}
              animate={{ scale: [0.92, 1.08, 0.92] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '148px 72px' }}
            />
            <circle cx="148" cy="72" r="10" fill={bg} />
          </g>
        )}

        {(variant === 'lidar' || variant === 'telecom' || variant === 'pulse') && (
          <g>
            {/* Bold concentric solid rings & sweeping arcs */}
            <motion.circle
              cx="275"
              cy="72"
              r="64"
              fill={primary}
              animate={{ scale: [0.95, 1.06, 0.95] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '275px 72px' }}
            />
            <motion.circle
              cx="275"
              cy="72"
              r="38"
              fill={secondary}
              animate={{ scale: [1.05, 0.92, 1.05] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '275px 72px' }}
            />
            <circle cx="275" cy="72" r="14" fill={bg} />
            <motion.path
              d="M0 112 Q 70 48, 150 92 T 230 52 L 230 144 L 0 144 Z"
              fill={primary}
              fillOpacity="0.55"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </g>
        )}

        {(variant === 'mapping' || variant === 'land' || variant === 'shield') && (
          <g>
            {/* Solid interlocking geometric arcs & diamond blocks */}
            <motion.path
              d="M252 0 C252 39.76 284.24 72 324 72 L360 72 L360 0 Z"
              fill={primary}
              animate={{ x: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M252 144 C252 104.24 284.24 72 324 72 L360 72 L360 144 Z"
              fill={secondary}
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.polygon
              points="96,24 152,72 96,120 40,72"
              fill={primary}
              animate={{ rotate: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '96px 72px' }}
            />
            <motion.circle
              cx="188"
              cy="72"
              r="22"
              fill={secondary}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </g>
        )}

        {(variant === 'cad' || variant === 'gis' || variant === 'tiles') && (
          <g>
            {/* Solid stacked isometric planes & quarter-circle corner tiles */}
            <motion.polygon
              points="126,18 206,46 126,74 46,46"
              fill={secondary}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.polygon
              points="126,50 206,78 126,106 46,78"
              fill={primary}
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <polygon points="126,82 206,110 126,138 46,110" fill="#FFFFFF" fillOpacity="0.18" />
            <motion.path
              d="M270 144 A 90 90 0 0 1 360 54 L 360 144 Z"
              fill={primary}
              animate={{ scale: [0.96, 1.04, 0.96] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '360px 144px' }}
            />
            <circle cx="316" cy="100" r="14" fill={secondary} />
          </g>
        )}
      </svg>
    </div>
  );
};
