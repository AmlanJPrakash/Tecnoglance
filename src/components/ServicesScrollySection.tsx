import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export interface HomeServiceItem {
  title: string;
  description: string;
  to: string;
  imageSrc: string;
}

interface ServicesScrollySectionProps {
  services: HomeServiceItem[];
}

/**
 * Minimal geometric service marks rendered on the deep steel-blue grid.
 */
export const ServiceGlyph: React.FC<{ index: number }> = ({ index }) => {
  const variant = index % 8;

  if (variant === 0) {
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <circle cx="12" cy="12" r="7" className="fill-white/25 transition-colors group-hover:fill-white/40" />
        <circle cx="28" cy="12" r="7" className="fill-white/25 transition-colors group-hover:fill-white/40" />
        <circle cx="12" cy="28" r="7" className="fill-[#7DD3FC] transition-colors group-hover:fill-[#D78B51]" />
        <circle cx="28" cy="28" r="7" className="fill-white/25 transition-colors group-hover:fill-white/40" />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        {[4, 10, 16, 22, 28, 34].map((x, i) => (
          <rect
            key={x}
            x={x}
            y="8"
            width="3"
            height="24"
            rx="1"
            className={
              i < 3
                ? 'fill-[#7DD3FC] transition-colors group-hover:fill-[#D78B51]'
                : 'fill-white/25 transition-colors group-hover:fill-white/40'
            }
          />
        ))}
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <circle cx="20" cy="20" r="12" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" />
        <circle
          cx="20"
          cy="20"
          r="5"
          className="fill-[#7DD3FC] transition-colors group-hover:fill-[#D78B51]"
        />
        <path d="M20 4v6M20 30v6M4 20h6M30 20h6" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
      </svg>
    );
  }

  if (variant === 3) {
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <rect x="5" y="5" width="12" height="12" rx="2" className="fill-[#7DD3FC] transition-colors group-hover:fill-[#D78B51]" />
        <rect x="21" y="5" width="14" height="12" rx="2" className="fill-white/25 transition-colors group-hover:fill-white/40" />
        <rect x="5" y="21" width="18" height="14" rx="2" className="fill-white/25 transition-colors group-hover:fill-white/40" />
        <rect x="27" y="21" width="8" height="14" rx="2" className="fill-white/40" />
      </svg>
    );
  }

  if (variant === 4) {
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <rect x="6" y="7" width="28" height="6" rx="1.5" className="fill-[#7DD3FC] transition-colors group-hover:fill-[#D78B51]" />
        <rect x="6" y="17" width="22" height="6" rx="1.5" className="fill-white/40" />
        <rect x="6" y="27" width="14" height="6" rx="1.5" className="fill-white/25" />
      </svg>
    );
  }

  if (variant === 5) {
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <path d="M8 28 A16 16 0 0 1 32 28" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="3" strokeLinecap="round" />
        <path
          d="M13 28 A10 10 0 0 1 27 28"
          fill="none"
          className="stroke-[#7DD3FC] transition-colors group-hover:stroke-[#D78B51]"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="20" cy="29" r="3.5" className="fill-[#7DD3FC] transition-colors group-hover:fill-[#D78B51]" />
      </svg>
    );
  }

  if (variant === 6) {
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <path d="M10 12 L28 12 L20 28 Z" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" />
        <circle cx="10" cy="12" r="4.5" className="fill-[#7DD3FC] transition-colors group-hover:fill-[#D78B51]" />
        <circle cx="28" cy="12" r="4.5" className="fill-white/45" />
        <circle cx="20" cy="28" r="4.5" className="fill-white/25" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
      {[10, 20, 30].map((y, row) =>
        [10, 20, 30].map((x, col) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="3.2"
            className={
              row + col <= 1
                ? 'fill-[#7DD3FC] transition-colors group-hover:fill-[#D78B51]'
                : 'fill-white/25 transition-colors group-hover:fill-white/40'
            }
          />
        ))
      )}
    </svg>
  );
};

