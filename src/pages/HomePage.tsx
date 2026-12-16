import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { AbstractVisual, Reveal } from '../components/AbstractPageTransition';
import { ProductionPipelineSection } from '../components/ProductionPipelineSection';
import { ContactBanner } from '../components/ContactBanner';
import { BLOG_POSTS } from '../data/blogData';

const HOME_SERVICES: {
  title: string;
  description: string;
  to: string;
  imageSrc: string;
}[] = [
  {
    title: 'Data annotation',
    description: 'Accurate, scalable labeling for AI and machine learning.',
    to: '/services/data-annotation',
    imageSrc: '/assets/generated/industry-mobility.jpg',
  },
  {
    title: 'LiDAR services',
    description: 'High-resolution point clouds, classification, and 3D mapping.',
    to: '/services/lidar-services',
    imageSrc: '/assets/generated/industry-infra.jpg',
  },
  {
    title: 'Survey services',
    description: 'LiDAR Survey, DGPS Survey, and Drone Survey for terrain and sites.',
    to: '/services/survey',
    imageSrc: '/assets/Service/survey-services.jpg',
  },
  {
    title: 'Mapping & GIS',
    description: 'Spatial data, navigation, and parcel mapping workflows.',
    to: '/services/mapping-and-navigation',
    imageSrc: '/assets/generated/mapping-odisha.jpg',
  },
  {
    title: 'BIM & CAD',
    description: '3D Building Information Modeling, MEP, and technical drafting.',
    to: '/services/bim',
    imageSrc: '/assets/Service/bim-services.jpg',
  },
  {
    title: 'Telecommunications',
    description: 'Geospatial support for telecom planning and networks.',
    to: '/services/telecommunications',
    imageSrc: '/assets/generated/service-telecom.jpg',
  },
  {
    title: 'GIS automation',
    description: 'Tailored GIS applications, spatial databases, and QA automation.',
    to: '/services/gis-software-and-automation',
    imageSrc: '/assets/Service/gis-software-and-automation.jpg',
  },
  {
    title: 'AI & software development',
    description: 'Custom AI products and business software.',
    to: '/services/ai-product-development',
    imageSrc: '/assets/Service/software-development.jpg',
  },
];

const SELECTED_PROJECTS = [
  {
    location: 'Romania',
    title: 'Building interpretation in ArcMap',
    description: 'Mapped building footprints, heights, roofs, and other attributes.',
    motif: 'urban' as const,
    imageSrc: '/assets/generated/project-romania.jpg',
    to: '/products#romania-building-interpretation',
  },
  {
    location: 'Australia',
    title: 'Satellite footprint mapping',
    description: 'Extracted building footprints from satellite imagery across New South Wales.',
    motif: 'mapping' as const,
    imageSrc: '/assets/generated/project-australia.jpg',
    to: '/products#australia-satellite-mapping',
  },
  {
    location: 'India',
    title: 'Power line classification',
    description: 'Captured 3D line and clearance data to support maintenance and planning.',
    motif: 'lidar' as const,
    imageSrc: '/assets/generated/industry-infra.jpg',
    to: '/products#india-power-line',
  },
];

const OUR_PRODUCTS: {
  title: string;
  description: string;
  to: string;
  imageSrc: string;
}[] = [
  {
    title: 'AgroSense Spatial AI',
    description:
      'Satellite & drone crop monitoring platform for vegetation health indexing, yield forecasting, and land-use analytics.',
    to: '/services/ai-product-development',
    imageSrc: '/assets/Product/p1.png',
  },
  {
    title: 'GlanceGIS Automation Suite',
    description:
      'Automated cadastral validation, topology QA checks, and batch spatial database pipelines for engineering teams.',
    to: '/services/gis-software-and-automation',
    imageSrc: '/assets/Product/p2.png',
  },
  {
    title: 'MedCare HMS & Pharmacy',
    description:
      'Integrated hospital, diagnostic lab, outpatient scheduling, and pharmacy billing management software.',
    to: '/services/software-development',
    imageSrc: '/assets/Product/p4.png',
  },
  {
    title: 'Commerce & GST Billing Hub',
    description:
      'Unified online storefront, inventory control, CRM support desk, and automated GST invoicing suite.',
    to: '/services/software-development',
    imageSrc: '/assets/Product/p3.png',
  },
];

