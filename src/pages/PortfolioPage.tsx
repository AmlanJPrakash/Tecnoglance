import React from 'react';
import { Link } from 'react-router-dom';
import { AbstractVisual, Reveal } from '../components/AbstractPageTransition';
import { InnerPageHero } from '../components/InnerPageHero';
import { ContactBanner } from '../components/ContactBanner';
import { useSmoothScroll } from '../components/SmoothScrollProvider';

export const PortfolioPage: React.FC = () => {
  const { scrollToId } = useSmoothScroll();

  return (
    <div className="bg-[#F8FAFC]">
      <InnerPageHero
        breadcrumb={
          <>
            <Link to="/" className="hover:text-[#DB8D53]">
              HOME
            </Link>
            <span>/</span>
            <span>PORTFOLIO</span>
          </>
        }
        title="Spatial data, put to work."
        subtitle="See how Tecnoglance used satellite imagery, GIS, and LiDAR to solve mapping and infrastructure challenges."
        primaryCta={{ label: 'Explore projects', scrollTo: 'india-power-line' }}
        imageSrc="/assets/generated/portfolio-hero.jpg"
        imageAlt="Aerial Earth Observation"
        imageLabel="AERIAL EARTH OBSERVATION"
      />

      {/* Project Locations Bar */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-7">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-6 md:flex-row md:items-center md:px-12 lg:px-24">
          <div className="flex items-center gap-4">
            <span className="h-6 w-1 bg-accent-gradient-v" />
            <h2 className="font-display text-lg font-bold text-[#1D394B]">
              Projects by location
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { tag: 'INDIA', label: 'LiDAR power lines', target: 'india-power-line' },
              { tag: 'AUSTRALIA', label: 'Satellite mapping', target: 'australia-satellite-mapping' },
              {
                tag: 'ROMANIA',
                label: 'Building interpretation',
                target: 'romania-building-interpretation',
              },
            ].map((loc) => (
              <button
                key={loc.target}
                type="button"
                onClick={() => scrollToId(loc.target)}
                className="inline-flex items-center gap-2 border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#1D394B] transition-colors hover:border-[#DB8D53] hover:text-[#DB8D53]"
              >
                <span className="font-mono text-xs text-[#DB8D53]">{loc.tag}</span>
                <span>{loc.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 01 / FEATURED PROJECT — Asymmetric Overlapping Card */}
      <section id="india-power-line" className="bg-white py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="relative lg:col-span-8">
              <div className="absolute -bottom-4 -left-4 hidden h-full w-full bg-[#366684] lg:block" />
              <div className="relative">
                <AbstractVisual
                  motif="lidar"
                  imageSrc="/assets/generated/industry-infra.jpg"
                  alt="Point-cloud visualization of a power line corridor"
                  label="FIG. 01 / POWER LINE POINT CLOUD"
                  className="aspect-[16/10] w-full shadow-lg"
                />
                <div className="absolute -bottom-4 left-0 hidden h-1.5 w-28 bg-accent-gradient lg:block" />
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="relative z-10 border border-[#E2E8F0] bg-white p-8 shadow-md md:p-10 lg:col-span-5 lg:-ml-20"
            >
              <div className="h-1 w-16 bg-accent-gradient" />
              <h2 className="mt-5 font-display text-3xl font-bold text-[#1D394B] md:text-4xl">
                Power line classification
              </h2>
              <div className="mt-4 flex items-center gap-4 font-mono text-xs text-[#64748B]">
                <span className="text-[#DB8D53]">India</span>
                <span>•</span>
                <span>Jan 16, 2023</span>
              </div>
              <p className="mt-5 text-base leading-relaxed text-[#475569]">
                For electrical departments in India, Tecnoglance used LiDAR to capture the height
                and shape of power lines in 3D. The data supports analysis of line sag, clearance,
                and vegetation encroachment, helping teams plan maintenance and prevent outages.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 / MORE PROJECTS — Staggered 7/5 Asymmetric Split */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#1D394B] md:text-4xl">
              Mapping the built environment.
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Two projects that turned aerial and satellite imagery into building data.
            </p>
          </Reveal>

          <div className="mt-10 h-1 w-16 bg-accent-gradient" />

          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <Reveal delay={0.05} className="border border-[#E2E8F0] bg-white lg:col-span-7">
              <div id="romania-building-interpretation">
                <AbstractVisual
                  motif="urban"
                  imageSrc="/assets/generated/project-romania.jpg"
                  alt="Building interpretation imagery from the Romania project"
                  className="h-72 w-full md:h-80"
                />
                <div className="p-8">
                  <h3 className="font-display text-2xl font-bold text-[#1D394B]">
                    2D building interpretation in ArcMap
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    Tecnoglance updated building footprints, heights, roof types, materials, and
                    other attributes in an orthogonal 2D dataset. The data supports urban planning,
                    infrastructure development, and disaster management.
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t border-[#E2E8F0] pt-4 font-mono text-xs text-[#64748B]">
                    <span className="text-[#DB8D53]">Romania</span>
                    <span>•</span>
                    <span>Mar 29, 2020</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal
              delay={0.12}
              className="border border-[#E2E8F0] bg-white lg:col-span-5 lg:mt-16"
            >
              <div id="australia-satellite-mapping">
                <AbstractVisual
                  motif="mapping"
                  imageSrc="/assets/generated/project-australia.jpg"
                  alt="Satellite building outlines from the New South Wales project"
                  className="h-64 w-full"
                />
                <div className="p-8">
                  <h3 className="font-display text-2xl font-bold text-[#1D394B]">
                    Satellite-derived building footprints
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    Tecnoglance used image processing to extract orthogonal building footprints and
                    delineate building boundaries across New South Wales, Australia.
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t border-[#E2E8F0] pt-4 font-mono text-xs text-[#64748B]">
                    <span className="text-[#DB8D53]">Australia</span>
                    <span>•</span>
                    <span>Aug 12, 2022</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 / OUR PRACTICE — Asymmetric 5/7 Split */}
      <section className="border-t border-[#E2E8F0] bg-white py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="h-1 w-14 bg-accent-gradient" />
              <h2 className="mt-6 font-display text-3xl font-bold text-[#1D394B] md:text-4xl">
                Planning &amp; engineering consulting
              </h2>
              <p className="mt-4 text-base text-[#475569]">
                Based in Bhubaneswar, Odisha, our consultants, support teams, and systems engineers
                work across software, IT infrastructure, and engineering design.
              </p>
            </Reveal>

            <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] lg:col-span-7">
              {[
                {
                  title: 'Software services',
                  desc: 'Software development and support for business workflows.',
                },
                {
                  title: 'IT infrastructure services',
                  desc: 'Infrastructure and systems engineering support.',
                },
                {
                  title: 'Engineering design services',
                  desc: 'Technical planning and design support.',
                },
              ].map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.06} className="py-6">
                  <h3 className="font-display text-xl font-bold text-[#1D394B]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#475569]">{item.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactBanner />
    </div>
  );
};
