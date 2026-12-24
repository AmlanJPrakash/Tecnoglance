import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AbstractVisual, Reveal } from '../components/AbstractPageTransition';
import { InnerPageHero } from '../components/InnerPageHero';
import { DirectorQuoteScrolly } from '../components/DirectorQuoteScrolly';
import { GlobalReachMap } from '../components/GlobalReachMap';
import { ContactBanner } from '../components/ContactBanner';
import { HatchBand } from '../components/HatchBand';

const EXPERTISE_LINKS = [
  { label: 'Data Annotation', to: '/services/data-annotation' },
  { label: 'LiDAR Services', to: '/services/lidar-services' },
  { label: 'AI Product Development', to: '/services/ai-product-development' },
  { label: 'Telecommunications', to: '/services/telecommunications' },
  { label: 'Mapping & Navigation', to: '/services/mapping-and-navigation' },
  { label: 'Drone & DGPS Survey', to: '/services/survey' },
  { label: 'GIS Software & Automation', to: '/services/gis-software-and-automation' },
  { label: 'BIM (Building Information Modeling)', to: '/services/bim' },
  { label: 'Software Development', to: '/services/software-development' },
  { label: 'CAD Drafting', to: '/services/cad-design-and-drafting' },
  { label: 'Training & Consultancy', to: '/services' },
];