const TECH_PLATFORMS = [
  'ArcGIS',
  'QGIS',
  'AutoCAD',
  'Revit BIM',
  'LiDAR Point Clouds',
  'DGPS & UAV Survey',
  'Python & Geospatial AI',
  'Standardized QA',
];

const TESTIMONIALS = [
  {
    quote:
      '“Dependable turnaround on high-density LiDAR classification and corridor QA workflows.”',
    author: 'Infrastructure Partner',
    role: 'Utility Engineering · India',
  },
  {
    quote:
      '“Greatest appreciation to you and your team for the outstanding job you did for us.”',
    author: 'Steeve',
    role: 'Geospatial Delivery',
  },
  {
    quote: '“The best Auto CAD and GIS Service provider company.”',
    author: 'Asish Kumar',
    role: 'CAD & Mapping',
  },
];

const ProductsTracingBeam: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 65%'],
  });
  const smoothScaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <div ref={ref} className="relative pl-7 md:pl-12">
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-2 top-2 w-[2px] overflow-hidden bg-[#E2E8F0] md:left-3"
      >
        <motion.div
          style={{ scaleY: smoothScaleY, transformOrigin: 'top' }}
          className="h-full w-full bg-gradient-to-b from-[#366684] via-[#DB8D53] to-[#366684]"
        />
      </div>
      {children}
    </div>
  );
};

