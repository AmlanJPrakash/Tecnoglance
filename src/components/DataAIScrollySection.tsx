import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export interface ServiceCardItem {
  title: string;
  description: string;
  to: string;
  imageSrc: string;
}

export const DataAIScrollySection: React.FC<{ cards: ServiceCardItem[] }> = ({ cards }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const railSlotRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const slot = railSlotRef.current;
    const panel = panelRef.current;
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

        const slotRect = slot.getBoundingClientRect();
        const sectionRect = section.getBoundingClientRect();
        const targetWidth = slotRect.right - sectionRect.left;

        const cardEls = section.querySelectorAll('.data-ai-card');

        gsap.set(panel, {
          x: 0,
          y: 0,
          width: section.clientWidth,
          height: section.clientHeight,
        });
        gsap.set(cardEls, { opacity: 0, y: 40 });
        if (scrollCue) gsap.set(scrollCue, { opacity: 1, y: 0 });

        tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=130%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        if (scrollCue) {
          tl.to(scrollCue, { opacity: 0, y: 12, duration: 0.12, ease: 'power1.out' }, 0);
        }

        tl.to(
          panel,
          {
            width: targetWidth,
            duration: 0.6,
            ease: 'power2.inOut',
          },
          0
        );

        tl.to(
          cardEls,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.12,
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
      gsap.set([panel, ...section.querySelectorAll('.data-ai-card')], { clearProps: 'all' });
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
    };
  }, [cards.length]);

  return (
    <section
      id="data-ai"
      ref={sectionRef}
      className="relative flex flex-col-reverse overflow-hidden border-t border-[#E2E8F0] bg-white lg:block lg:h-screen"
    >
      <div className="mx-auto grid h-full max-w-[1440px] grid-cols-1 items-center lg:grid-cols-12">
        <div ref={railSlotRef} aria-hidden="true" className="hidden lg:col-span-4 lg:block" />

        <div className="px-6 py-16 md:px-12 lg:col-span-8 lg:px-14 lg:py-0">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {cards.map((card) => (
              <div key={card.title} className="data-ai-card will-change-transform">
                <Link
                  to={card.to}
                  className="card-tactile group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] bg-white">
                    <img
                      src={encodeURI(card.imageSrc)}
                      alt={card.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-4 p-7">
                    <div>
                      <h3 className="font-display font-semibold text-[#1D394B] group-hover:text-[#366684]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {card.description}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#E2E8F0] bg-white text-[#366684] transition-colors group-hover:bg-[#366684] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Screen -> Left Steel-Blue Panel */}
      <div
        ref={panelRef}
        className="rail-steel-depth bg-coord-grid-dark relative flex flex-col justify-center px-6 py-16 text-white md:px-12 lg:absolute lg:left-0 lg:top-0 lg:z-20 lg:h-screen lg:px-14 will-change-transform"
      >
        <div className="mx-auto w-full max-w-lg">
          <div className="h-1 w-14 bg-accent-gradient" />
          <h2 className="mt-6 font-display font-semibold text-white">Data &amp; AI</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-100/90">
            Prepare training data and develop AI products for specific industries and workflows.
          </p>
        </div>
      </div>

      <div
        ref={scrollCueRef}
        className="pointer-events-none absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2.5 rounded-full bg-[#0F172A]/45 px-4 py-2 font-mono text-[10px] tracking-[0.14em] text-white uppercase backdrop-blur-sm will-change-transform lg:inline-flex"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-gradient" />
        <span>Scroll to explore Data &amp; AI</span>
      </div>
    </section>
  );
};
