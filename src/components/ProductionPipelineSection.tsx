import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { Reveal } from './AbstractPageTransition';

type ViewMode = 'raw' | 'split' | 'gis';

export const ProductionPipelineSection: React.FC = () => {
  const [mode, setMode] = useState<ViewMode>('split');
  const [split, setSplit] = useState(48);
  const [showParcels, setShowParcels] = useState(true);
  const [showCorridors, setShowCorridors] = useState(true);
  const [showContours, setShowContours] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const selectMode = (next: ViewMode) => {
    setMode(next);
    if (next === 'raw') setSplit(100);
    else if (next === 'split') setSplit(48);
    else setSplit(0);
  };

  const updateSplit = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, Math.round(((clientX - rect.left) / rect.width) * 100)));
    setSplit(pct);
    setMode(pct >= 95 ? 'raw' : pct <= 5 ? 'gis' : 'split');
  };

  return (
    <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-14">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Compact Left Controls */}
          <Reveal className="lg:col-span-5">
            <div className="h-1 w-12 bg-[#DB8D53]" />
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-[#1D394B] md:text-4xl">
              Turn raw aerial capture into actionable spatial layers.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] md:text-base">
              Drag the handle or switch views to compare raw drone imagery against digitized GIS
              parcels and corridors.
            </p>

            {/* Compact Segmented Mode Switcher */}
            <div className="mt-6 inline-flex border border-[#E2E8F0] bg-white p-1">
              {(
                [
                  { id: 'raw', label: 'Raw Capture' },
                  { id: 'split', label: 'Split View' },
                  { id: 'gis', label: 'GIS Layers' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectMode(item.id)}
                  className={`px-4 py-2 text-xs font-semibold transition-colors ${
                    mode === item.id
                      ? 'bg-[#366684] text-white'
                      : 'text-[#475569] hover:text-[#1D394B]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Minimal Layer Chips */}
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: 'Parcels', active: showParcels, toggle: () => setShowParcels((v) => !v) },
                {
                  label: 'Corridors',
                  active: showCorridors,
                  toggle: () => setShowCorridors((v) => !v),
                },
                {
                  label: 'Contours',
                  active: showContours,
                  toggle: () => setShowContours((v) => !v),
                },
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.toggle}
                  className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs font-medium transition-colors ${
                    chip.active
                      ? 'border-[#366684]/40 bg-white text-[#1D394B]'
                      : 'border-[#E2E8F0] bg-transparent text-[#94A3B8]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      chip.active ? 'bg-[#DB8D53]' : 'bg-[#CBD5E1]'
                    }`}
                  />
                  <span>{chip.label}</span>
                </button>
              ))}
            </div>
          </Reveal>

          {/* Compact Right Interactive Viewport */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div
              ref={containerRef}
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
              className="relative h-[300px] w-full cursor-ew-resize select-none overflow-hidden border border-[#1D394B]/20 bg-[#142736] shadow-lg sm:h-[360px]"
            >
              {/* Base Image */}
              <img
                src="/assets/generated/portfolio-hero.jpg"
                alt="Raw aerial drone capture"
                draggable={false}
                className="h-full w-full object-cover"
              />

              {/* Clipped GIS Overlay */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{ clipPath: `inset(0 0 0 ${split}%)` }}
              >
                <img
                  src="/assets/generated/portfolio-hero.jpg"
                  alt="GIS engineering overlay"
                  draggable={false}
                  className="h-full w-full object-cover brightness-90 contrast-110 saturate-110"
                />
                <svg
                  viewBox="0 0 1200 620"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  fill="none"
                >
                  {showContours && (
                    <g stroke="#7DD3FC" strokeOpacity="0.45" strokeWidth="1.2">
                      <path d="M 40,120 Q 320,60 640,160 T 1180,100" />
                      <path d="M 40,210 Q 350,140 660,240 T 1180,190" />
                      <path d="M 40,340 Q 360,290 700,380 T 1180,310" />
                      <path d="M 40,460 Q 390,410 740,510 T 1180,450" />
                    </g>
                  )}

                  {showParcels && (
                    <g>
                      <polygon
                        points="430,45 630,45 620,165 425,165"
                        fill="#34D399"
                        fillOpacity="0.18"
                        stroke="#6EE7B7"
                        strokeWidth="2"
                      />
                      <polygon
                        points="655,55 885,55 875,180 650,180"
                        fill="#34D399"
                        fillOpacity="0.2"
                        stroke="#6EE7B7"
                        strokeWidth="2"
                      />
                      <polygon
                        points="900,55 1145,55 1135,180 890,180"
                        fill="#34D399"
                        fillOpacity="0.15"
                        stroke="#6EE7B7"
                        strokeWidth="2"
                      />
                      <polygon
                        points="710,265 905,270 895,415 700,410"
                        fill="#34D399"
                        fillOpacity="0.2"
                        stroke="#6EE7B7"
                        strokeWidth="2"
                      />
                      <polygon
                        points="920,270 1155,275 1145,420 910,415"
                        fill="#34D399"
                        fillOpacity="0.16"
                        stroke="#6EE7B7"
                        strokeWidth="2"
                      />
                      <polygon
                        points="635,310 705,305 712,375 638,380"
                        fill="#DB8D53"
                        fillOpacity="0.65"
                        stroke="#FDE68A"
                        strokeWidth="2.5"
                      />
                    </g>
                  )}

                  {showCorridors && (
                    <g stroke="#7DD3FC" strokeWidth="3" strokeDasharray="10 8">
                      <path d="M 380,215 C 610,220 880,225 1180,220" />
                      <path d="M 380,415 C 580,425 720,400 865,600" />
                    </g>
                  )}
                </svg>
              </div>

              {/* Minimal Corner Badges */}
              <span className="pointer-events-none absolute left-3 top-3 bg-[#1D394B]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white uppercase backdrop-blur-xs">
                Raw
              </span>
              <span className="pointer-events-none absolute right-3 top-3 bg-[#366684]/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white uppercase backdrop-blur-xs">
                GIS Overlay
              </span>

              {/* Split Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/95 shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                style={{ left: `${split}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#DB8D53] text-white shadow-lg">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
