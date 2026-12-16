import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AbstractVisual, Reveal } from '../components/AbstractPageTransition';
import { InnerPageHero } from '../components/InnerPageHero';
import { GlobalReachMap } from '../components/GlobalReachMap';
import { ContactBanner } from '../components/ContactBanner';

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
                <div className="absolute -bottom-5 -left-5 hidden h-1 w-20 bg-[#DB8D53] lg:block" />
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="card-static relative z-10 p-8 shadow-[0_20px_48px_-14px_rgba(29,57,75,0.16)] md:p-10 lg:col-start-7 lg:col-end-13 lg:row-start-1"
            >
              <div className="h-1 w-14 bg-[#DB8D53]" />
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

      {/* 02 / OUR MISSION & AREAS OF EXPERTISE — Asymmetric 5/7 */}
      <section id="mission" className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 className="font-display text-3xl font-bold text-[#1D394B] md:text-4xl">
                Technology that meets real project needs.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#475569]">
                Our IT and geospatial teams help clients put complex data to work. We build precise,
                scalable solutions and adapt them as project needs evolve.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                We bring GIS, LiDAR, AI, CAD and software expertise together for clients across
                industries.
              </p>
              <Link
                to="/services"
                className="mt-8 inline-flex items-center gap-2 rounded-[4px] bg-[#366684] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#DB8D53]"
              >
                <span>Explore our services</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal delay={0.1} className="card-static p-8 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <p className="font-mono text-xs tracking-[0.14em] text-[#64748B] uppercase">
                  AREAS OF EXPERTISE
                </p>
                <span className="font-mono text-xs text-[#DB8D53]">11 DISCIPLINES</span>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {EXPERTISE_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="group flex items-center justify-between rounded-[4px] border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#1D394B] transition-colors hover:border-[#DB8D53] hover:bg-white hover:text-[#366684]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8] group-hover:text-[#DB8D53]" />
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 / WHY CHOOSE US — Asymmetric 4/8 Rail + Animated SVG Cards */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="rail-steel-depth bg-coord-grid-dark px-6 py-16 text-white md:px-12 lg:col-span-4 lg:px-14 lg:py-20">
            <Reveal className="lg:sticky lg:top-28">
              <div className="h-1 w-14 bg-[#DB8D53]" />
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight md:text-4xl">
                How we work with you.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-100/90">
                Dedicated engineering, geospatial, and QA specialists aligned around clear scope
                and dependable delivery.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-[4px] bg-[#DB8D53] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C57840]"
              >
                <span>Work with us</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="px-6 py-16 md:px-12 lg:col-span-8 lg:px-14 lg:py-20">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {PRINCIPLES.map((item, idx) => (
                <Reveal
                  key={item.title}
                  delay={idx * 0.05}
                  className={`card-static overflow-hidden ${
                    idx % 2 === 1 ? 'md:translate-y-6' : ''
                  }`}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F2F6F9]">
                    <img
                      src={encodeURI(item.imageSrc)}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-[#1D394B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 / FROM OUR MANAGING DIRECTOR */}
      <section className="rail-steel-depth bg-coord-grid-dark py-20 text-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <Reveal className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="h-40 w-40 overflow-hidden rounded-[6px] border-2 border-[#DB8D53] bg-white/5">
                <img
                  src={encodeURI('/assets/About/Mr. Dipti Ranjan Nayak portrait.png')}
                  alt="Mr. Dipti Ranjan Nayak"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">Mr. Dipti Ranjan Nayak</h3>
              <p className="mt-1 text-sm text-slate-200">
                Managing Director, Tecnoglance Consulting Pvt. Ltd.
              </p>
            </div>
            <div className="border-t border-white/25 pt-6 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
              <blockquote className="font-display text-2xl font-semibold leading-snug md:text-4xl">
                “Our success is measured not only by the projects we deliver, but by the confidence
                our clients place in us.”
              </blockquote>
              <p className="mt-5 font-mono text-xs text-slate-200">Mr. Dipti Ranjan Nayak</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 05 / OUR VISION & TYPICAL PROJECT */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 className="font-display text-3xl font-bold text-[#1D394B] md:text-4xl">
                Build for the long term.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#475569]">
                Our vision is to combine deep domain expertise and technology to build reliable,
                scalable solutions. We put quality, transparency, and trust at the center of
                long-term client relationships.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="surface-paper-warm rounded-[6px] border border-[#E6E2DC] p-8 shadow-[0_8px_24px_-10px_rgba(29,57,75,0.08)] lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.14em] text-[#64748B] uppercase">
                A TYPICAL PROJECT
              </p>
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

      {/* 06 / HEAD OFFICE & PROJECT REACH + 07 / COMPANY INFORMATION */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-[#1D394B]">
              Based in Odisha, with work across regions.
            </h2>
          </Reveal>

          <div className="mt-8">
            <GlobalReachMap />
          </div>

          <Reveal className="card-static mt-16 grid grid-cols-1 gap-8 p-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl font-bold text-[#1D394B]">
                Company registration
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-8">
              <div>
                <p className="font-mono text-[11px] tracking-[0.12em] text-[#64748B]">LEGAL NAME</p>
                <p className="mt-1 font-display text-lg font-bold text-[#1D394B]">
                  Tecnoglance Consulting Pvt. Ltd.
                </p>
                <p className="text-sm text-[#475569]">Private limited company</p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.12em] text-[#64748B]">
                  MCA / CORPORATE IDENTITY NUMBER
                </p>
                <p className="mt-1 font-mono text-base font-bold text-[#1D394B]">
                  U72900OR2016PTC025872
                </p>
                <p className="text-sm text-[#475569]">Company incorporation CIN</p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.12em] text-[#64748B]">
                  MSME / REGISTRATION NUMBER
                </p>
                <p className="mt-1 font-mono text-base font-bold text-[#1D394B]">ODI9D0001380</p>
                <p className="text-sm text-[#475569]">MSME registration</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactBanner />
    </div>
  );
};
