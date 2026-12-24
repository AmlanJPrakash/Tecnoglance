import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { Reveal } from './AbstractPageTransition';

export const RawClassifiedSliderSection: React.FC = () => {
  const [split, setSplit] = useState(50);
  const cardRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateSplit = (clientX: number) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const pct = Math.max(0, Math.min(100, Math.round(((clientX - rect.left) / rect.width) * 100)));
    setSplit(pct);
  };

  return (
    <section
      id="raw-classified"
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-white"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 divide-y divide-[#E2E8F0] border-x border-[#E2E8F0] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left Framed Interactive Before/After Slider */}
        <div className="bg-white p-4 sm:p-6 lg:col-span-7 lg:p-8">
          <div
            ref={cardRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              updateSplit(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              updateSplit(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
            className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden border border-[#E2E8F0] bg-[#141416]"
            style={{ touchAction: 'none' }}
          >
            {/* Base Raw Aerial Imagery */}
            <img
              src="/assets/raw-aerial.png"
              alt="Raw aerial drone imagery"
              draggable={false}
              className="h-full w-full object-cover object-center"
            />

            {/* Clipped Classified Parcel & Land-Use Layer */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 0 0 ${split}%)` }}
            >
              <img
                src="/assets/raw-classified.png"
                alt="Classified parcel boundaries and land-use map"
                draggable={false}
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Corner Labels */}
            <span className="pointer-events-none absolute left-4 top-4 rounded-[4px] bg-[#1D394B]/88 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white uppercase backdrop-blur-xs">
              Raw
            </span>
            <span className="pointer-events-none absolute right-4 top-4 rounded-[4px] bg-[#34637D]/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white uppercase backdrop-blur-xs">
              Classified
            </span>

            {/* Split Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/95 shadow-[0_0_12px_rgba(0,0,0,0.45)]"
              style={{ left: `${split}%` }}
            >
              <div className="bg-accent-gradient absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-white shadow-lg">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Clean Editorial Copy */}
        <Reveal className="flex flex-col justify-center px-6 py-14 md:px-12 lg:col-span-5 lg:px-14 lg:py-16">
          <div className="bg-accent-gradient h-1 w-12" />
          <h2 className="mt-5 font-display font-semibold text-[#1D394B]">
            From raw aerial imagery to cadastral intelligence.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#475569] md:text-base">
            Slide to compare raw drone orthophotos against digitized parcel boundaries, building
            footprints, road corridors, and verified land-use classifications ready for municipal
            and utility GIS workflows.
          </p>
        </Reveal>
      </div>
    </section>
  );
};
