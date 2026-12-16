import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/AbstractPageTransition';
import { InnerPageHero } from '../components/InnerPageHero';
import { ContactBanner } from '../components/ContactBanner';
import { useSmoothScroll } from '../components/SmoothScrollProvider';

const DATA_AI_CARDS: {
  title: string;
  description: string;
  to: string;
  imageSrc: string;
}[] = [
  {
    title: 'Data Annotation',
    description:
      'Label 3D point clouds, images, video, and text for computer vision and language models.',
    to: '/services/data-annotation',
    imageSrc: '/assets/generated/industry-mobility.jpg',
  },
  {
    title: 'AI Product Development',
    description:
      'Build products for agriculture, forest monitoring, workforce management, and geospatial AI.',
    to: '/services/ai-product-development',
    imageSrc: '/assets/Service/ai product development.png',
  },
];

const GEOSPATIAL_CARDS: {
  title: string;
  description: string;
  to: string;
  imageSrc: string;
}[] = [
  {
    title: 'LiDAR Services',
    description:
      'Process point clouds and generate contours, terrain models, and power line classifications.',
    to: '/services/lidar-services',
    imageSrc: '/assets/generated/industry-infra.jpg',
  },
  {
    title: 'Telecommunications',
    description:
      'Support fiber and wireless networks with mapping, design, and geodata for RF planning.',
    to: '/services/telecommunications',
    imageSrc: '/assets/generated/service-telecom.jpg',
  },
  {
    title: 'Mapping and Navigation',
    description:
      'Create 2D and 3D maps, building footprints, road networks, and points of interest.',
    to: '/services/mapping-and-navigation',
    imageSrc: '/assets/generated/mapping-odisha.jpg',
  },
  {
    title: 'Land Information',
    description: 'Organize parcel and cadastral information for land administration.',
    to: '/services/land-information',
    imageSrc: '/assets/generated/industry-urban.jpg',
  },
  {
    title: 'GIS Software & Automation',
    description: 'Develop tailored GIS solutions and automate recurring spatial workflows.',
    to: '/services/gis-software-and-automation',
    imageSrc: '/assets/Service/gis-software-and-automation.jpg',
  },
  {
    title: 'CAD Design and Drafting',
    description: 'Create technical drawings and design documentation for engineering projects.',
    to: '/services/cad-design-and-drafting',
    imageSrc: '/assets/Service/cad-design-and-drafting.jpg',
  },
  {
    title: 'Survey Services',
    description: 'LiDAR Survey, DGPS Survey, and Drone Survey for terrain, boundaries, and site progress.',
    to: '/services/survey',
    imageSrc: '/assets/Service/survey-services.jpg',
  },
  {
    title: 'BIM (Building Information Modeling)',
    description: 'Architectural, structural, MEP coordination, and Scan-to-BIM 3D modeling.',
    to: '/services/bim',
    imageSrc: '/assets/Service/bim-services.jpg',
  },
];

const BUSINESS_SOFTWARE_CARDS = [
  {
    title: 'eCommerce Software',
    description: 'Manage online storefronts, shopping carts, and stock.',
  },
  {
    title: 'Billing Software',
    description: 'Automate invoicing, billing, and payments.',
  },
  {
    title: 'CRM Software',
    description: 'Manage customer relationships and support workflows.',
  },
  {
    title: 'Pharmacy Management Software',
    description: 'Manage pharmacy operations, expenses, and accounts payable.',
  },
  {
    title: 'Hospital Management Software',
    description: 'Manage inpatient, outpatient, laboratory, and other hospital workflows.',
  },
];