export const HomePage: React.FC = () => {
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero — 70% viewport height, full-bleed right visual with zero gap */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white lg:min-h-[70vh]">
        {/* Right-Side Full-Bleed Visual Backing & Image */}
        <div className="hidden lg:block">
          <motion.div
            className="rail-steel-depth bg-coord-grid-dark absolute inset-y-0 right-0 w-[56%]"
            initial={{ opacity: 0.85, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="absolute right-0 top-6 bottom-8 w-[58%] overflow-hidden shadow-2xl">
            <AbstractVisual
              motif="aerial"
              imageSrc="/assets/generated/home-hero.jpg"
              alt="Aerial Earth Observation"
              label="AERIAL EARTH OBSERVATION"
              kenBurns
              className="h-full w-full"
            />
            <motion.div
              className="absolute bottom-0 right-0 h-1.5 w-32 bg-[#DB8D53]"
              animate={{ width: ['8rem', '11rem', '8rem'] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </div>

        {/* Left Editorial Panel aligned with 1440px site grid */}
        <div className="relative z-10 mx-auto flex max-w-[1440px] items-center px-6 py-10 md:px-12 lg:min-h-[70vh] lg:px-24 lg:py-14">
          <Reveal className="card-static relative w-full p-8 shadow-[0_24px_60px_-15px_rgba(29,57,75,0.18)] md:p-10 lg:w-[50%] lg:p-12">
            <div className="absolute left-0 top-0 h-1 w-20 bg-[#DB8D53]" />
            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#1D394B] md:text-5xl lg:text-[62px]">
              Make sense of a complex world.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#475569] md:text-lg">
              Tecnoglance delivers precise geospatial data, AI-ready annotation, and custom software
              that helps teams make better decisions.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#366684] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#DB8D53]"
              >
                <span>Explore services</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-[4px] border border-[#CBD5E1] bg-white px-7 py-4 text-sm font-semibold text-[#1D394B] transition-colors hover:border-[#366684] hover:bg-[#F2F6F9]"
              >
                <span>Explore products</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Mobile Hero Visual */}
        <div className="px-6 pb-12 md:px-12 lg:hidden">
          <AbstractVisual
            motif="aerial"
            imageSrc="/assets/generated/home-hero.jpg"
            alt="Aerial Earth Observation"
            label="AERIAL EARTH OBSERVATION"
            kenBurns
            className="aspect-[16/10] w-full shadow-lg"
          />
        </div>
      </section>

      {/* AT A GLANCE + DELIVERY COMMITMENTS */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <Reveal className="grid grid-cols-1 items-center gap-8 md:grid-cols-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#1D394B]">
                Built on experience.
              </h2>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 bg-[#DB8D53]" /> Cost-effective
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 bg-[#DB8D53]" /> QA tested
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 bg-[#DB8D53]" /> Data security
                </span>
              </div>
            </div>

            <div className="border-l border-[#E2E8F0] pl-6">
              <div className="font-display text-4xl font-bold text-[#366684] md:text-5xl">10+</div>
              <div className="mt-2 text-sm text-[#475569]">Years of experience</div>
            </div>

            <div className="border-l border-[#E2E8F0] pl-6">
              <div className="font-display text-4xl font-bold text-[#366684] md:text-5xl">100+</div>
              <div className="mt-2 text-sm text-[#475569]">Clients served</div>
            </div>

            <div className="border-l border-[#E2E8F0] pl-6">
              <div className="font-display text-4xl font-bold text-[#366684] md:text-5xl">8+</div>
              <div className="mt-2 text-sm text-[#475569]">Industry domains</div>
            </div>
          </Reveal>

          {/* Tools & Platforms Trust Strip */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-6">
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#64748B] uppercase">
              PLATFORMS &amp; STANDARDS
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {TECH_PLATFORMS.map((tool) => (
                <span
                  key={tool}
                  className="rounded-[4px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 font-mono text-xs text-[#366684]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO — Asymmetric 4/8 Rail + Service Image Cards */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          {/* Steel-Blue Editorial Rail */}
          <div className="rail-steel-depth bg-coord-grid-dark px-6 py-16 text-white md:px-12 lg:col-span-4 lg:px-14 lg:py-20">
            <Reveal className="lg:sticky lg:top-28">
              <div className="h-1 w-14 bg-[#DB8D53]" />
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight md:text-4xl">
                From raw data to real decisions.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-100/90">
                Geospatial, survey, AI, and software services for every stage of your project.
              </p>
              <Link
                to="/services"
                className="mt-8 inline-flex items-center gap-2 rounded-[4px] border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-all hover:border-[#DB8D53] hover:bg-[#DB8D53]"
              >
                <span>Explore all services</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          {/* 8 Balanced Service Image Cards */}
          <div className="px-6 py-16 md:px-12 lg:col-span-8 lg:px-14 lg:py-20">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {HOME_SERVICES.map((service, idx) => (
                <Reveal key={service.title} delay={idx * 0.04}>
                  <Link
                    to={service.to}
                    className="card-tactile group flex h-full flex-col overflow-hidden hover:-translate-y-1"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F2F6F9]">
                      <img
                        src={encodeURI(service.imageSrc)}
                        alt={service.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 items-start justify-between gap-4 p-6">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#1D394B] transition-colors group-hover:text-[#366684]">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                          {service.description}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-[#F2F6F9] text-[#366684] transition-all group-hover:bg-[#DB8D53] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Production Pipeline Interactive Comparison */}
      <ProductionPipelineSection />

      {/* SELECTED WORK */}
      <section className="border-t border-[#E2E8F0] bg-white py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#1D394B] md:text-5xl">
                Precision in practice.
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                Three examples of how our teams turn complex spatial data into useful information.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-[4px] border border-[#366684] bg-white px-5 py-3 text-sm font-semibold text-[#366684] transition-all hover:bg-[#366684] hover:text-white"
            >
              <span>View products &amp; work</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 h-1 w-16 bg-[#DB8D53]" />

          <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-3">
            {SELECTED_PROJECTS.map((project, idx) => (
              <Reveal key={project.title} delay={idx * 0.08}>
                <Link
                  to={project.to}
                  className="card-tactile group block h-full overflow-hidden hover:-translate-y-1"
                >
                  <AbstractVisual
                    motif={project.motif}
                    imageSrc={project.imageSrc}
                    alt={project.title}
                    className="h-56 w-full"
                  />
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-[#1D394B] transition-colors group-hover:text-[#366684]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {project.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-xs font-medium text-[#64748B]">
                      <span>{project.location}</span>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#366684] group-hover:text-[#DB8D53]">
                        Read more <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OUR PRODUCTS — Asymmetric Card Grid */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <div className="h-1 w-14 bg-[#DB8D53]" />
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-[#1D394B] md:text-4xl">
                Software &amp; AI platforms built for daily operations.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Purpose-built products spanning geospatial AI, spatial workflow automation,
                healthcare, and business operations.
              </p>
              <Link
                to="/products"
                className="mt-8 inline-flex items-center gap-2 rounded-[4px] bg-[#366684] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#DB8D53]"
              >
                <span>Explore all products</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <div className="lg:col-span-8">
              <ProductsTracingBeam>
                <div className="space-y-6">
                  {OUR_PRODUCTS.map((product, idx) => (
                    <Reveal key={product.title} delay={idx * 0.05}>
                      <Link
                        to={product.to}
                        className="card-tactile group block overflow-hidden p-3 hover:-translate-y-0.5"
                      >
                        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                          <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-[#E2E8F0] bg-[#F2F6F9] md:col-span-5">
                            <img
                              src={product.imageSrc}
                              alt={product.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="p-2 md:col-span-7 md:pr-4">
                            <h3 className="font-display text-2xl font-bold text-[#1D394B] transition-colors group-hover:text-[#366684]">
                              {product.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                              {product.description}
                            </p>
                            <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#366684] group-hover:text-[#DB8D53]">
                              <span>View platform architecture</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </ProductsTracingBeam>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST FROM LINKEDIN & BLOG */}
      <section className="border-t border-[#E2E8F0] bg-white py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#1D394B] md:text-4xl">
                Latest from LinkedIn &amp; Blog.
              </h2>
              <p className="mt-2 text-base text-[#475569]">
                Field insights, LiDAR workflows, and engineering updates from our team.
              </p>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-[4px] border border-[#366684] bg-white px-5 py-3 text-sm font-semibold text-[#366684] transition-all hover:bg-[#366684] hover:text-white"
            >
              <span>View all posts</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {latestPosts.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 0.06}>
                <Link
                  to="/blog"
                  className="card-tactile group flex h-full flex-col overflow-hidden hover:-translate-y-1"
                >
                  <div className="overflow-hidden border-b border-[#E2E8F0] bg-[#F4F7FA]">
                    <img
                      src={encodeURI(post.imageSrc)}
                      alt={post.title}
                      loading="lazy"
                      className="aspect-square w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="font-mono text-[11px] text-[#DB8D53] uppercase">
                        {post.category} · {post.date}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#1D394B] group-hover:text-[#366684]">
                        {post.title}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#366684] group-hover:text-[#DB8D53]">
                      Read post <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT PERSPECTIVES — Infinite Horizontal Marquee */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="h-1 w-14 bg-[#DB8D53]" />
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-[#1D394B] md:text-4xl">
                What clients say.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#366684] transition-colors hover:text-[#DB8D53]"
            >
              <span>About Tecnoglance</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-tc-marquee flex w-max gap-6 py-2">
              {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
                <div
                  key={`${t.author}-${idx}`}
                  aria-hidden={idx >= TESTIMONIALS.length}
                  className="card-static flex w-[340px] shrink-0 flex-col justify-between p-7 md:w-[410px]"
                >
                  <div>
                    <div className="h-[3px] w-10 bg-[#DB8D53]" />
                    <blockquote className="mt-5 font-display text-lg font-bold leading-snug text-[#1D394B]">
                      {t.quote}
                    </blockquote>
                  </div>
                  <p className="mt-6 font-mono text-xs text-[#64748B]">
                    <span className="font-semibold text-[#1D394B]">{t.author}</span> · {t.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactBanner />
    </div>
  );
};
