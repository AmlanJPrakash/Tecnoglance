import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import AnimatedContent from './AnimatedContent';

/**
 * Minimal, smooth page-opening transition:
 * A soft frosted editorial veil that dissolves smoothly on route change.
 */
export const PageOpeningCurtain: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`loader-${pathname}`}
        className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-white/85 backdrop-blur-sm"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="flex flex-col items-center gap-3"
          initial={{ opacity: 0.9, scale: 0.96 }}
          animate={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="h-[2px] w-16 overflow-hidden bg-[#E2E8F0]">
            <motion.div
              className="h-full w-full origin-left bg-accent-gradient"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export const PageTransitionShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  stagger?: number;
  distance?: number;
  direction?: 'vertical' | 'horizontal';
  blur?: number;
  trigger?: 'scroll' | 'mount';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 28,
  stagger = 0,
  distance,
  direction = 'vertical',
  blur = 0,
  trigger = 'scroll',
}) => (
  <AnimatedContent
    className={className}
    distance={distance ?? y}
    direction={direction}
    duration={0.75}
    ease="power3.out"
    delay={delay}
    stagger={stagger}
    blur={blur}
    trigger={trigger}
    threshold={0.1}
    once
  >
    {children}
  </AnimatedContent>
);

export type VisualMotif =
  | 'aerial'
  | 'vision'
  | 'lidar'
  | 'ai'
  | 'telecom'
  | 'mapping'
  | 'land'
  | 'gis'
  | 'cad'
  | 'software'
  | 'urban'
  | 'about'
  | 'careers'
  | 'contact';

export const AbstractVisual: React.FC<{
  motif: VisualMotif;
  className?: string;
  label?: string;
  imageSrc?: string;
  alt?: string;
  objectPosition?: string;
  kenBurns?: boolean;
}> = ({
  className = '',
  label,
  imageSrc,
  alt,
  objectPosition = 'object-center',
  kenBurns = false,
}) => {
  return (
    <div
      className={`photo-tint-bronze group relative overflow-hidden ${className}`}
    >
      {imageSrc ? (
        <>
          {kenBurns ? (
            <motion.img
              src={encodeURI(imageSrc)}
              alt={alt || label || 'Tecnoglance visual'}
              initial={{ scale: 1.04, x: '-1.5%', y: '0%' }}
              animate={{
                scale: [1.04, 1.13, 1.04],
                x: ['-1.5%', '2%', '-1.5%'],
                y: ['0%', '-1.2%', '0%'],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`h-full w-full object-cover ${objectPosition} will-change-transform`}
            />
          ) : (
            <img
              src={encodeURI(imageSrc)}
              alt={alt || label || 'Tecnoglance visual'}
              loading="lazy"
              className={`h-full w-full object-cover ${objectPosition} transition-transform duration-700 group-hover:scale-[1.03]`}
            />
          )}
          <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#24150D]/45 via-transparent to-transparent" />
        </>
      ) : (
        <div className="bg-coord-grid-dark h-full w-full" />
      )}
    </div>
  );
};