const PRINCIPLES: {
  title: string;
  description: string;
  imageSrc: string;
}[] = [
  {
    title: 'Cross-disciplinary expertise',
    description:
      'Specialists in data annotation, geospatial technology, AI, engineering, and software.',
    imageSrc: '/assets/generated/workplace-odisha.jpg',
  },
  {
    title: 'Tailored to your project',
    description: 'We adapt our services and resources to the needs and goals of each project.',
    imageSrc: '/assets/Service/gis-software-and-automation.jpg',
  },
  {
    title: 'Precision and reliability',
    description: 'We combine practical innovation with a focus on timely, dependable delivery.',
    imageSrc: '/assets/generated/industry-infra.jpg',
  },
  {
    title: 'Quick assistance',
    description: 'Round-the-clock availability through email, phone, WhatsApp, and Skype.',
    imageSrc: '/assets/generated/careers-odisha.jpg',
  },
  {
    title: 'Customer satisfaction',
    description: 'We stay close to client needs and work to resolve issues without adding complexity.',
    imageSrc: '/assets/generated/home-about.jpg',
  },
  {
    title: 'Quality assurance',
    description: 'Dedicated QA professionals test client projects using standardized procedures.',
    imageSrc: '/assets/generated/project-romania.jpg',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#F8FAFC]">
      <InnerPageHero
        breadcrumb={
          <>
            <Link to="/" className="hover:text-[#DB8D53]">
              HOME
            </Link>
            <span>/</span>
            <span>ABOUT</span>
          </>
        }
        title="Technical expertise, lasting partnerships."
        subtitle="Based in Bhubaneswar, Odisha, Tecnoglance Consulting Pvt. Ltd. builds tailored GIS, LiDAR, and software solutions for clients worldwide."
        primaryCta={{ label: 'Explore our mission', scrollTo: 'mission' }}
        imageSrc="/assets/generated/industry-urban.jpg"
        imageAlt="Urban mapping imagery"
        imageLabel="URBAN MAPPING / LOCATION INTELLIGENCE"
      />

      {/* At a Glance */}
      <section className="border-b border-[#E2E8F0] bg-white py-14">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <Reveal className="grid grid-cols-1 items-center gap-8 md:grid-cols-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#1D394B]">
                Built on experience.
              </h2>
            </div>
            <div className="border-l border-[#E2E8F0] pl-6">
              <div className="font-display text-4xl font-bold text-[#366684]">10+</div>
              <div className="mt-1 text-sm text-[#475569]">Years of experience</div>
            </div>
            <div className="border-l border-[#E2E8F0] pl-6">
              <div className="font-display text-4xl font-bold text-[#366684]">100+</div>
              <div className="mt-1 text-sm text-[#475569]">Clients served</div>
            </div>
            <div className="border-l border-[#E2E8F0] pl-6">
              <div className="font-display text-4xl font-bold text-[#366684]">8+</div>
              <div className="mt-1 text-sm text-[#475569]">Industry domains</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 01 / WHO WE ARE — Asymmetric Overlapping Image + Editorial Panel */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="relative lg:col-start-1 lg:col-end-8 lg:row-start-1">
              <div className="absolute -bottom-5 -left-5 hidden h-full w-full bg-[#F7ECE1] lg:block" />
              <div className="relative">
                <AbstractVisual
                  motif="about"
                  imageSrc="/assets/generated/workplace-odisha.jpg"
                  alt="Tecnoglance studio in Bhubaneswar, Odisha"
                  label="COLLABORATION / PROJECT DELIVERY"
                  className="aspect-[16/10] w-full shadow-md"
                />
                <div className="absolute -bottom-5 -left-5 hidden h-1 w-20 bg-accent-gradient lg:block" />
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="card-static relative z-10 p-8 shadow-[0_20px_48px_-14px_rgba(29,57,75,0.16)] md:p-10 lg:col-start-7 lg:col-end-13 lg:row-start-1"
            >
              <div className="h-1 w-14 bg-accent-gradient" />
              <h2 className="mt-5 font-display text-3xl font-bold text-[#1D394B] md:text-4xl">
                A Bhubaneswar team working worldwide.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#475569]">
                Tecnoglance Consulting Pvt. Ltd. is a privately held IT and geospatial services
                company based in Bhubaneswar, Odisha.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Our specialists work across mapping, LiDAR, engineering design, and software
                development, tailoring the work to the data and decisions each client needs.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 / OUR MISSION & AREAS OF EXPERTISE — Full-Width Hairline 5/7 Split */}
      <section id="mission" className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
          <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <Reveal className="flex flex-col justify-center px-6 py-14 md:px-12 lg:col-span-5 lg:px-14 lg:py-20">
              <h2 className="font-display text-3xl font-bold text-[#1D394B] md:text-4xl">
                Technology that meets real project needs.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#475569]">
                Our IT and geospatial teams help clients put complex data to work. We build precise,
                scalable solutions and adapt them as project needs evolve.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                From our studio in Infocity, Bhubaneswar, civil engineers, GIS analysts, drone
                surveyors, and software builders work side-by-side — ensuring clean topology,
                clear communication, and dependable handovers.
              </p>
              <Link
                to="/services"
                className="mt-8 inline-flex w-fit items-center gap-2 bg-[#34637D] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#1D394B]"
              >
                <span>Explore our services</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal delay={0.1} className="bg-white lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-5 md:px-10">
                <h3 className="font-display text-base font-bold text-[#1D394B]">
                  Areas of expertise
                </h3>
                <span className="text-xs font-semibold text-[#DB8D53]">11 core disciplines</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {EXPERTISE_LINKS.map((item, idx) => {
                  const isLast = idx === EXPERTISE_LINKS.length - 1;
                  const isRightCol = idx % 2 === 1;
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      className={`group flex items-center justify-between border-[#E2E8F0] bg-white px-6 py-4 text-sm font-medium text-[#1D394B] transition-colors hover:bg-[#F8FAFC] hover:text-[#366684] md:px-10 ${
                        isLast ? 'border-b-0 sm:col-span-2' : 'border-b'
                      } ${isRightCol ? 'sm:border-r-0' : 'sm:border-r'}`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8] group-hover:text-[#DB8D53]" />
                    </Link>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <HatchBand variant="light" heightClassName="h-9 md:h-11" />

      {/* 03 / WHY CHOOSE US — Asymmetric 4/8 Rail + Flush Hairline Grid */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 border-x border-[#E2E8F0] lg:grid-cols-12">
          <div className="rail-steel-depth bg-coord-grid-dark px-6 py-16 text-white md:px-12 lg:col-span-4 lg:px-14 lg:py-20">
            <Reveal className="lg:sticky lg:top-28">
              <div className="h-1 w-14 bg-accent-gradient" />
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight md:text-4xl">
                How we work with you.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-100/90">
                Dedicated engineering, geospatial, and QA specialists aligned around clear scope
                and dependable delivery.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-[4px] bg-[#34637D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D394B]"
              >
                <span>Work with us</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="p-0 lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {PRINCIPLES.map((item, idx) => {
                const isLastRow = idx >= PRINCIPLES.length - 2;
                const isRightCol = idx % 2 === 1;
                return (
                  <Reveal
                    key={item.title}
                    delay={idx * 0.05}
                    className={`group flex h-full flex-col overflow-hidden border-[#E2E8F0] bg-white transition-colors hover:bg-[#F8FAFC] ${
                      isLastRow ? 'border-b md:border-b-0 last:border-b-0' : 'border-b'
                    } ${isRightCol ? 'md:border-r-0' : 'md:border-r'}`}
                  >
                    <div className="photo-tint-bronze relative aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0]">
                      <img
                        src={encodeURI(item.imageSrc)}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-6 md:p-8">
                      <h3 className="font-display text-xl font-bold text-[#1D394B]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 04 / FROM OUR MANAGING DIRECTOR — Pinned Full-Screen Quote Reveal */}
      <DirectorQuoteScrolly />

      <HatchBand variant="light" heightClassName="h-9 md:h-11" />

      {/* 05 / OUR VISION & TYPICAL PROJECT */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
          <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <Reveal className="px-6 py-16 md:px-12 lg:col-span-5 lg:py-20">
              <h2 className="font-display text-3xl font-bold text-[#1D394B] md:text-4xl">
                Build for the long term.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#475569]">
                Our vision is to combine deep domain expertise and technology to build reliable,
                scalable solutions. We put quality, transparency, and trust at the center of
                long-term client relationships.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="surface-paper-warm px-6 py-16 md:px-12 lg:col-span-7 lg:py-20">
              <h3 className="font-display text-base font-bold text-[#1D394B]">
                How a typical project runs
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {[
                  {
                    num: '01',
                    title: 'Define the scope',
                    desc: 'Agree on the inputs, intended use, expected deliverables, and quality criteria.',
                  },
                  {
                    num: '02',
                    title: 'Produce the work',
                    desc: 'Use geospatial, engineering, or software workflows suited to the project, on-site or remotely as needed.',
                  },
                  {
                    num: '03',
                    title: 'Review and deliver',
                    desc: 'Test and review the outputs against the agreed requirements before handover.',
                  },
                ].map((step) => (
                  <div key={step.num} className="border-t-2 border-[#DB8D53] pt-4">
                    <span className="font-mono text-sm font-bold text-[#DB8D53]">{step.num}</span>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#1D394B]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{step.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06 / HEAD OFFICE & PROJECT REACH — Pinned Full-Screen Map -> Extreme Left */}
      <HatchBand variant="light" heightClassName="h-9 md:h-11" />
      <GlobalReachMap />

      {/* 07 / COMPANY INFORMATION — Full-width hairline grid */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
          <Reveal className="grid grid-cols-1 divide-y divide-[#E2E8F0] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="flex items-center px-6 py-12 md:px-12 lg:col-span-4 lg:py-14">
              <h2 className="font-display text-2xl font-bold text-[#1D394B]">
                Company registration
              </h2>
            </div>
            <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] md:grid-cols-3 md:divide-x md:divide-y-0 lg:col-span-8">
              <div className="px-6 py-10 md:px-8 lg:py-14">
                <p className="text-xs font-semibold text-[#64748B]">Legal name</p>
                <p className="mt-1 font-display text-lg font-bold text-[#1D394B]">
                  Tecnoglance Consulting Pvt. Ltd.
                </p>
                <p className="text-sm text-[#475569]">Private limited company</p>
              </div>
              <div className="px-6 py-10 md:px-8 lg:py-14">
                <p className="text-xs font-semibold text-[#64748B]">
                  Corporate Identity (CIN)
                </p>
                <p className="mt-1 font-mono text-base font-bold text-[#1D394B]">
                  U72900OR2016PTC025872
                </p>
                <p className="text-sm text-[#475569]">MCA incorporation CIN</p>
              </div>
              <div className="px-6 py-10 md:px-8 lg:py-14">
                <p className="text-xs font-semibold text-[#64748B]">
                  MSME Registration
                </p>
                <p className="mt-1 font-mono text-base font-bold text-[#1D394B]">ODI9D0001380</p>
                <p className="text-sm text-[#475569]">Udyam / MSME registration</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactBanner />
    </div>
  );
};
