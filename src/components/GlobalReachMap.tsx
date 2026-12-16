import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldData from 'world-atlas/countries-110m.json';

interface ReachNode {
  id: string;
  tag: string;
  label: string;
  title: string;
  desc: string;
  coords: string;
  lonLat: [number, number];
  labelOffset: [number, number];
  labelAnchor?: 'start' | 'end';
  countryId?: string;
  isHQ?: boolean;
}

const REACH_NODES: ReachNode[] = [
  {
    id: 'hq',
    tag: 'HEAD OFFICE',
    label: 'Bhubaneswar (HQ)',
    title: 'Bhubaneswar, Odisha',
    desc: 'E-51 Infocity, Patia 751024 — Global delivery & engineering center.',
    coords: '20.3492° N, 85.8077° E',
    lonLat: [85.8077, 20.3492],
    labelOffset: [12, 12],
    labelAnchor: 'start',
    countryId: '356',
    isHQ: true,
  },
  {
    id: 'india',
    tag: 'INDIA',
    label: 'India (LiDAR)',
    title: 'Power line classification',
    desc: '3D LiDAR point clouds for utility corridor clearance & sag analysis.',
    coords: '23.2599° N, 77.4126° E',
    lonLat: [77.4126, 23.2599],
    labelOffset: [-12, -8],
    labelAnchor: 'end',
    countryId: '356',
  },
  {
    id: 'romania',
    tag: 'ROMANIA',
    label: 'Romania',
    title: 'Building interpretation',
    desc: '2D building footprints, heights, and roof attributes in ArcMap.',
    coords: '45.9432° N, 24.9668° E',
    lonLat: [24.9668, 45.9432],
    labelOffset: [12, -6],
    labelAnchor: 'start',
    countryId: '642',
  },
  {
    id: 'australia',
    tag: 'AUSTRALIA',
    label: 'New South Wales',
    title: 'New South Wales',
    desc: 'Satellite-derived orthogonal building footprints across NSW.',
    coords: '32.9000° S, 147.0000° E',
    lonLat: [147.0, -32.9],
    labelOffset: [-12, -6],
    labelAnchor: 'end',
    countryId: '036',
  },
];

const HIGHLIGHT_COUNTRIES = new Set(['356', '642', '036']);

export const GlobalReachMap: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('hq');
  const activeNode = REACH_NODES.find((n) => n.id === activeId) || REACH_NODES[0];

  const { countryPaths, projectedNodes } = useMemo(() => {
    const topo = worldData as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const countriesGeo = feature(topo, topo.objects.countries);

    // Filter out Antarctica (010) for a clean balanced viewport
    const filteredFeatures = countriesGeo.features.filter((f) => String(f.id) !== '010');
    const projection = geoNaturalEarth1().fitExtent(
      [
        [24, 24],
        [976, 456],
      ],
      { type: 'FeatureCollection', features: filteredFeatures }
    );
    const pathGenerator = geoPath(projection);

    const paths = filteredFeatures.map((f) => ({
      id: String(f.id),
      d: pathGenerator(f) || '',
      highlighted: HIGHLIGHT_COUNTRIES.has(String(f.id)),
    }));

    const nodes = REACH_NODES.map((node) => {
      const pt = projection(node.lonLat) || [0, 0];
      return { ...node, x: pt[0], y: pt[1] };
    });

    return { countryPaths: paths, projectedNodes: nodes };
  }, []);

  const hq = projectedNodes[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Solid Real-Geography World Map */}
      <div className="relative overflow-hidden rounded-[6px] border border-[#1D394B]/20 bg-[#1D394B] p-4 shadow-[0_18px_40px_-14px_rgba(29,57,75,0.28)] sm:p-6 lg:col-span-7">
        <div className="relative flex items-center justify-between pb-2 font-mono text-[11px] text-slate-300">
          <span>GLOBAL PROJECT REACH</span>
          <span className="text-[#DB8D53]">{activeNode.coords}</span>
        </div>

        <svg viewBox="0 0 1000 470" className="relative w-full" fill="none">
          {/* Solid Country Landmasses */}
          <g>
            {countryPaths.map((c) => (
              <path
                key={c.id}
                d={c.d}
                fill={c.highlighted ? '#467D9E' : '#2E5973'}
                stroke="#1D394B"
                strokeWidth="0.6"
              />
            ))}
          </g>

          {/* Animated Connection Arcs from Bhubaneswar HQ */}
          {projectedNodes
            .filter((n) => !n.isHQ)
            .map((node) => {
              const mx = (hq.x + node.x) / 2;
              const my = Math.min(hq.y, node.y) - 42;
              const isSelected = activeId === node.id || activeId === 'hq';
              return (
                <motion.path
                  key={node.id}
                  d={`M ${hq.x},${hq.y} Q ${mx},${my} ${node.x},${node.y}`}
                  stroke={isSelected ? '#DB8D53' : '#7DD3FC'}
                  strokeOpacity={isSelected ? 0.92 : 0.35}
                  strokeWidth={isSelected ? 2 : 1.2}
                  strokeDasharray="5 4"
                  animate={{ strokeDashoffset: [0, -36] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
                />
              );
            })}

          {/* Pinpoint Location Markers */}
          {projectedNodes.map((node) => {
            const isSelected = activeId === node.id;
            return (
              <g
                key={node.id}
                onClick={() => setActiveId(node.id)}
                className="cursor-pointer"
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.isHQ ? 6.5 : 5.5}
                  fill={isSelected || node.isHQ ? '#DB8D53' : '#7DD3FC'}
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                <text
                  x={node.x + node.labelOffset[0]}
                  y={node.y + node.labelOffset[1]}
                  textAnchor={node.labelAnchor || 'start'}
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight={isSelected ? '600' : '500'}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Region Selector Cards */}
      <div className="flex flex-col justify-between gap-3 lg:col-span-5">
        {REACH_NODES.map((node) => {
          const active = activeId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              className={`card-tactile w-full p-5 text-left transition-all ${
                active ? 'border-[#366684] ring-1 ring-[#366684]/25' : 'opacity-85 hover:opacity-100'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <MapPin
                    className={`h-4 w-4 ${active ? 'text-[#DB8D53]' : 'text-[#366684]'}`}
                  />
                  <h3 className="font-display text-base font-bold text-[#1D394B]">
                    {node.title}
                  </h3>
                </div>
                <span
                  className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
                    active ? 'text-[#DB8D53]' : 'text-[#64748B]'
                  }`}
                >
                  {node.tag}
                </span>
              </div>
              <p className="mt-1.5 pl-6.5 text-xs leading-relaxed text-[#475569]">{node.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
