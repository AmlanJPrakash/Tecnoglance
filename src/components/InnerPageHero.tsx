import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Reveal } from './AbstractPageTransition';
import { useSmoothScroll } from './SmoothScrollProvider';

interface InnerPageHeroProps {
  breadcrumb?: React.ReactNode;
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

  return (
    <section className="border-b border-[#E2E8F0] bg-white pt-[68px]">
      <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-between px-6 py-14 md:px-12 md:py-20 lg:col-span-7 lg:px-16">
            <Reveal trigger="mount">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#64748B] uppercase"
              >
                {breadcrumb ?? (
                  <>
                    <Link to="/" className="transition-colors hover:text-[#34637D]">
                      Home
                    </Link>
                    <span>/</span>
                    <span className="text-[#1D394B]">{title}</span>
                  </>
                )}
              </nav>

              <div className="bg-accent-gradient mt-7 h-1 w-14" />

              <h1 className="mt-6 font-display font-semibold text-[#1D394B]">
                {title}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] md:text-lg">
                {subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                {primaryCta.scrollTo ? (
                  <button
                    type="button"
                    onClick={() => scrollToId(primaryCta.scrollTo!)}
                    className="group inline-flex h-11 items-stretch overflow-hidden rounded-[4px] border border-[#1D394B] bg-[#1D394B] text-sm font-medium text-white transition-colors hover:border-[#34637D] hover:bg-[#34637D]"
                  >
                    <span className="flex items-center px-5">{primaryCta.label}</span>
                    <span className="flex w-10 items-center justify-center border-l border-[#1D394B] bg-[#F8FAFC] text-[#1D394B] transition-colors group-hover:bg-white group-hover:text-[#34637D]">
                      <ArrowDown className="h-4 w-4" />
                    </span>
                  </button>
                ) : (
                  <Link
                    to={primaryCta.to || '/contact'}
                    className="group inline-flex h-11 items-stretch overflow-hidden rounded-[4px] border border-[#1D394B] bg-[#1D394B] text-sm font-medium text-white transition-colors hover:border-[#34637D] hover:bg-[#34637D]"
                  >
                    <span className="flex items-center px-5">{primaryCta.label}</span>
                    <span className="flex w-10 items-center justify-center border-l border-[#1D394B] bg-[#F8FAFC] text-[#1D394B] transition-colors group-hover:bg-white group-hover:text-[#34637D]">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                )}

                {secondaryCta &&
                  (secondaryCta.scrollTo ? (
                    <button
                      type="button"
                      onClick={() => scrollToId(secondaryCta.scrollTo!)}
                      className="inline-flex h-11 items-center gap-2 rounded-[4px] border border-[#CBD5E1] bg-white px-5 text-sm font-medium text-[#1D394B] transition-colors hover:border-[#34637D] hover:text-[#34637D]"
                    >
                      <span>{secondaryCta.label}</span>
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <Link
                      to={secondaryCta.to || '/contact'}
                      className="inline-flex h-11 items-center gap-2 rounded-[4px] border border-[#CBD5E1] bg-white px-5 text-sm font-medium text-[#1D394B] transition-colors hover:border-[#34637D] hover:text-[#34637D]"
                    >
                      <span>{secondaryCta.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
              </div>
            </Reveal>
          </div>

          {/* Right Framed Visual Column — fills cell edge-to-edge */}
          <div className="border-t border-[#E2E8F0] p-0 lg:col-span-5 lg:border-l lg:border-t-0">
            <Reveal trigger="mount" delay={0.08} className="h-full">
              <div className="photo-tint-bronze relative h-full min-h-[280px] w-full overflow-hidden">
                <img
                  src={encodeURI(imageSrc)}
                  alt={imageAlt}
                  className={`h-full w-full object-cover ${objectPosition}`}
                />
                {imageLabel && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-[#1D120C]/80 via-[#1D120C]/30 to-transparent p-5">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-white/90 uppercase">
                      {imageLabel}
                    </span>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
