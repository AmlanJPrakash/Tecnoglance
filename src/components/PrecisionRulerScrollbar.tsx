import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useSmoothScroll } from './SmoothScrollProvider';

export interface RulerSection {
  id: string;
  label: string;
  pct: number;
  topY: number;
}

const ROUTE_SECTION_OVERRIDES: Record<string, { id: string; label: string }[]> = {
  '/': [
    { id: 'hero', label: 'OVERVIEW' },
    { id: 'at-a-glance', label: 'EXPERIENCE' },
    { id: 'services', label: 'SERVICES' },
    { id: 'pipeline', label: 'PIPELINE' },
    { id: 'selected-work', label: 'CASE STUDIES' },
    { id: 'products', label: 'PRODUCTS' },
    { id: 'insights', label: 'INSIGHTS' },
    { id: 'testimonials', label: 'CLIENTS' },
  ],
  '/products': [
    { id: 'our-products', label: 'PLATFORMS' },
    { id: 'india-power-line', label: 'INDIA LIDAR' },
    { id: 'romania-building-interpretation', label: 'ROMANIA 2D' },
    { id: 'australia-satellite-mapping', label: 'AUSTRALIA' },
  ],
  '/services': [
    { id: 'data-ai', label: 'DATA & AI' },
    { id: 'geospatial', label: 'GEOSPATIAL' },
    { id: 'business-software', label: 'SOFTWARE' },
  ],
  '/careers': [
    { id: 'working', label: 'CULTURE' },
    { id: 'openings', label: 'OPENINGS' },
    { id: 'apply', label: 'APPLY' },
  ],
  '/contact': [
    { id: 'enquiries', label: 'ENQUIRIES' },
    { id: 'direct', label: 'DIRECT' },
    { id: 'office', label: 'HEAD OFFICE' },
  ],
};

