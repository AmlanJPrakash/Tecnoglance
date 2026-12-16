import React, { useId } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Reveal } from './AbstractPageTransition';
import { useSmoothScroll } from './SmoothScrollProvider';

interface InnerPageHeroProps {
  breadcrumb: React.ReactNode;
  title: string;
  subtitle: string;
  primaryCta: {
    label: string;
    scrollTo?: string;
    to?: string;
  };
  secondaryCta?: {
    label: string;
    scrollTo?: string;
    to?: string;
  };
  imageSrc: string;
  imageAlt: string;
  imageLabel?: string;
  objectPosition?: string;
}

export const InnerPageHero: React.FC<InnerPageHeroProps> = ({
  breadcrumb,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  imageSrc,
  imageAlt,
  imageLabel,
  objectPosition = 'object-center',
}) => {
  const { scrollToId } = useSmoothScroll();
  const clipId = useId().replace(/:/g, '');

  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white lg:min-h-[70vh]">
      {/* Left Text Container aligned to 1440px site grid */}
      <div className="relative z-10 mx-auto flex max-w-[1440px] items-center px-6 md:px-12 lg:min-h-[70vh] lg:px-24">
        <Reveal className="w-full py-12 md:py-16 lg:w-[48%] lg:py-16 lg:pr-12">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-5 shrink-0 bg-[#DB8D53]" />
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-[#475569] uppercase">
              {breadcrumb}
            </div>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#1D394B] md:text-5xl lg:text-[58px]">
            {title}
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#526475] md:text-lg">
            {subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            {primaryCta.scrollTo ? (
              <button
                type="button"
                onClick={() => scrollToId(primaryCta.scrollTo!)}
                className="inline-flex items-center gap-2 rounded-[5px] bg-[#DB8D53] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#C57840]"
              >
                <span>{primaryCta.label}</span>
                <ArrowDown className="h-4 w-4" />
              </button>
            ) : (
              <Link
                to={primaryCta.to || '/contact'}
                className="inline-flex items-center gap-2 rounded-[5px] bg-[#DB8D53] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#C57840]"
              >
                <span>{primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}

            {secondaryCta &&
              (secondaryCta.scrollTo ? (
                <button
                  type="button"
                  onClick={() => scrollToId(secondaryCta.scrollTo!)}
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[#CBD5E1] bg-white px-7 py-4 text-sm font-semibold text-[#1D394B] transition-colors hover:border-[#366684] hover:bg-[#F2F6F9]"
                >
                  <span>{secondaryCta.label}</span>
                  <ArrowDown className="h-4 w-4" />
                </button>
              ) : (
                <Link
                  to={secondaryCta.to || '/contact'}
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[#CBD5E1] bg-white px-7 py-4 text-sm font-semibold text-[#1D394B] transition-colors hover:border-[#366684] hover:bg-[#F2F6F9]"
                >
                  <span>{secondaryCta.label}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ))}
          </div>
        </Reveal>
      </div>

      {/* Right Full-Bleed Sweeping Curved Image (zero right gap on any viewport width) */}
      <div className="relative h-[400px] w-full sm:h-[460px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[54%]">
        <div className="relative h-full w-full overflow-hidden">
          <svg className="absolute h-0 w-0" aria-hidden="true">
            <defs>
              <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                <path d="M 0.34,0 L 1,0 L 1,1 L 0.08,1 C -0.02,0.82 0.04,0.44 0.34,0 Z" />
              </clipPath>
            </defs>
          </svg>

          {/* Clipped Image */}
          <div
            className="relative h-full w-full bg-[#366684]"
            style={{ clipPath: `url(#${clipId})` }}
          >
            <motion.img
              src={encodeURI(imageSrc)}
              alt={imageAlt}
              initial={{ scale: 1.02 }}
              animate={{ scale: [1.02, 1.06, 1.02] }}
              transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
              className={`h-full w-full object-cover ${objectPosition} will-change-transform`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D394B]/55 via-transparent to-transparent" />

            {/* Bottom-Right Sweeping Animated Copper & Steel-Blue Accent */}
            <motion.svg
              viewBox="0 0 220 120"
              className="pointer-events-none absolute bottom-0 right-0 h-24 w-44 md:h-32 md:w-60"
              fill="none"
              preserveAspectRatio="none"
              animate={{ scale: [1, 1.05, 1], x: [0, -3, 0], y: [0, -2, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '220px 120px' }}
            >
              <path d="M 15,120 Q 125,75 220,0 L 220,120 Z" fill="#366684" fillOpacity="0.45" />
              <path d="M 40,120 Q 140,85 220,15 L 220,120 Z" fill="#DB8D53" />
            </motion.svg>
          </div>

          {/* Sweeping Slate-Blue + Copper Animated Border Curve Overlay */}
          <svg
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <motion.path
              d="M 340,0 C 40,440 -20,820 80,1000"
              stroke="#366684"
              strokeWidth="12"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0.15, opacity: 0.5 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Subtle traveling pulse along the steel-blue curve */}
            <motion.path
              d="M 340,0 C 40,440 -20,820 80,1000"
              stroke="#7DD3FC"
              strokeOpacity="0.35"
              strokeWidth="3"
              strokeDasharray="180 900"
              vectorEffect="non-scaling-stroke"
              animate={{ strokeDashoffset: [0, -1080] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
          </svg>

          {/* Image Caption Badge */}
          {imageLabel && (
            <div className="absolute bottom-8 left-[16%] z-10 rounded-[3px] border border-white/15 bg-[#1D394B]/90 px-4 py-2 shadow-lg backdrop-blur-md">
              <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-white uppercase">
                {imageLabel}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
