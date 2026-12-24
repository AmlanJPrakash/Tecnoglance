import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AbstractVisual, Reveal } from '../components/AbstractPageTransition';
import { InnerPageHero } from '../components/InnerPageHero';
import { ContactBanner } from '../components/ContactBanner';
import { useSmoothScroll } from '../components/SmoothScrollProvider';

export const PRODUCTS_LIST = [
  {
    id: 'agrosense',
    title: 'AgroSense Spatial AI',
    category: 'Geospatial AI',
    highlights: ['NDVI Indexing', 'Yield Forecasting', 'Drone & Satellite'],
    description:
      'Satellite & drone crop monitoring platform for vegetation health indexing (NDVI), yield forecasting, and land-use analytics.',
    imageSrc: '/assets/Product/p1.png',
    to: '/products/agrosense',
  },
  {
    id: 'glancegis',
    title: 'GlanceGIS Automation Suite',
    category: 'GIS Automation',
    highlights: ['Cadastral QA', 'Topology Rules', 'Batch Pipelines'],
    description:
      'Automated cadastral validation, topology QA checks, and batch spatial database pipelines for engineering teams.',
    imageSrc: '/assets/Product/p2.png',
    to: '/products/glancegis',
  },
  {
    id: 'commerce-gst',
    title: 'Commerce & GST Billing Hub',
    category: 'Business Software',
    highlights: ['GST Invoicing', 'Inventory Sync', 'CRM Desk'],
    description:
      'Unified online storefront, real-time inventory control, CRM support desk, and automated GST invoicing suite.',
    imageSrc: '/assets/Product/p3.png',
    to: '/products/commerce-gst',
  },
  {
    id: 'medcare',
    title: 'MedCare HMS & Pharmacy',
    category: 'Healthcare Operations',
    highlights: ['Lab Tracking', 'OPD Scheduling', 'Pharmacy Billing'],
    description:
      'Integrated hospital dashboard, diagnostic lab tracking, outpatient scheduling, and pharmacy billing management software.',
    imageSrc: '/assets/Product/p4.png',
    to: '/products/medcare',
  },
];

const PRODUCT_CATEGORIES = [
  'All',
  'Geospatial AI',
  'GIS Automation',
  'Business Software',
  'Healthcare Operations',
] as const;

export const ProductsPage: React.FC = () => {
  const { scrollToId } = useSmoothScroll();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS_LIST
      : PRODUCTS_LIST.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#F8FAFC]">
      <InnerPageHero
        breadcrumb={
          <>
            <Link to="/" className="hover:text-[#DB8D53]">
              HOME
            </Link>
            <span>/</span>
            <span>PRODUCTS</span>
          </>
        }
        title="Software & spatial products built for real work."
        subtitle="Explore Tecnoglance’s platforms for geospatial AI, GIS automation, healthcare, and commerce — alongside delivered mapping case studies."
        primaryCta={{ label: 'Explore products', scrollTo: 'our-products' }}
        secondaryCta={{ label: 'Case studies', scrollTo: 'india-power-line' }}
        imageSrc="/assets/generated/portfolio-hero.jpg"
        imageAlt="Tecnoglance Spatial Products"
        imageLabel="PRODUCTS / SPATIAL & BUSINESS PLATFORMS"
      />

      {/* Quick Anchor Bar */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-7">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-6 md:flex-row md:items-center md:px-12 lg:px-24">
          <div className="flex items-center gap-4">
            <span className="h-6 w-1 bg-accent-gradient-v" />
            <h2 className="font-display text-lg font-bold text-[#1D394B]">
              Products &amp; Case Studies
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { tag: 'PLATFORMS', label: 'Our products', target: 'our-products' },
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

      {/* OUR PRODUCTS — Asymmetric 4/8 Steel-Blue Rail + Staggered Product Showcase */}
      <section id="our-products" className="bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="rail-steel-depth bg-coord-grid-dark px-6 py-16 text-white md:px-12 lg:col-span-4 lg:px-14 lg:py-20">
            <Reveal className="lg:sticky lg:top-28">
              <div className="h-1 w-14 bg-accent-gradient" />
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight md:text-4xl">
                Our products.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-100/90">
                Purpose-built software platforms engineered for geospatial AI, GIS quality
                automation, healthcare operations, and retail billing.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-[4px] bg-[#34637D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D394B]"
              >
                <span>Request a product demo</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <dl className="mt-10 divide-y divide-white/15 border-t border-white/15 text-sm">
                <div className="flex items-center justify-between py-3">
                  <dt className="font-mono text-xs uppercase tracking-[0.08em] text-slate-200/80">
                    Platforms
                  </dt>
                  <dd className="font-semibold text-white">04 Core Suites</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="font-mono text-xs uppercase tracking-[0.08em] text-slate-200/80">
                    Deployment
                  </dt>
                  <dd className="font-semibold text-white">Cloud &amp; On-Premise</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="font-mono text-xs uppercase tracking-[0.08em] text-slate-200/80">
                    Engineering Hub
                  </dt>
                  <dd className="font-semibold text-white">Bhubaneswar, Odisha</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="px-6 py-16 md:px-12 lg:col-span-8 lg:px-14 lg:py-20">
            <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-5">
              {PRODUCT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-[4px] px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#34637D] text-white'
                        : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#1D394B] hover:border-[#DB8D53] hover:text-[#DB8D53]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
              {filteredProducts.map((product, idx) => (
                <Reveal
                  key={product.id}
                  delay={idx * 0.06}
                  className={filteredProducts.length > 1 && idx % 2 === 1 ? 'md:translate-y-6' : ''}
                >
                  <div
                    id={product.id}
                    className="card-static flex h-full flex-col overflow-hidden bg-[#F8FAFC]"
                  >
                    <Link
                      to={product.to}
                      className="group relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-b border-[#E2E8F0] bg-white p-3"
                    >
                      <img
                        src={product.imageSrc}
                        alt={product.title}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                      <div
                        aria-hidden="true"
                        className="product-img-dissolve pointer-events-none absolute inset-0"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <span className="text-xs font-semibold text-[#DB8D53]">
                          {product.category}
                        </span>
                        <h3 className="mt-1.5 font-display text-2xl font-bold text-[#1D394B]">
                          <Link to={product.to} className="transition-colors hover:text-[#366684]">
                            {product.title}
                          </Link>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                          {product.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {product.highlights.map((item) => (
                            <span
                              key={item}
                              className="rounded-[4px] border border-[#E2E8F0] bg-white px-2.5 py-1 font-mono text-[11px] text-[#366684]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                        <Link
                          to={product.to}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#366684] transition-colors hover:text-[#DB8D53]"
                        >
                          <span>Related service</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                        <Link
                          to="/contact"
                          className="font-mono text-xs text-[#64748B] transition-colors hover:text-[#1D394B]"
                        >
                          Book demo →
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CASE STUDY — Asymmetric Overlapping Card */}
      <section id="india-power-line" className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="relative lg:col-start-1 lg:col-end-9 lg:row-start-1">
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
              className="card-static relative z-10 p-8 shadow-[0_20px_48px_-14px_rgba(29,57,75,0.18)] md:p-10 lg:col-start-8 lg:col-end-13 lg:row-start-1"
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

      {/* MORE CASE STUDIES — Staggered 7/5 Split */}
      <section className="border-t border-[#E2E8F0] bg-white py-20">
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
            <Reveal delay={0.05} className="card-static overflow-hidden bg-[#F8FAFC] lg:col-span-7">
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
              className="card-static overflow-hidden bg-[#F8FAFC] lg:col-span-5 lg:mt-16"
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

      <ContactBanner />
    </div>
  );
};
