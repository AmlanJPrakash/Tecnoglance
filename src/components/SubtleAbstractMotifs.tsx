import React from 'react';
import { motion } from 'framer-motion';

/**
 * Subtle topographic elevation contours that drift gently on GPU transform.
 * Used as a quiet background texture in hero and spatial sections.
 */
export const TopographicContourDrift: React.FC<{ className?: string; tone?: 'light' | 'dark' }> = ({
  className = '',
  tone = 'light',
}) => {
  const stroke = tone === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(54,102,132,0.09)';
  const accentStroke = tone === 'dark' ? 'rgba(219,141,83,0.18)' : 'rgba(219,141,83,0.22)';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden select-none ${className}`}
    >
      <motion.svg
        viewBox="0 0 800 500"
        fill="none"
        className="h-full w-full will-change-transform"
        animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M-40 120 C 120 60, 260 190, 440 130 C 610 75, 700 165, 840 110"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path
          d="M-40 185 C 140 125, 290 250, 460 185 C 630 125, 720 220, 840 175"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <path
          d="M-40 255 C 150 205, 310 315, 490 250 C 650 195, 740 285, 840 245"
          stroke={accentStroke}
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <path
          d="M-40 330 C 170 285, 320 385, 510 325 C 670 275, 750 350, 840 320"
          stroke={stroke}
          strokeWidth="1"
        />
        <path
          d="M-40 405 C 190 365, 340 445, 530 395 C 685 355, 760 415, 840 395"
          stroke={stroke}
          strokeWidth="1"
        />
      </motion.svg>
    </div>
  );
};

/**
 * Delicate orbital spatial constellation with a slow traveling signal dot.
 */
export const OrbitalNodeConstellation: React.FC<{
  className?: string;
  tone?: 'light' | 'dark';
}> = ({ className = '', tone = 'dark' }) => {
  const lineColor = tone === 'dark' ? 'rgba(255,255,255,0.14)' : 'rgba(54,102,132,0.16)';
  const nodeFill = tone === 'dark' ? 'rgba(255,255,255,0.45)' : 'rgba(54,102,132,0.45)';

  return (
    <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 260 180" fill="none" className="h-full w-full">
        {/* Hairline spatial vector web */}
        <path
          d="M28 138 L94 74 L172 98 L230 36 M94 74 L148 28 L230 36 M28 138 L138 148 L172 98"
          stroke={lineColor}
          strokeWidth="1"
        />
        {/* Animated signal pulse along primary vector */}
        <motion.path
          d="M28 138 L94 74 L172 98 L230 36"
          stroke="#DB8D53"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="18 220"
          animate={{ strokeDashoffset: [238, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
        />
        {/* Survey control nodes */}
        {[
          { cx: 28, cy: 138 },
          { cx: 94, cy: 74 },
          { cx: 148, cy: 28 },
          { cx: 172, cy: 98 },
          { cx: 138, cy: 148 },
          { cx: 230, cy: 36 },
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.cx} cy={pt.cy} r="2.5" fill={nodeFill} />
            {i % 2 === 1 && (
              <motion.circle
                cx={pt.cx}
                cy={pt.cy}
                r="6"
                stroke="#DB8D53"
                strokeWidth="0.9"
                initial={{ opacity: 0.6, scale: 0.8 }}
                animate={{ opacity: [0.55, 0, 0.55], scale: [0.85, 1.45, 0.85] }}
                transition={{ duration: 4, delay: i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
};

/**
 * Breathing survey crosshair & concentric ring for focal accents.
 */
export const CoordinatePulseCrosshair: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
    <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
      <motion.circle
        cx="32"
        cy="32"
        r="22"
        stroke="rgba(219,141,83,0.35)"
        strokeWidth="1"
        strokeDasharray="4 4"
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '32px 32px' }}
      />
      <circle cx="32" cy="32" r="11" stroke="rgba(54,102,132,0.3)" strokeWidth="1" />
      <path d="M32 6V16M32 48V58M6 32H16M48 32H58" stroke="#DB8D53" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="2.5" fill="#DB8D53" />
    </svg>
  </div>
);