function discoverPageSections(pathname: string): { id: string; label: string }[] {
  const preset = ROUTE_SECTION_OVERRIDES[pathname];
  if (preset) {
    return preset.filter((item) => Boolean(document.getElementById(item.id)));
  }

  const mainEl = document.querySelector('main');
  if (!mainEl) return [];

  const found: { id: string; label: string }[] = [];
  const sections = Array.from(mainEl.querySelectorAll('section'));
  sections.forEach((sec, idx) => {
    if (idx === 0) {
      if (!sec.id) sec.id = 'page-overview';
      found.push({ id: sec.id, label: 'OVERVIEW' });
      return;
    }
    const heading = sec.querySelector('h2, h3');
    const raw = heading?.textContent?.trim() || '';
    if (!raw || raw.length > 34) return;
    if (!sec.id) {
      sec.id = `sec-${idx}-${raw.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    }
    const shortLabel = raw
      .replace(/\.$/, '')
      .split(/\s+/)
      .slice(0, 3)
      .join(' ')
      .toUpperCase();
    found.push({ id: sec.id, label: shortLabel });
  });

  return found.slice(0, 8);
}

const ZOOM_SPAN = 14;
const APPROACH_WINDOW = 0.09;
const TICKS = Array.from({ length: 101 }, (_, i) => i);

export const GlobalRulerScrollbar: React.FC = () => {
  const { pathname } = useLocation();
  const { scrollToId } = useSmoothScroll();

  const trackRef = useRef<HTMLDivElement>(null);
  const zoomedRulerRef = useRef<HTMLDivElement>(null);
  const blueLineRef = useRef<HTMLDivElement>(null);
  const pctTextRef = useRef<HTMLSpanElement>(null);
  const viewportBoxRef = useRef<HTMLDivElement>(null);
  const cursorBarRef = useRef<HTMLDivElement>(null);
  const approachingRef = useRef<HTMLDivElement>(null);

  const draggingRef = useRef(false);
  const hoveredRef = useRef(false);
  const sectionsRef = useRef<RulerSection[]>([]);
  const viewportRatioRef = useRef(0.14);
  const activeIdxRef = useRef(0);
  const approachingIdxRef = useRef<number | null>(null);
  const scrollIdleTimerRef = useRef<number | null>(null);
  const rafPendingRef = useRef(false);

  const [sections, setSections] = useState<RulerSection[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [approachingIdx, setApproachingIdx] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [viewportRatio, setViewportRatio] = useState(0.14);

  useEffect(() => {
    document.documentElement.classList.add('has-ruler-scrollbar');
    return () => {
      document.documentElement.classList.remove('has-ruler-scrollbar');
    };
  }, []);

  // Recompute cached section positions on route change or document resize (never on scroll)
  useEffect(() => {
    const computeSections = () => {
      const base = discoverPageSections(pathname);
      const docH = Math.max(window.innerHeight, document.documentElement.scrollHeight);
      const maxScroll = Math.max(1, docH - window.innerHeight);
      const vpRatio = Math.max(0.06, Math.min(0.35, window.innerHeight / docH));
      viewportRatioRef.current = vpRatio;
      setViewportRatio(vpRatio);

      const mapped: RulerSection[] = base.map((item, idx) => {
        const el = document.getElementById(item.id);
        if (!el) {
          const pct = idx / Math.max(1, base.length - 1);
          return { ...item, pct, topY: pct * maxScroll };
        }
        const topY = el.getBoundingClientRect().top + window.scrollY - 90;
        return {
          ...item,
          topY,
          pct: Math.max(0.01, Math.min(0.96, topY / maxScroll)),
        };
      });
      sectionsRef.current = mapped;
      setSections(mapped);
    };

    const timer = window.setTimeout(computeSections, 180);
    const ro = new ResizeObserver(() => computeSections());
    ro.observe(document.body);
    window.addEventListener('resize', computeSections, { passive: true });
    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
      window.removeEventListener('resize', computeSections);
    };
  }, [pathname]);

  // GPU-composited scroll sync via single rAF, zero per-frame React setState
  useEffect(() => {
    const updateVisuals = () => {
      rafPendingRef.current = false;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollY = window.scrollY;
      const progress = Math.max(0, Math.min(1, scrollY / maxScroll));
      const progressPct = progress * 100;
      const zoomStart = Math.max(0, Math.min(100 - ZOOM_SPAN, progressPct - ZOOM_SPAN * 0.5));

      const trackEl = trackRef.current;
      const trackH = trackEl ? trackEl.clientHeight : 0;

      // 1. Shift zoomed ruler layer using translate3d (0 layout cost)
      if (zoomedRulerRef.current) {
        zoomedRulerRef.current.style.transform = `translate3d(0, ${-zoomStart}%, 0)`;
      }

      // 2. Position blue scroll line & update 3-digit % text directly
      if (blueLineRef.current && trackH > 0) {
        const viewStart = hoveredRef.current ? 0 : zoomStart;
        const viewSpan = hoveredRef.current ? 100 : ZOOM_SPAN;
        const trackRatio = (progressPct - viewStart) / viewSpan;
        blueLineRef.current.style.transform = `translate3d(0, ${trackRatio * trackH}px, 0)`;
      }
      if (pctTextRef.current) {
        pctTextRef.current.textContent = `${String(Math.round(progressPct)).padStart(3, '0')}%`;
      }

      // 3. Position viewport preview box directly
      if (viewportBoxRef.current && trackH > 0) {
        const vp = viewportRatioRef.current;
        const boxTopRatio = Math.max(0, Math.min(1 - vp, progress - vp / 2));
        viewportBoxRef.current.style.transform = `translate3d(0, ${boxTopRatio * trackH}px, 0)`;
      }

      // 4. Update activeIdx & approachingIdx ONLY when threshold crosses
      const list = sectionsRef.current;
      if (list.length > 0) {
        const triggerScrollY = scrollY + window.innerHeight * 0.36;
        let nextActive = 0;
        for (let i = 0; i < list.length; i++) {
          if (list[i].topY + 90 <= triggerScrollY) {
            nextActive = i;
          }
        }
        if (nextActive !== activeIdxRef.current) {
          activeIdxRef.current = nextActive;
          setActiveIdx(nextActive);
        }

        let nextApproach: number | null = null;
        if (nextActive + 1 < list.length) {
          const nextSec = list[nextActive + 1];
          const dist = nextSec.pct - progress;
          if (dist > 0 && dist <= APPROACH_WINDOW) {
            nextApproach = nextActive + 1;
            const approachT = 1 - dist / APPROACH_WINDOW;
            if (approachingRef.current && trackH > 0) {
              const yRatio = Math.max(0.22, Math.min(0.76, 0.76 - approachT * 0.52));
              approachingRef.current.style.transform = `translate3d(0, ${yRatio * trackH}px, 0)`;
            }
          }
        }
        if (nextApproach !== approachingIdxRef.current) {
          approachingIdxRef.current = nextApproach;
          setApproachingIdx(nextApproach);
        }
      }
    };

    const onScroll = () => {
      setIsScrolling((prev) => (prev ? prev : true));
      if (scrollIdleTimerRef.current) {
        window.clearTimeout(scrollIdleTimerRef.current);
      }
      scrollIdleTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
      }, 1200);

      if (!rafPendingRef.current) {
        rafPendingRef.current = true;
        requestAnimationFrame(updateVisuals);
      }
    };

    updateVisuals();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateVisuals, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateVisuals);
      if (scrollIdleTimerRef.current) {
        window.clearTimeout(scrollIdleTimerRef.current);
      }
    };
  }, [sections, isHovered]);

  const scrubToClientY = (clientY: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: ratio * maxScroll, behavior: 'auto' });
  };

  const visitedSections = useMemo(() => sections.slice(0, activeIdx + 1), [sections, activeIdx]);
  const approachingSection =
    approachingIdx !== null && sections[approachingIdx] ? sections[approachingIdx] : null;
  const upcomingSections = useMemo(() => {
    const start = approachingIdx !== null ? approachingIdx + 1 : activeIdx + 1;
    return sections.slice(start);
  }, [sections, activeIdx, approachingIdx]);

  const isActive = isHovered || isScrolling;

  return (
    <div
      onMouseEnter={() => {
        hoveredRef.current = true;
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
        setIsHovered(false);
        if (cursorBarRef.current) {
          cursorBarRef.current.style.opacity = '0';
        }
      }}
      className={`pointer-events-none fixed bottom-3 right-0 top-[90px] z-40 hidden w-60 select-none transition-opacity duration-300 lg:block ${
        isActive ? 'opacity-100' : 'opacity-20'
      }`}
    >
      {/* SECTION LABELS */}
      {isHovered ? (
        <div className="pointer-events-auto relative h-full w-full pr-14">
          {sections.map((sec, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToId(sec.id)}
                style={{ top: `${sec.pct * 100}%` }}
                className={`absolute right-14 -translate-y-1/2 text-right font-display uppercase tracking-[0.06em] transition-colors duration-150 ${
                  isCurrent
                    ? 'text-[13px] font-extrabold text-[#0B172A] dark:text-white'
                    : 'text-[11px] font-bold text-[#475569] hover:text-[#0B172A] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </div>
      ) : (
        <>
          {/* TOP-RIGHT STACK: Visited + Active Section */}
          <div className="pointer-events-auto absolute right-14 top-1 flex flex-col items-end gap-1">
            {visitedSections.map((sec, idx) => {
              const isCurrent = idx === activeIdx;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToId(sec.id)}
                  className={`text-right uppercase transition-colors duration-150 ${
                    isCurrent
                      ? 'pt-0.5 font-display text-base font-extrabold tracking-[-0.01em] text-[#0B172A] dark:text-white'
                      : 'font-mono text-[10px] font-semibold tracking-[0.14em] text-[#64748B]/75 hover:text-[#0B172A] dark:text-slate-400/70 dark:hover:text-white'
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </div>

          {/* APPROACHING SECTION: Vertical -90deg floating beside the ruler */}
          <div
            ref={approachingRef}
            style={{
              opacity: approachingSection ? 1 : 0,
              pointerEvents: approachingSection ? 'auto' : 'none',
            }}
            className="absolute right-14 top-0 will-change-transform transition-opacity duration-200"
          >
            {approachingSection && (
              <button
                type="button"
                onClick={() => scrollToId(approachingSection.id)}
                style={{ transform: 'translateY(-50%) rotate(-90deg)', transformOrigin: 'right center' }}
                className="whitespace-nowrap font-display text-xs font-bold uppercase tracking-[0.14em] text-[#334155]/90 hover:text-[#0B172A] dark:text-slate-300 dark:hover:text-white"
              >
                {approachingSection.label}
              </button>
            )}
          </div>

          {/* UPCOMING SECTIONS: Bottom-right stack */}
          <div className="pointer-events-auto absolute bottom-2 right-14 flex flex-col items-end gap-1">
            {upcomingSections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToId(sec.id)}
                className="text-right font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]/75 transition-colors hover:text-[#0B172A] dark:text-slate-400/70 dark:hover:text-white"
              >
                {sec.label}
              </button>
            ))}
          </div>
        </>
      )}

      {/* RIGHT-EDGE PRECISION RULER TRACK */}
      <div
        ref={trackRef}
        role="slider"
        aria-label="Page scroll ruler"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        tabIndex={0}
        onPointerDown={(e) => {
          draggingRef.current = true;
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          scrubToClientY(e.clientY);
        }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const yPx = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
          if (cursorBarRef.current) {
            cursorBarRef.current.style.opacity = '1';
            cursorBarRef.current.style.transform = `translate3d(0, ${yPx}px, 0)`;
          }
          if (draggingRef.current) {
            scrubToClientY(e.clientY);
          }
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="pointer-events-auto absolute bottom-0 right-0 top-0 w-14 cursor-crosshair overflow-hidden"
      >
        {/* UNHOVERED LAYER: Zoomed 14% window GPU-translated */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
            isHovered ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div
            ref={zoomedRulerRef}
            style={{ height: `${(100 / ZOOM_SPAN) * 100}%` }}
            className="relative w-full will-change-transform"
          >
            {TICKS.map((val) => {
              const isMajor = val % 5 === 0;
              return (
                <div
                  key={val}
                  style={{ top: `${val}%` }}
                  className="absolute right-0 flex -translate-y-1/2 items-center gap-1.5"
                >
                  {isMajor && (
                    <span className="font-mono text-[9px] leading-none text-[#64748B]/85 dark:text-slate-400/80">
                      {val}
                    </span>
                  )}
                  <span
                    className={`block h-[1px] ${
                      isMajor
                        ? 'w-3.5 bg-[#64748B]/75 dark:bg-slate-400/75'
                        : 'w-1.5 bg-[#94A3B8]/45 dark:bg-slate-500/45'
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* HOVERED LAYER: Full 0-100 static ruler */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {TICKS.map((val) => {
            const isMajor = val % 5 === 0;
            return (
              <div
                key={val}
                style={{ top: `${val}%` }}
                className="absolute right-0 flex -translate-y-1/2 items-center gap-1.5"
              >
                {isMajor && (
                  <span className="font-mono text-[9px] leading-none text-[#64748B]/85 dark:text-slate-400/80">
                    {val}
                  </span>
                )}
                <span
                  className={`block h-[1px] ${
                    isMajor
                      ? 'w-3.5 bg-[#64748B]/75 dark:bg-slate-400/75'
                      : 'w-1.5 bg-[#94A3B8]/40 dark:bg-slate-500/40'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Viewport Preview Box (Anchored at current scroll position when hovered) */}
        <div
          ref={viewportBoxRef}
          style={{ height: `${viewportRatio * 100}%` }}
          className={`pointer-events-none absolute right-0 top-0 w-13 border border-[#64748B]/35 bg-[#64748B]/12 transition-opacity duration-150 will-change-transform dark:border-white/25 dark:bg-white/10 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Current Scroll Position Glowing Blue Line + 3-digit % */}
        <div
          ref={blueLineRef}
          className="pointer-events-none absolute right-0 top-0 flex flex-col items-end will-change-transform"
        >
          <div className="h-[1.5px] w-13 -translate-y-1/2 bg-[#3B82F6] shadow-[0_0_10px_rgba(59,130,246,0.85)]" />
          <span
            ref={pctTextRef}
            className="mt-0.5 pr-1 font-mono text-[9px] font-bold tracking-wider text-[#3B82F6]"
          >
            000%
          </span>
        </div>

        {/* Hover Cursor Bar (Solid Thick Ink/White Line following cursor) */}
        <div
          ref={cursorBarRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute right-0 top-0 will-change-transform"
        >
          <div className="h-[3px] w-14 -translate-y-1/2 bg-[#0B172A] shadow-[0_0_8px_rgba(11,23,42,0.35)] dark:bg-white dark:shadow-[0_0_10px_rgba(255,255,255,0.6)]" />
        </div>
      </div>
    </div>
  );
};
