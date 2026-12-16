import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/AbstractPageTransition';
import { InnerPageHero } from '../components/InnerPageHero';
import { ContactBanner } from '../components/ContactBanner';
import { useSmoothScroll } from '../components/SmoothScrollProvider';
import { getServiceBySlug } from '../data/servicesData';

const CAPABILITY_GALLERY: Record<string, string[]> = {
  'data-annotation': [
    '/assets/generated/industry-mobility.jpg',
    '/assets/generated/industry-infra.jpg',
    '/assets/Service/data annotation .png',
    '/assets/generated/home-about.jpg',
    '/assets/generated/project-romania.jpg',
    '/assets/Service/ai product development.png',
  ],
  'lidar-services': [
    '/assets/generated/industry-infra.jpg',
    '/assets/Service/survey-services.jpg',
    '/assets/generated/portfolio-hero.jpg',
    '/assets/generated/home-hero.jpg',
    '/assets/Service/lidar service.png',
    '/assets/generated/project-australia.jpg',
  ],
  survey: [
    '/assets/generated/industry-infra.jpg',
    '/assets/Service/survey-services.jpg',
    '/assets/generated/portfolio-hero.jpg',
  ],
  bim: [
    '/assets/Service/bim-services.jpg',
    '/assets/Service/cad-design-and-drafting.jpg',
    '/assets/generated/industry-urban.jpg',
  ],
  'software-development': [
    '/assets/Product/p3.png',
    '/assets/Product/p4.png',
    '/assets/Service/software-development.jpg',
    '/assets/Product/p1.png',
    '/assets/Product/p2.png',
  ],
};

const DEFAULT_FALLBACK_IMAGES = [
  '/assets/generated/home-hero.jpg',
  '/assets/generated/industry-urban.jpg',
  '/assets/Service/gis-software-and-automation.jpg',
  '/assets/generated/project-romania.jpg',
  '/assets/generated/project-australia.jpg',
  '/assets/generated/service-telecom.jpg',
];

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { scrollToId } = useSmoothScroll();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const gallery = CAPABILITY_GALLERY[service.slug] || [
    service.imageSrc,
    ...DEFAULT_FALLBACK_IMAGES,
  ];

  return (
    <div className="bg-[#F8FAFC]">
      <InnerPageHero
        breadcrumb={
          <>
            <Link to="/" className="hover:text-[#DB8D53]">
              HOME
            </Link>
            <span>/</span>
            <Link to="/services" className="hover:text-[#DB8D53]">
              SERVICES
            </Link>
            <span>/</span>
            <span className="text-[#DB8D53]">{service.title.toUpperCase()}</span>
          </>
        }
        title={service.title}
        subtitle={service.subtitle}
        primaryCta={{ label: 'Explore capabilities', scrollTo: 'capabilities' }}
        secondaryCta={{ label: 'Discuss your project', to: '/contact' }}
        imageSrc={service.imageSrc}
        imageAlt={service.title}
        imageLabel={service.caption}
      />

      {/* Service Section Index Bar */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-7">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-6 md:flex-row md:items-center md:px-12 lg:px-24">
          <div className="flex items-center gap-4">
            <span className="h-6 w-1 bg-[#DB8D53]" />
            <h2 className="font-display text-lg font-bold text-[#1D394B]">
              {service.discipline}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { num: '01', label: 'Capabilities', target: 'capabilities' },
              { num: '02', label: 'Applications', target: 'applications' },
              { num: '03', label: 'Related services', target: 'related' },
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

      {/* CAPABILITIES — Asymmetric 4/8 Steel-Blue Rail + Image Cards */}
      <section id="capabilities" className="bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="rail-steel-depth bg-coord-grid-dark px-6 py-16 text-white md:px-12 lg:col-span-4 lg:px-14 lg:py-20">
            <Reveal className="lg:sticky lg:top-28">
              <div className="h-1 w-14 bg-[#DB8D53]" />
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight md:text-4xl">
                {service.capabilitiesHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-100/90">
                {service.capabilitiesSubheading}
              </p>
            </Reveal>
          </div>

          <div className="px-6 py-16 md:px-12 lg:col-span-8 lg:px-14 lg:py-20">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {service.capabilities.map((cap, idx) => {
                const img = gallery[idx % gallery.length];
                return (
                  <Reveal
                    key={cap.index}
                    delay={idx * 0.05}
                    className={`card-static overflow-hidden ${
                      idx % 2 === 1 ? 'md:translate-y-6' : ''
                    }`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F2F6F9]">
                      <img
                        src={encodeURI(img)}
                        alt={cap.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold text-[#1D394B]">{cap.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {cap.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATIONS — Asymmetric 4/8 Split */}
      <section id="applications" className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <div className="h-1 w-14 bg-[#DB8D53]" />
              <h2 className="mt-6 font-display text-3xl font-bold text-[#1D394B] md:text-4xl">
                Where it’s used
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-8">
              {service.applications.map((app, idx) => (
                <Reveal
                  key={app.title}
                  delay={idx * 0.06}
                  className={`card-static p-7 ${idx === 1 ? 'md:mt-6' : ''}`}
                >
                  <div className="h-[3px] w-8 bg-[#DB8D53]" />
                  <h3 className="mt-4 font-display text-xl font-bold text-[#1D394B]">
                    {app.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569]">{app.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RELATED SERVICES — Asymmetric 4/8 Split */}
      <section id="related" className="border-t border-[#E2E8F0] bg-white py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 className="font-display text-3xl font-bold text-[#1D394B]">
                Related services
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:col-span-8">
              {service.related.map((rel, idx) => (
                <Reveal key={rel.slug} delay={idx * 0.06}>
                  <Link
                    to={`/services/${rel.slug}`}
                    className="group flex h-full items-center justify-between border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-all hover:-translate-y-0.5 hover:border-[#366684] hover:bg-white hover:shadow-md"
                  >
                    <span className="font-display text-lg font-bold text-[#1D394B] group-hover:text-[#366684]">
                      {rel.title}
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#366684] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#DB8D53]" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactBanner
        heading="Let’s talk about your project."
        subheading={service.ctaPrompt}
        buttonText="Contact us"
      />
    </div>
  );
};
