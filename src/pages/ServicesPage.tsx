import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/AbstractPageTransition';
import { InnerPageHero } from '../components/InnerPageHero';
import { ContactBanner } from '../components/ContactBanner';
import { HatchBand } from '../components/HatchBand';
import { ServiceGlyph } from '../components/ServicesScrollySection';
import { SERVICES_DATA } from '../data/servicesData';

export const ServicesPage: React.FC = () => {
  return (
    <div className="bg-white">
      <InnerPageHero
        title="All services."
        subtitle="Explore our complete directory of data annotation, LiDAR, surveying, GIS, BIM, CAD, telecommunications, AI, and software engineering services."
        primaryCta={{ label: 'Browse all services', scrollTo: 'all-services' }}
        secondaryCta={{ label: 'Discuss your project', to: '/contact' }}
        imageSrc="/assets/generated/home-about.jpg"
        imageAlt="Tecnoglance Geospatial and Engineering Services"
      />

      {/* Complete Listing of All Services — matches Homepage steel-blue grid */}
      <section id="all-services" className="border-t border-white/10 bg-[#1D394B] text-white">
        <div className="mx-auto max-w-[1440px] border-x border-white/12 px-6 py-16 md:px-12 md:py-20 lg:px-16">
          <Reveal className="max-w-3xl">
            <div className="bg-accent-gradient h-1 w-14" />
            <h2 className="mt-5 font-display font-semibold text-white">
              {SERVICES_DATA.length} service disciplines.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200/85">
              Select any service below to explore its capabilities, delivery workflow, QA standards,
              and applications.
            </p>
          </Reveal>
        </div>

        <HatchBand variant="dark" heightClassName="h-10 md:h-12" />

        <div className="mx-auto max-w-[1440px] border-x border-white/12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service, idx) => (
              <Reveal
                key={service.slug}
                delay={(idx % 3) * 0.05}
                y={16}
                className="border-b border-white/12 md:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0"
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex h-full min-h-[280px] flex-col justify-between px-8 py-10 transition-colors hover:bg-white/[0.04] md:px-10 md:py-12"
                >
                  <div>
                    <ServiceGlyph index={idx} />
                  </div>

                  <div className="mt-12">
                    <h3 className="font-display !text-[24px] font-semibold tracking-tight text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-200/80">
                      {service.subtitle}
                    </p>
                    <span className="mt-6 inline-block border-b border-white/45 pb-0.5 text-xs font-medium text-white transition-colors group-hover:border-[#D78B51] group-hover:text-[#FDBA74]">
                      Read more
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner />
    </div>
  );
};
