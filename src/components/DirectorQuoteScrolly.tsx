import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const DirectorQuoteScrolly: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const quotePanelRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const slot = slotRef.current;
    const panel = quotePanelRef.current;
    const scrollCue = scrollCueRef.current;
    if (!section || !slot || !panel) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      let tl: gsap.core.Timeline | null = null;

      const buildTimeline = () => {
        if (tl) {
          tl.scrollTrigger?.kill();
          tl.kill();
          tl = null;
        }

        const sRect = section.getBoundingClientRect();
        const tRect = slot.getBoundingClientRect();
        const target = {
          x: tRect.left - sRect.left,
          y: tRect.top - sRect.top,
          width: section.clientWidth - (tRect.left - sRect.left),
          height: tRect.height,
        };

        const leftItems = section.querySelectorAll('.md-stagger');

        // Start: Full-screen steel-blue quote panel, portrait/info hidden on left
        gsap.set(panel, {
          x: 0,
          y: 0,
          width: section.clientWidth,
          height: window.innerHeight,
          borderTopLeftRadius: '0px',
          borderBottomLeftRadius: '0px',
          boxShadow: '0 0 0 rgba(15, 23, 42, 0)',
        });
        gsap.set(leftItems, { opacity: 0, x: -50 });
        if (scrollCue) gsap.set(scrollCue, { opacity: 1, y: 0 });

        tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=150%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        if (scrollCue) {
          tl.to(scrollCue, { opacity: 0, y: 12, duration: 0.12, ease: 'power1.out' }, 0);
        }

        // Smoothly shrink quote panel to extreme-right inset slot
        tl.to(
          panel,
          {
            x: target.x,
            y: target.y,
            width: target.width,
            height: target.height,
            borderTopLeftRadius: '10px',
            borderBottomLeftRadius: '10px',
            boxShadow: '0 24px 60px -24px rgba(15, 23, 42, 0.28)',
            duration: 1,
            ease: 'power2.inOut',
          },
          0
        );

        // Reveal MD portrait, name, and role on the left white side
        tl.to(
          leftItems,
          {
            opacity: 1,
            x: 0,
            duration: 0.42,
            stagger: 0.08,
            ease: 'power2.out',
          },
          0.38
        );
      };

      buildTimeline();

      let resizeTimer: number | undefined;
      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          buildTimeline();
          ScrollTrigger.refresh();
        }, 160);
      };
      window.addEventListener('resize', onResize, { passive: true });

      return () => {
        window.clearTimeout(resizeTimer);
        window.removeEventListener('resize', onResize);
        if (tl) {
          tl.scrollTrigger?.kill();
          tl.kill();
        }
      };
    });

    mm.add('(max-width: 1023px)', () => {
      gsap.set([panel, ...section.querySelectorAll('.md-stagger')], { clearProps: 'all' });
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col-reverse overflow-hidden border-t border-[#E2E8F0] bg-white py-14 lg:block lg:h-screen lg:py-0"
    >
      {/* Left White Column — MD Portrait & Details */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] items-center px-6 pt-8 md:px-12 lg:px-24 lg:pt-0">
        <div className="w-full lg:w-[34%] lg:pr-8">
          <div className="md-stagger h-44 w-44 overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white p-1 shadow-sm will-change-transform sm:h-48 sm:w-48">
            <img
              src={encodeURI('/assets/About/Mr. Dipti Ranjan Nayak portrait.png')}
              alt="Mr. Dipti Ranjan Nayak"
              className="h-full w-full rounded-[4px] object-cover object-top"
            />
          </div>
          <h3 className="md-stagger mt-6 font-display !text-2xl font-semibold text-[#1D394B] will-change-transform">
            Mr. Dipti Ranjan Nayak
          </h3>
          <p className="md-stagger mt-1.5 text-sm text-[#526475] will-change-transform">
            Managing Director, Tecnoglance Consulting Pvt. Ltd.
          </p>
        </div>
      </div>

      {/* Invisible Right Slot — defines final flush-right quote panel position */}
      <div
        ref={slotRef}
        aria-hidden="true"
        className="pointer-events-none hidden lg:absolute lg:right-0 lg:top-1/2 lg:block lg:h-[68vh] lg:w-[60%] lg:-translate-y-1/2"
      />

      {/* Full-Screen -> Extreme-Right Steel-Blue Quote Panel */}
      <div
        ref={quotePanelRef}
        className="rail-steel-depth bg-coord-grid-dark relative flex flex-col justify-center px-8 py-16 text-white md:px-14 lg:absolute lg:left-0 lg:top-0 lg:z-20 lg:h-screen lg:w-full lg:px-16 xl:px-24 will-change-transform"
      >
        <div className="mx-auto w-full max-w-3xl">
          <div className="h-1 w-14 bg-accent-gradient" />
          <blockquote className="mt-7 font-display text-2xl font-semibold leading-[1.24] tracking-[-0.025em] text-white md:text-4xl lg:text-[42px]">
            “Our success is measured not only by the projects we deliver, but by the confidence our
            clients place in us.”
          </blockquote>
          <p className="mt-7 font-mono text-xs tracking-[0.08em] text-slate-200/90">
            Mr. Dipti Ranjan Nayak · Managing Director
          </p>
        </div>
      </div>

      {/* Desktop Scroll Cue */}
      <div
        ref={scrollCueRef}
        className="pointer-events-none absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2.5 rounded-full bg-[#0F172A]/45 px-4 py-2 font-mono text-[10px] tracking-[0.14em] text-white uppercase backdrop-blur-sm will-change-transform lg:inline-flex"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-gradient" />
        <span>Scroll to read message</span>
      </div>
    </section>
  );
};