export const ServicesScrollySection: React.FC<ServicesScrollySectionProps> = ({ services }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const heading = headingRef.current;
    const divider = dividerRef.current;
    if (!section || !bg || !heading) return;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce) return;

    const ctx = gsap.context(() => {
      const cells = section.querySelectorAll('.svc-grid-cell');

      // Initial states: 1) Blue backdrop hidden via subtle clip -> 2) Heading -> 3) Services
      gsap.set(bg, { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.9 });
      gsap.set(heading, { opacity: 0, y: 32 });
      if (divider) gsap.set(divider, { scaleX: 0, transformOrigin: 'left center' });
      gsap.set(cells, { opacity: 0, y: 24 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          end: 'bottom 88%',
          scrub: 0.8,
        },
      });

      // Phase 1: Deep blue color sweeps in smoothly
      tl.to(
        bg,
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.28,
          ease: 'power2.out',
        },
        0
      );

      // Phase 2: Heading band fades & rises into place
      tl.to(
        heading,
        {
          opacity: 1,
          y: 0,
          duration: 0.2,
          ease: 'power2.out',
        },
        0.18
      );

      if (divider) {
        tl.to(
          divider,
          {
            scaleX: 1,
            duration: 0.22,
            ease: 'power2.out',
          },
          0.26
        );
      }

      // Phase 3: Each service card fades in sequentially on scroll
      tl.to(
        cells,
        {
          opacity: 1,
          y: 0,
          duration: 0.2,
          stagger: 0.06,
          ease: 'power2.out',
        },
        0.3
      );
    }, section);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 220);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [services.length]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-white text-white"
    >
      {/* Animated Deep Steel-Blue Backdrop (sweeps in first on scroll) */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[#1D394B] will-change-transform"
      />

      {/* Top Heading Band — Appears Second on Scroll */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-22 lg:px-24">
        <div ref={headingRef} className="max-w-3xl will-change-transform">
          <div className="bg-accent-gradient h-1 w-14" />
          <h2 className="mt-5 font-display font-semibold text-white">
            From raw data to real decisions.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200/85">
            Geospatial, survey, AI, and software services for every stage of your project —
            handled by dedicated analysts and engineers under one roof.
          </p>
        </div>
      </div>

      {/* Full-Width Architectural Horizontal Divider */}
      <div ref={dividerRef} className="relative z-10 border-t border-white/12 will-change-transform" />

      {/* 3-Per-Row Blue Architectural Hairline Grid — Cards Appear Sequentially on Scroll */}
      <div className="relative z-10 mx-auto max-w-[1440px] border-x border-white/12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <div
              key={service.title}
              className="svc-grid-cell border-b border-white/12 will-change-transform md:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0"
            >
              <Link
                to={service.to}
                className="group flex h-full min-h-[280px] flex-col justify-between px-8 py-10 transition-colors hover:bg-white/[0.04] md:px-10 md:py-12"
              >
                <div>
                  <ServiceGlyph index={idx} />
                </div>

                <div className="mt-12">
                  <h3 className="font-display !text-[24px] font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200/80">
                    {service.description}
                  </p>
                  <span className="mt-6 inline-block border-b border-white/45 pb-0.5 text-xs font-medium text-white transition-colors group-hover:border-[#D78B51] group-hover:text-[#FDBA74]">
                    Read more
                  </span>
                </div>
              </Link>
            </div>
          ))}

          {/* 9th Balancing CTA Cell for a Complete 3×3 Grid */}
          <div className="svc-grid-cell border-b border-white/12 will-change-transform md:col-span-2 lg:col-span-1">
            <Link
              to="/services"
              className="group flex h-full min-h-[280px] flex-col justify-between bg-[#34637D]/25 px-8 py-10 transition-colors hover:bg-[#34637D]/45 md:px-10 md:py-12"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-white/25 text-white transition-colors group-hover:border-[#D78B51] group-hover:text-[#FDBA74]">
                <ArrowUpRight className="h-4 w-4" />
              </div>
              <div className="mt-12">
                <h3 className="font-display !text-[24px] font-semibold tracking-tight text-white">
                  Explore all 11 services
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-200/80">
                  Browse the complete directory of geospatial, survey, BIM, AI, and engineering capabilities.
                </p>
                <span className="mt-6 inline-block border-b border-white/45 pb-0.5 text-xs font-medium text-white transition-colors group-hover:border-[#D78B51] group-hover:text-[#FDBA74]">
                  View directory
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