export const ServicesPage: React.FC = () => {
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
            <span>SERVICES</span>
          </>
        }
        title="Data, mapping & software services."
        subtitle="From AI-ready data to geospatial mapping and business software, find the right expertise for your project."
        primaryCta={{ label: 'Explore capabilities', scrollTo: 'data-ai' }}
        imageSrc="/assets/generated/home-about.jpg"
        imageAlt="Geospatial Intelligence"
        imageLabel="MOBILITY / GEOSPATIAL INTELLIGENCE"
      />

      {/* Service Directory Bar */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-7">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-6 md:flex-row md:items-center md:px-12 lg:px-24">
          <div className="flex items-center gap-4">
            <span className="h-6 w-1 bg-[#DB8D53]" />
            <h2 className="font-display text-lg font-bold text-[#1D394B]">
              Explore by discipline
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { num: '01', label: 'Data & AI', target: 'data-ai' },
              { num: '02', label: 'Geospatial & engineering', target: 'geospatial' },
              { num: '03', label: 'Business software', target: 'business-software' },
            ].map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => scrollToId(item.target)}
                className="inline-flex items-center gap-2 border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#1D394B] transition-colors hover:border-[#DB8D53] hover:text-[#DB8D53]"
              >
                <span className="font-mono text-xs text-[#DB8D53]">{item.num}</span>
                <span>{item.label}</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 01 / DATA & AI — Asymmetric 4/8 Steel-Blue Rail + Animated SVG Cards */}
      <section id="data-ai" className="bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="rail-steel-depth bg-coord-grid-dark px-6 py-16 text-white md:px-12 lg:col-span-4 lg:px-14 lg:py-20">
            <Reveal>
              <div className="h-1 w-14 bg-[#DB8D53]" />
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight md:text-4xl">
                Data &amp; AI
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-100/90">
                Prepare training data and develop AI products for specific industries and
                workflows.
              </p>
            </Reveal>
          </div>

          <div className="px-6 py-16 md:px-12 lg:col-span-8 lg:px-14 lg:py-20">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {DATA_AI_CARDS.map((card, idx) => (
                <Reveal key={card.title} delay={idx * 0.08} className={idx === 1 ? 'md:mt-10' : ''}>
                  <Link
                    to={card.to}
                    className="card-tactile group flex h-full flex-col overflow-hidden hover:-translate-y-1"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F2F6F9]">
                      <img
                        src={encodeURI(card.imageSrc)}
                        alt={card.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 items-start justify-between gap-4 p-7">
                      <div>
                        <h3 className="font-display text-2xl font-bold text-[#1D394B] group-hover:text-[#366684]">
                          {card.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                          {card.description}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#F2F6F9] text-[#366684] transition-colors group-hover:bg-[#DB8D53] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 / GEOSPATIAL & ENGINEERING — Sticky 4/8 Split + Animated SVG Cards */}
      <section id="geospatial" className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <div className="h-1 w-14 bg-[#DB8D53]" />
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-[#1D394B] md:text-4xl">
                Geospatial &amp; engineering
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Capture, model, and apply location data for planning, infrastructure, and
                navigation.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-8">
              {GEOSPATIAL_CARDS.map((card, idx) => (
                <Reveal
                  key={card.title}
                  delay={idx * 0.05}
                  className={idx % 2 === 1 ? 'md:translate-y-6' : ''}
                >
                  <Link
                    to={card.to}
                    className="card-tactile group flex h-full flex-col overflow-hidden hover:-translate-y-1"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F2F6F9]">
                      <img
                        src={encodeURI(card.imageSrc)}
                        alt={card.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 items-start justify-between gap-4 p-6">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#1D394B] group-hover:text-[#366684]">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                          {card.description}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#F2F6F9] text-[#366684] transition-colors group-hover:bg-[#DB8D53] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 / BUSINESS SOFTWARE — Asymmetric 5/7 Split */}
      <section id="business-software" className="border-t border-[#E2E8F0] bg-white py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="surface-paper-warm rounded-[6px] border border-[#E6E2DC] p-8 shadow-[0_8px_24px_-10px_rgba(29,57,75,0.08)] md:p-10">
                <div className="h-1 w-14 bg-[#DB8D53]" />
                <h2 className="mt-6 font-display text-3xl font-bold text-[#1D394B] md:text-4xl">
                  Business software
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#475569]">
                  Dedicated tools for commerce, customer relationships, and healthcare operations.
                </p>
                <Link
                  to="/services/software-development"
                  className="mt-8 inline-flex items-center gap-2 rounded-[4px] bg-[#366684] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#DB8D53]"
                >
                  <span>Explore Software Development</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] lg:col-span-7">
              {BUSINESS_SOFTWARE_CARDS.map((card, idx) => (
                <Reveal key={card.title} delay={idx * 0.04}>
                  <Link
                    to="/services/software-development"
                    className="group flex items-center justify-between gap-6 py-6 transition-colors hover:bg-[#F2F6F9] sm:px-4"
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#1D394B] group-hover:text-[#366684]">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#475569]">{card.description}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E2E8F0] bg-white text-[#366684] transition-colors group-hover:border-[#DB8D53] group-hover:bg-[#DB8D53] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ALSO AVAILABLE — Asymmetric 5/7 Steel-Blue Band */}
      <section className="rail-steel-depth bg-coord-grid-dark py-20 text-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="h-1 w-14 bg-[#DB8D53]" />
              <h2 className="mt-6 font-display text-3xl font-bold md:text-4xl">
                Additional capabilities
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-7">
              {[
                {
                  title: 'Survey (LiDAR, DGPS & Drone)',
                  description: 'Field data collection and survey support.',
                  to: '/services/survey',
                },
                {
                  title: 'BIM',
                  description: 'Building information modeling for design and construction.',
                  to: '/services/bim',
                },
                {
                  title: 'Training',
                  description: 'Training in Tecnoglance’s areas of expertise.',
                  to: '/contact',
                },
              ].map((item, idx) => (
                <Reveal
                  key={item.title}
                  delay={idx * 0.06}
                  className={`border border-white/20 bg-white/10 p-6 backdrop-blur-xs ${
                    idx === 1 ? 'md:mt-6' : ''
                  }`}
                >
                  <Link to={item.to} className="group block">
                    <div className="h-0.5 w-8 bg-[#DB8D53]" />
                    <h3 className="mt-4 font-display text-lg font-bold group-hover:text-[#DB8D53]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-100/90">{item.description}</p>
                  </Link>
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
