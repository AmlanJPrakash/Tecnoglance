import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Reveal } from '../components/AbstractPageTransition';
import { ContactBanner } from '../components/ContactBanner';
import { HatchBand } from '../components/HatchBand';
import { useSmoothScroll } from '../components/SmoothScrollProvider';
import { getServiceBySlug } from '../data/servicesData';

const DELIVERY_STEPS = [
  {
    num: '01',
    title: 'Scoping & Baseline',
    description:
      'We review sample datasets, target tolerances, output schemas, and turnaround expectations before committing a dedicated team.',
  },
  {
    num: '02',
    title: 'Pilot Validation',
    description:
      'A small sample batch is processed and reviewed directly against your acceptance criteria so quality is verified before full scale-up.',
  },
  {
    num: '03',
    title: 'Production & Peer QA',
    description:
      'Dedicated analysts execute production batches with automated rule checks and two-stage manual QA prior to delivery.',
  },
  {
    num: '04',
    title: 'Handover & Ownership',
    description:
      'Clean, documented deliverables are handed over in your exact format with full transparency and ongoing engineering support.',
  },
];

const DELIVERY_STANDARDS = [
  'Standard formats: LAS/LAZ, GeoJSON, SHP, DXF/DWG, Revit, REST APIs',
  'Two-stage peer QA check before every milestone handover',
  'Clear SLA tracking and tile-level status reporting',
  'Direct coordination with our Bhubaneswar engineering lead',
  'Strict confidentiality and controlled data-access workflows',
];

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { scrollToId } = useSmoothScroll();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <div className="bg-white pt-[68px]">
      {/* 01 / ARCHITECTURAL SPLIT HERO */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-between px-6 py-14 md:px-12 md:py-20 lg:col-span-7 lg:px-16">
              <Reveal trigger="mount">
                <nav
                  aria-label="Breadcrumb"
                  className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#64748B] uppercase"
                >
                  <Link to="/" className="transition-colors hover:text-[#34637D]">
                    Home
                  </Link>
                  <span>/</span>
                  <Link to="/services" className="transition-colors hover:text-[#34637D]">
                    Services
                  </Link>
                  <span>/</span>
                  <span className="text-[#1D394B]">{service.discipline}</span>
                </nav>

                <div className="bg-accent-gradient mt-7 h-1 w-14" />

                <h1 className="mt-6 font-display font-semibold text-[#1D394B]">
                  {service.title}
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] md:text-lg">
                  {service.subtitle}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Link
                    to="/contact"
                    className="group inline-flex h-11 items-stretch overflow-hidden rounded-[4px] border border-[#1D394B] bg-[#1D394B] text-sm font-medium text-white transition-colors hover:border-[#34637D] hover:bg-[#34637D]"
                  >
                    <span className="flex items-center px-5">Discuss your project</span>
                    <span className="flex w-10 items-center justify-center border-l border-[#1D394B] bg-[#F8FAFC] text-[#1D394B] transition-colors group-hover:bg-white group-hover:text-[#34637D]">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => scrollToId('capabilities')}
                    className="inline-flex h-11 items-center gap-2 rounded-[4px] border border-[#CBD5E1] bg-white px-5 text-sm font-medium text-[#1D394B] transition-colors hover:border-[#34637D] hover:text-[#34637D]"
                  >
                    <span>Explore capabilities</span>
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            </div>

            {/* Right Framed Visual Column — fills cell edge-to-edge */}
            <div className="border-t border-[#E2E8F0] p-0 lg:col-span-5 lg:border-l lg:border-t-0">
              <Reveal trigger="mount" delay={0.08} className="h-full">
                <div className="photo-tint-bronze relative h-full min-h-[280px] w-full overflow-hidden">
                  <img
                    src={encodeURI(service.imageSrc)}
                    alt={service.title}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-[#1D120C]/80 via-[#1D120C]/30 to-transparent p-5">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-white/90 uppercase">
                      {service.caption}
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / HORIZONTAL SECTION INDEX BAR */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
          <div className="grid grid-cols-2 divide-x divide-y divide-[#E2E8F0] md:grid-cols-4 md:divide-y-0">
            {[
              { num: '01', label: 'Capabilities', target: 'capabilities' },
              { num: '02', label: 'How we deliver', target: 'process' },
              { num: '03', label: 'Applications', target: 'applications' },
              { num: '04', label: 'Related services', target: 'related' },
            ].map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => scrollToId(item.target)}
                className="group flex items-center justify-between px-6 py-4 text-left text-sm font-medium text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#1D394B] md:px-8"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[11px] font-semibold text-[#D78B51]">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </span>
                <ArrowDown className="h-3.5 w-3.5 text-[#94A3B8] transition-colors group-hover:text-[#34637D]" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / DEEP STEEL-BLUE CAPABILITIES GRID (Cadvel Architectural Style) */}
      <section id="capabilities" className="border-b border-white/10 bg-[#1D394B] text-white">
        <div className="mx-auto max-w-[1440px] border-x border-white/12 px-6 py-16 md:px-12 md:py-20 lg:px-16">
          <Reveal className="max-w-3xl">
            <div className="bg-accent-gradient h-1 w-14" />
            <h2 className="mt-5 font-display font-semibold text-white">
              {service.capabilitiesHeading}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200/85">
              {service.capabilitiesSubheading}
            </p>
          </Reveal>
        </div>

        <div className="border-t border-white/12" />

        <div className="mx-auto max-w-[1440px] border-x border-white/12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((cap, idx) => (
              <Reveal
                key={cap.index}
                delay={(idx % 3) * 0.06}
                y={16}
                className="flex flex-col justify-between border-b border-white/12 px-7 py-10 transition-colors hover:bg-white/[0.04] md:odd:border-r md:px-10 md:py-12 lg:border-r lg:[&:nth-child(3n)]:border-r-0"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#7DD3FC]">
                    {cap.index}
                  </span>
                  <h3 className="mt-6 font-display !text-[21px] font-semibold tracking-tight text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200/80">
                    {cap.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <HatchBand variant="dark" heightClassName="h-10 md:h-12" />
      </section>

      {/* 04 / HOW WE DELIVER — 50/50 SPLIT WITH DELIVERY STANDARDS */}
      <section id="process" className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0] px-6 py-16 md:px-12 lg:px-16">
          <Reveal className="max-w-2xl">
            <div className="bg-accent-gradient h-1 w-12" />
            <h2 className="mt-5 font-display font-semibold text-[#1D394B]">
              Structured delivery, verified at every stage.
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Every engagement starts with a clear scope and validated sample batch before scaling
              into full production.
            </p>
          </Reveal>
        </div>

        <div className="border-t border-[#E2E8F0]" />

        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Stacked Hairline Process Rows */}
            <div className="divide-y divide-[#E2E8F0] border-b border-[#E2E8F0] lg:col-span-7 lg:border-b-0 lg:border-r">
              {DELIVERY_STEPS.map((step, idx) => (
                <Reveal
                  key={step.num}
                  delay={idx * 0.05}
                  className="flex flex-col gap-3 px-6 py-8 md:flex-row md:items-start md:gap-8 md:px-12 lg:px-16"
                >
                  <span className="shrink-0 font-mono text-xs font-semibold text-[#D78B51] md:pt-1">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-display !text-[19px] font-semibold text-[#1D394B]">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#475569]">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Right Deep Steel-Blue Standards Panel */}
            <div className="bg-[#1D394B] px-6 py-12 text-white md:px-12 lg:col-span-5 lg:flex lg:flex-col lg:justify-center lg:px-14">
              <Reveal>
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#7DD3FC] uppercase">
                  Delivery &amp; QA standards
                </span>
                <h3 className="mt-4 font-display !text-2xl font-semibold text-white">
                  Built for production reliability.
                </h3>
                <ul className="mt-7 divide-y divide-white/12">
                  {DELIVERY_STANDARDS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 py-3.5 text-sm leading-relaxed text-slate-200/90"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D78B51]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <HatchBand variant="light" heightClassName="h-9 md:h-11" />

      {/* 05 / APPLICATIONS — 3-COLUMN HAIRLINE GRID */}
      <section id="applications" className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0] px-6 py-16 md:px-12 lg:px-16">
          <Reveal>
            <div className="bg-accent-gradient h-1 w-12" />
            <h2 className="mt-5 font-display font-semibold text-[#1D394B]">
              Where it’s used.
            </h2>
          </Reveal>
        </div>

        <div className="border-t border-[#E2E8F0]" />

        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {service.applications.map((app, idx) => (
              <Reveal
                key={app.title}
                delay={idx * 0.06}
                className="border-b border-[#E2E8F0] px-6 py-10 md:border-b-0 md:border-r md:px-10 md:py-12 md:last:border-r-0 lg:px-12"
              >
                <div className="bg-accent-gradient h-[3px] w-8" />
                <h3 className="mt-5 font-display !text-xl font-semibold text-[#1D394B]">
                  {app.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {app.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 06 / RELATED SERVICES — ARCHITECTURAL ROW */}
      <section id="related" className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="border-b border-[#E2E8F0] px-6 py-10 md:px-12 lg:col-span-4 lg:flex lg:items-center lg:border-b-0 lg:border-r lg:px-16">
              <h2 className="font-display !text-2xl font-semibold text-[#1D394B]">
                Related services
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:col-span-8">
              {service.related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="group flex items-center justify-between border-b border-[#E2E8F0] px-6 py-9 transition-colors hover:bg-[#F8FAFC] md:border-b-0 md:border-r md:px-8 md:last:border-r-0"
                >
                  <span className="font-display text-base font-semibold text-[#1D394B] transition-colors group-hover:text-[#34637D]">
                    {rel.title}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94A3B8] transition-colors group-hover:text-[#D78B51]" />
                </Link>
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
