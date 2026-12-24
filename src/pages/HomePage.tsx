import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { AbstractVisual, Reveal } from '../components/AbstractPageTransition';
import GhostFibers from '../components/GhostFibers';
import { ProductionPipelineSection } from '../components/ProductionPipelineSection';
import { RawClassifiedSliderSection } from '../components/RawClassifiedSliderSection';
import { ServicesScrollySection } from '../components/ServicesScrollySection';
import { ProductsScrollShowcase } from '../components/ProductsScrollShowcase';
import { HatchBand } from '../components/HatchBand';
import { ContactBanner } from '../components/ContactBanner';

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
    to: '/blog/building-interpretation-in-arcmap',
  },
  {
    location: 'Australia',
    title: 'Satellite footprint mapping',
    description: 'Extracted building footprints from satellite imagery across New South Wales.',
    motif: 'mapping' as const,
    imageSrc: '/assets/generated/project-australia.jpg',
    to: '/blog/satellite-footprint-mapping',
  },
  {
    location: 'India',
    title: 'Power line classification',
    description: 'Captured 3D line and clearance data to support maintenance and planning.',
    motif: 'lidar' as const,
    imageSrc: '/assets/generated/industry-infra.jpg',
    to: '/blog/power-line-classification',
  },
];

const CLIENT_LOGOS = [
  { name: 'TerraGrid', sector: 'GIS' },
  { name: 'AeroVector', sector: 'LiDAR' },
  { name: 'Kalinga Infra', sector: 'Civil' },
  { name: 'NordicMap', sector: 'Mapping' },
  { name: 'SkyLine Survey', sector: 'UAV' },
  { name: 'UrbanAxis BIM', sector: 'BIM' },
  { name: 'GridPulse Utilities', sector: 'Energy' },
  { name: 'Vertex GeoAI', sector: 'AI Data' },
  { name: 'Meridian Roads', sector: 'Transit' },
  { name: 'Odisha Digital', sector: 'GovTech' },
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

const HERO_SLIDES = [
  {
    id: 'bim',
    imageSrc: '/assets/generated/hero-bim.jpg',
    alt: '3D BIM Building Information Modeling and structural digital twin',
  },
  {
    id: 'gis',
    imageSrc: '/assets/generated/hero-gis.jpg',
    alt: 'Aerial GIS spatial mapping with vector parcel and corridor overlays',
  },
  {
    id: 'survey',
    imageSrc: '/assets/generated/hero-survey.jpg',
    alt: 'Drone LiDAR and DGPS field surveying across terrain corridor',
  },
];

export const HomePage: React.FC = () => {
  const [heroIdx, setHeroIdx] = useState(0);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.classList.contains('dark'));
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[heroIdx];

  return (
    <div className="bg-[#F8FAFC]">
      {/* HERO — Mintlify-proportioned hero extending cleanly behind floating translucent navbar */}
      <section
        id="hero"
        className="relative overflow-hidden border-b border-[#E2E8F0] bg-white lg:h-[960px] xl:h-[1020px]"
      >
        {/* Interactive WebGL2 GhostFibers Backdrop */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <GhostFibers
            glowColor="#449dd1"
            layers={1}
            twist={1}
            threads={58}
            fiberStyle="dots"
            depthOfField={0.55}
            hoverEffect="focus"
            intro
            mouseInteraction
            lineColor="#34637d"
            secondaryColor="#000000"
            gradient="depth"
            waves={0.5}
            volume={1}
            spread={1}
            scale={1}
            rotation={18}
            perspective={1}
            density={1}
            thickness={1}
            tips={0}
            foldGlow={1}
            speed={1}
            flow={0.4}
            rollSpeed={0.15}
            focusDepth={0}
            particles={0.2}
            sparkle={0.5}
            glow={0.8}
            brightness={1}
            vignette={0.3}
            grain={0.06}
            mouseStrength={1}
            pulseOnClick
            lightMode={!isDark}
          />
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-center px-6 pt-28 md:px-12 lg:justify-start lg:px-16 lg:pt-44 xl:px-24 xl:pt-48">
          <Reveal trigger="mount" className="pb-6 lg:w-[39%] lg:pb-0">
            <div className="mb-5 h-1 w-14 bg-accent-gradient" />

            <h1 className="font-display font-semibold text-[#1D394B]">
              Make sense of a complex world.
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-[#475569] md:text-lg">
              Precise <strong className="font-semibold text-[#1D394B]">geospatial data</strong>,{' '}
              <strong className="font-semibold text-[#1D394B]">AI-ready annotation</strong>, and{' '}
              <strong className="font-semibold text-[#1D394B]">custom software</strong> built by
              our team in Odisha for partners worldwide.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 rounded-none bg-[#34637D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D394B]"
              >
                <span>Explore services</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-none border border-[#1D394B]/30 bg-white px-5 py-2.5 text-sm font-medium text-[#1D394B] transition-colors hover:border-[#1D394B] hover:bg-[#1D394B] hover:text-white"
              >
                <span>Explore products</span>
              </Link>
            </div>
          </Reveal>

          {/* Mobile Image Box */}
          <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-none border border-b-0 border-[#E2E8F0] bg-white lg:hidden">
            <AnimatePresence mode="sync">
              <motion.img
                key={`mobile-${currentSlide.imageSrc}`}
                src={currentSlide.imageSrc}
                alt={currentSlide.alt}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 1.1, ease: 'easeInOut' },
                  scale: { duration: 5.0, ease: 'easeOut' },
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>

        {/* L-shaped architectural hairline frame around the top & left of the hero image box */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 z-[4] hidden h-[608px] w-[calc(57%+28px)] border-l border-t border-[#E2E8F0] lg:block xl:h-[668px] xl:w-[calc(59%+28px)]"
        />

        {/* Desktop Lower-Right Rounded Image Box — Framed by Architectural Gridlines */}
        <div className="pointer-events-none absolute bottom-0 right-0 z-[5] hidden h-[580px] w-[57%] overflow-hidden rounded-none border-l border-t border-[#E2E8F0] bg-white shadow-[0_28px_72px_-24px_rgba(29,57,75,0.22)] lg:block xl:h-[640px] xl:w-[59%]">
          <AnimatePresence mode="sync">
            <motion.img
              key={currentSlide.imageSrc}
              src={currentSlide.imageSrc}
              alt={currentSlide.alt}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.1, ease: 'easeInOut' },
                scale: { duration: 5.0, ease: 'easeOut' },
              }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
        </div>
      </section>

      {/* SINGLE CLIENT MARQUEE (top-right dissolving auto-scroll) + EXPERIENCE METRICS */}
      <section id="at-a-glance" className="bg-white">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0] px-6 py-14 md:px-12 lg:px-16">
          <Reveal className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="!text-2xl font-semibold leading-snug text-[#1D394B] md:!text-[26px]">
                Join <span className="text-[#366684]">100+</span> engineering, infrastructure, and
                spatial teams worldwide.
              </h2>
              <Link
                to="/products"
                className="mt-6 inline-flex items-center gap-1.5 rounded-[4px] bg-[#34637D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D394B]"
              >
                <span>View case studies</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="overflow-hidden lg:col-span-8">
              <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]">
                <div className="animate-tc-marquee flex w-max items-center gap-12 py-4">
                  {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, idx) => (
                    <div
                      key={`${client.name}-${idx}`}
                      aria-hidden={idx >= CLIENT_LOGOS.length}
                      className="flex shrink-0 items-center gap-2.5 text-[#1D394B]/70 transition-colors hover:text-[#1D394B]"
                    >
                      <span className="font-display text-lg font-semibold tracking-tight whitespace-nowrap">
                        {client.name}
                      </span>
                      <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[10px] text-[#64748B]">
                        {client.sector}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Full-Width Horizontal Architectural Line */}
        <div className="border-t border-[#E2E8F0]" />

        {/* Compact Experience Metrics */}
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0] px-6 py-12 md:px-12 lg:px-16">
          <Reveal className="grid grid-cols-1 items-center gap-8 md:grid-cols-4">
            <div>
              <h2 className="!text-2xl font-semibold text-[#1D394B]">Built on experience.</h2>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-[#64748B]">
                <span>Cost-effective</span>
                <span>QA tested</span>
                <span>Data security</span>
              </div>
            </div>

            <div className="border-l border-[#E2E8F0] pl-6">
              <div className="font-display text-4xl font-semibold text-[#366684]">10+</div>
              <div className="mt-1.5 text-sm text-[#475569]">Years of spatial &amp; software delivery</div>
            </div>

            <div className="border-l border-[#E2E8F0] pl-6">
              <div className="font-display text-4xl font-semibold text-[#366684]">100+</div>
              <div className="mt-1.5 text-sm text-[#475569]">Global clients &amp; public partners</div>
            </div>

            <div className="border-l border-[#E2E8F0] pl-6">
              <div className="font-display text-4xl font-semibold text-[#366684]">99.5%</div>
              <div className="mt-1.5 text-sm text-[#475569]">Peer-reviewed QA accuracy benchmark</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE DO — Pinned Full-Screen Steel-Blue Rail -> Cards Reveal -> Fade Out */}
      <HatchBand variant="light" heightClassName="h-9 md:h-11" />
      <ServicesScrollySection services={HOME_SERVICES} />

      {/* Production Pipeline Interactive Comparison */}
      <HatchBand variant="dark" heightClassName="h-9 md:h-11" />
      <ProductionPipelineSection />

      {/* Architectural Hatch Divider Between Comparison Sliders */}
      <HatchBand variant="light" heightClassName="h-9 md:h-11" />

      {/* Raw Aerial to Classified Cadastral Comparison */}
      <RawClassifiedSliderSection />

      {/* OUR PRODUCTS — Cadvel-inspired Architectural 2x2 Grid */}
      <HatchBand variant="light" heightClassName="h-9 md:h-11" />
      <ProductsScrollShowcase />

      {/* CLIENT PERSPECTIVES — Infinite Horizontal Marquee */}
      <section id="testimonials" className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0] px-6 py-16 md:px-12 lg:px-16 lg:py-20">
          <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="h-1 w-14 bg-accent-gradient" />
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
                    <div className="h-[3px] w-10 bg-accent-gradient" />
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

      {/* PRECISION IN PRACTICE — Placed Last Before Contact Banner */}
      <section id="selected-work" className="border-t border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0] px-6 py-16 md:px-12 lg:px-16 lg:py-20">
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
              className="inline-flex items-center gap-2 rounded-[4px] border border-[#1D394B]/30 bg-white px-5 py-3 text-sm font-medium text-[#1D394B] transition-colors hover:border-[#1D394B] hover:bg-[#1D394B] hover:text-white"
            >
              <span>View products &amp; work</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 h-1 w-16 bg-accent-gradient" />

          <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-3">
            {SELECTED_PROJECTS.map((project, idx) => (
              <Reveal key={project.title} delay={idx * 0.08}>
                <Link
                  to={project.to}
                  className="card-tactile group block h-full overflow-hidden"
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

      <ContactBanner />
    </div>
  );
};
