import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Camera,
  ChevronDown,
  Code2,
  Compass,
  Cpu,
  Database,
  Globe2,
  Layers,
  Map,
  Menu,
  Moon,
  PenTool,
  Radio,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { SHOWCASE_PRODUCTS } from '../data/productsData';
import { loadA11yState, toggleThemeMode } from './AccessibilityWidget';

type DropdownMenuKey = 'about' | 'services' | 'products' | null;

const SERVICE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'data-annotation': Database,
  'lidar-services': ScanLine,
  'ai-product-development': Sparkles,
  telecommunications: Radio,
  'mapping-and-navigation': Map,
  'land-information': Layers,
  'gis-software-and-automation': Globe2,
  'cad-design-and-drafting': PenTool,
  'software-development': Code2,
  survey: Compass,
  bim: Building2,
};

const PRODUCT_ICONS: Record<string, React.FC<{ className?: string }>> = {
  agrosense: Sparkles,
  'glance-gis': Globe2,
  'medcare-hms': ShieldCheck,
  'commerce-billing': Cpu,
};

const ABOUT_MENU_LINKS = [
  {
    title: 'About Us',
    subtitle: 'Our story, leadership and global reach.',
    to: '/about',
    icon: Building2,
  },
  {
    title: 'Blog',
    subtitle: 'Field insights, LiDAR guides and LinkedIn updates.',
    to: '/blog',
    icon: BookOpen,
  },
  {
    title: 'Media',
    subtitle: 'Studio photography, team culture and milestones.',
    to: '/media',
    icon: Camera,
  },
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState<DropdownMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => loadA11yState().dark);
  const [isScrolled, setIsScrolled] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.scrollY > 40 : false
  );
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => (prev ? y > 20 : y > 48));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<{ dark: boolean }>).detail;
      if (detail) setIsDark(detail.dark);
    };
    window.addEventListener('tc-a11y-sync', onSync);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('tc-a11y-sync', onSync);
    };
  }, []);

  const navLinks: {
    label: string;
    to: string;
    dropdownKey?: Exclude<DropdownMenuKey, null>;
  }[] = [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about', dropdownKey: 'about' },
      { label: 'Services', to: '/services', dropdownKey: 'services' },
      { label: 'Products', to: '/products', dropdownKey: 'products' },
      { label: 'Careers', to: '/careers' },
    ];

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    if (to === '/about') {
      return (
        pathname.startsWith('/about') ||
        pathname.startsWith('/blog') ||
        pathname.startsWith('/media')
      );
    }
    return pathname.startsWith(to);
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50">
        <div
          ref={containerRef}
          className={`tc-nav-bar relative mx-auto flex h-[68px] w-full items-stretch justify-between ${isScrolled ? 'is-scrolled' : ''
            }`}
          onMouseLeave={() => setOpenMenu(null)}
        >
          {/* Left Cell: Brand Logo */}
          <div className="flex shrink-0 items-center px-6 md:px-10 lg:w-[25%] lg:pl-12 xl:pl-16">
            <Link to="/" className="group flex items-center focus:outline-none">
              <img
                src="/assets/logo-light.png"
                alt="Tecnoglance"
                className="logo-light h-7 w-auto object-contain md:h-[28px]"
              />
              <img
                src="/assets/logo-dark.png"
                alt="Tecnoglance"
                className="logo-dark h-7 w-auto object-contain md:h-[28px]"
              />
            </Link>
          </div>

          {/* Center Cell: Primary Desktop Navigation */}
          <nav className="hidden flex-1 items-center justify-center gap-2 lg:flex xl:gap-4">
            {navLinks.map((item) => {
              const active = isActive(item.to);
              const isMenuOpen = Boolean(item.dropdownKey && openMenu === item.dropdownKey);

              if (item.dropdownKey) {
                const isHoverOnly = item.dropdownKey === 'products';
                const labelClass = `relative z-10 text-sm transition-colors ${active
                  ? 'text-accent-gradient font-semibold'
                  : isMenuOpen
                    ? 'font-medium text-[#1D394B]'
                    : 'font-medium text-[#475569] group-hover:text-[#1D394B]'
                  }`;
                const underline = (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -bottom-[5px] flex justify-start"
                  >
                    {active ? (
                      <motion.span
                        layoutId="nav-active-line"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="bg-accent-gradient h-[2px] w-[70%] rounded-full"
                      />
                    ) : (
                      <span
                        className={`h-[1.5px] w-[70%] origin-left rounded-full bg-[#34637D] transition-transform duration-200 ease-out ${isMenuOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                      />
                    )}
                  </span>
                );

                return (
                  <div
                    key={item.to}
                    className="group relative flex items-center gap-1 px-3 py-2"
                    onMouseEnter={() => setOpenMenu(item.dropdownKey!)}
                  >
                    {isHoverOnly ? (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu((prev) =>
                            prev === item.dropdownKey ? null : item.dropdownKey!
                          )
                        }
                        aria-expanded={isMenuOpen}
                        className={labelClass}
                      >
                        {item.label}
                        {underline}
                      </button>
                    ) : (
                      <Link to={item.to} className={labelClass}>
                        {item.label}
                        {underline}
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenu((prev) =>
                          prev === item.dropdownKey ? null : item.dropdownKey!
                        )
                      }
                      aria-label={`Toggle ${item.label} menu`}
                      aria-expanded={isMenuOpen}
                      className="relative z-10 text-[#475569] transition-colors"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-[opacity,color] duration-250 ease-out ${isMenuOpen
                          ? 'text-[#D78B51] opacity-100'
                          : active
                            ? 'text-[#D78B51] opacity-85'
                            : 'opacity-45 group-hover:text-[#34637D] group-hover:opacity-100'
                          }`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onMouseEnter={() => setOpenMenu(null)}
                  className="group relative px-3 py-2 text-sm transition-colors"
                >
                  <span className="relative z-10 inline-block">
                    <span
                      className={`transition-colors ${active
                        ? 'text-accent-gradient font-semibold'
                        : 'font-medium text-[#475569] group-hover:text-[#1D394B]'
                        }`}
                    >
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 -bottom-[5px] flex justify-start"
                    >
                      {active ? (
                        <motion.span
                          layoutId="nav-active-line"
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="bg-accent-gradient h-[2px] w-[70%] rounded-full"
                        />
                      ) : (
                        <span className="h-[1.5px] w-[70%] origin-left scale-x-0 rounded-full bg-[#34637D] transition-transform duration-200 ease-out group-hover:scale-x-100" />
                      )}
                    </span>
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Cell: Theme Toggle + Cadvel-Style Split CTA Button */}
          <div className="flex shrink-0 items-center justify-end gap-2.5 px-6 md:px-10 lg:w-[25%] lg:pr-12 xl:pr-16">
            <button
              type="button"
              onClick={() => setIsDark(toggleThemeMode())}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="tc-nav-icon-btn inline-flex h-10 w-10 items-center justify-center rounded-[4px] text-[#1D394B] hover:text-[#34637D]"
            >
              {isDark ? <Sun className="h-4 w-4 text-[#D78B51]" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              to="/contact"
              className="group hidden h-10 items-stretch overflow-hidden rounded-[4px] border border-[#1D394B] bg-[#1D394B] text-sm font-medium text-white transition-colors hover:border-[#34637D] hover:bg-[#34637D] sm:inline-flex"
            >
              <span className="flex items-center px-4">Contact us</span>
              <span className="tc-nav-cta-arrow flex w-9 items-center justify-center border-l border-[#1D394B]">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="tc-nav-icon-btn inline-flex h-10 w-10 items-center justify-center rounded-[4px] text-[#1D394B] lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

          {/* Architectural Hairline Grid Mega Dropdown */}
          <AnimatePresence>
            {openMenu && (
              <motion.div
                key="nav-mega-dropdown"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="tc-nav-dropdown absolute left-1/2 top-full z-50 mt-0 w-[min(1120px,96vw)] -translate-x-1/2 overflow-hidden rounded-b-[4px] border-t-0"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={openMenu}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {openMenu === 'about' ? (
                      <div className="grid grid-cols-1 lg:grid-cols-4">
                        {/* Left 3 Columns: Content Grid */}
                        <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-3">
                          {ABOUT_MENU_LINKS.map((item) => {
                            const Icon = item.icon;
                            const isCurrent = pathname === item.to;
                            return (
                              <Link
                                key={item.to}
                                to={item.to}
                                className={`group flex min-h-[220px] flex-col justify-between p-6 transition-colors duration-150 ${isCurrent ? 'bg-[#F8FAFC]' : 'bg-white hover:bg-[#F8FAFC]'
                                  }`}
                              >
                                <div>
                                  <Icon className="h-5 w-5 text-[#64748B] transition-colors duration-150 group-hover:text-[#34637D]" />
                                  <div
                                    className={`mt-3.5 text-[15px] font-semibold transition-colors duration-150 ${isCurrent ? 'text-accent-gradient' : 'text-[#1D394B]'
                                      }`}
                                  >
                                    {item.title}
                                  </div>
                                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#64748B]">
                                    {item.subtitle}
                                  </p>
                                </div>
                                <span className="mt-6 inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#1D394B] transition-colors duration-150 group-hover:border-[#34637D] group-hover:text-[#34637D]">
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </span>
                              </Link>
                            );
                          })}
                        </div>

                        {/* Right 4th Column: Full-Height Dark Brand CTA Card */}
                        <Link
                          to="/contact"
                          className="group flex flex-col justify-between border-t border-[#E2E8F0] bg-gradient-to-br from-[#1D394B] via-[#274B61] to-[#132632] p-6 text-white lg:col-span-1 lg:border-l lg:border-t-0"
                        >
                          <div>
                            <div className="bg-accent-gradient h-0.5 w-10" />
                            <div className="mt-4 text-[18px] font-medium leading-snug tracking-[-0.015em] text-white">
                              Work with our team shaping spatial data
                            </div>
                            <p className="mt-2.5 text-[12px] leading-relaxed text-white/70">
                              Dedicated geospatial analysts, engineers, and QA leads under one roof.
                            </p>
                          </div>
                          <div className="mt-6 flex h-10 w-full items-stretch overflow-hidden rounded-[4px] border border-white/15 bg-[#10212B]/90 text-xs font-medium text-white">
                            <span className="flex flex-1 items-center px-3.5">How we work</span>
                            <span className="flex w-10 items-center justify-center bg-[#F8FAFC] text-[#1D394B] transition-colors duration-150 group-hover:bg-white">
                              <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </Link>
                      </div>
                    ) : openMenu === 'services' ? (
                      <div className="grid grid-cols-1 lg:grid-cols-4">
                        {/* Left 3 Columns: 11 Services in 3-Column Hairline Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-3">
                          {SERVICES_DATA.map((service, idx) => {
                            const Icon = SERVICE_ICONS[service.slug] || Layers;
                            const isCurrent = pathname === `/services/${service.slug}`;
                            const isLast = idx === SERVICES_DATA.length - 1;
                            const isRightEdge = idx === 2 || idx === 5 || idx === 8 || isLast;
                            const isBottomRow = idx >= 9;
                            return (
                              <Link
                                key={service.slug}
                                to={`/services/${service.slug}`}
                                className={`group flex min-h-[112px] flex-col justify-between border-[#E2E8F0] p-4 transition-colors duration-150 ${isBottomRow ? 'border-b lg:border-b-0' : 'border-b'
                                  } ${isRightEdge ? 'lg:border-r-0' : 'sm:border-r'
                                  } ${isLast ? 'lg:col-span-2' : ''} ${isCurrent ? 'bg-[#F8FAFC]' : 'bg-white hover:bg-[#F8FAFC]'
                                  }`}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div>
                                    <Icon className="h-4.5 w-4.5 text-[#64748B] transition-colors duration-150 group-hover:text-[#34637D]" />
                                    <div
                                      className={`mt-2 text-[14px] font-semibold leading-snug transition-colors duration-150 ${isCurrent ? 'text-accent-gradient' : 'text-[#1D394B]'
                                        }`}
                                    >
                                      {service.title}
                                    </div>
                                    <div className="mt-0.5 text-[11.5px] leading-snug text-[#64748B]">
                                      {service.discipline}
                                    </div>
                                  </div>
                                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#1D394B] transition-colors duration-150 group-hover:border-[#34637D] group-hover:text-[#34637D]">
                                    <ArrowRight className="h-3.5 w-3.5" />
                                  </span>
                                </div>
                              </Link>
                            );
                          })}
                        </div>

                        {/* Right 4th Column: Full-Height Dark Brand CTA Card */}
                        <Link
                          to="/services"
                          className="group flex flex-col justify-between border-t border-[#E2E8F0] bg-gradient-to-br from-[#1D394B] via-[#274B61] to-[#132632] p-6 text-white lg:col-span-1 lg:border-l lg:border-t-0"
                        >
                          <div>
                            <div className="bg-accent-gradient h-0.5 w-10" />
                            <div className="mt-4 text-[20px] font-medium leading-snug tracking-[-0.015em] text-white">
                              Explore all {SERVICES_DATA.length} service disciplines
                            </div>
                            <p className="mt-3 text-[12px] leading-relaxed text-white/70">
                              View the complete directory of geospatial, survey, AI, and engineering services.
                            </p>
                          </div>
                          <div className="mt-8 flex h-10 w-full items-stretch overflow-hidden rounded-[4px] border border-white/15 bg-[#10212B]/90 text-xs font-medium text-white">
                            <span className="flex flex-1 items-center px-3.5">All services</span>
                            <span className="flex w-10 items-center justify-center bg-[#F8FAFC] text-[#1D394B] transition-colors duration-150 group-hover:bg-white">
                              <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </Link>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 lg:grid-cols-4">
                        {/* Left 3 Columns: 4 Products in 2x2 Hairline Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-3">
                          {SHOWCASE_PRODUCTS.map((product, idx) => {
                            const Icon = PRODUCT_ICONS[product.slug] || Globe2;
                            const isCurrent = pathname === `/products/${product.slug}`;
                            const isRightCol = idx % 2 === 1;
                            const isBottomRow = idx >= 2;
                            return (
                              <Link
                                key={product.slug}
                                to={`/products/${product.slug}`}
                                className={`group flex min-h-[150px] flex-col justify-between border-[#E2E8F0] p-6 transition-colors duration-150 ${isBottomRow ? 'border-b sm:border-b-0' : 'border-b'
                                  } ${isRightCol ? 'sm:border-r-0' : 'sm:border-r'
                                  } ${isCurrent ? 'bg-[#F8FAFC]' : 'bg-white hover:bg-[#F8FAFC]'
                                  }`}
                              >
                                <div>
                                  <Icon className="h-5 w-5 text-[#64748B] transition-colors duration-150 group-hover:text-[#34637D]" />
                                  <div
                                    className={`mt-3 text-[15px] font-semibold leading-snug transition-colors duration-150 ${isCurrent ? 'text-accent-gradient' : 'text-[#1D394B]'
                                      }`}
                                  >
                                    {product.name}
                                  </div>
                                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#64748B]">
                                    {product.category}
                                  </p>
                                </div>
                                <span className="mt-4 inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#1D394B] transition-colors duration-150 group-hover:border-[#34637D] group-hover:text-[#34637D]">
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </span>
                              </Link>
                            );
                          })}
                        </div>

                        {/* Right 4th Column: Full-Height Dark Brand CTA Card */}
                        <Link
                          to="/contact"
                          className="group flex flex-col justify-between border-t border-[#E2E8F0] bg-gradient-to-br from-[#1D394B] via-[#274B61] to-[#132632] p-6 text-white lg:col-span-1 lg:border-l lg:border-t-0"
                        >
                          <div>
                            <div className="bg-accent-gradient h-0.5 w-10" />
                            <div className="mt-4 text-[18px] font-medium leading-snug tracking-[-0.015em] text-white">
                              Need a custom spatial platform or workflow tool?
                            </div>
                            <p className="mt-2.5 text-[12px] leading-relaxed text-white/70">
                              Partner directly with our engineering team to scope, build, and deploy.
                            </p>
                          </div>
                          <div className="mt-6 flex h-10 w-full items-stretch overflow-hidden rounded-[4px] border border-white/15 bg-[#10212B]/90 text-xs font-medium text-white">
                            <span className="flex flex-1 items-center px-3.5">Talk to engineering</span>
                            <span className="flex w-10 items-center justify-center bg-[#F8FAFC] text-[#1D394B] transition-colors duration-150 group-hover:bg-white">
                              <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </Link>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Drawer — smooth accordion height + opacity transition */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.div
              key="mobile-nav-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="tc-nav-dropdown pointer-events-auto mx-4 mt-2 overflow-hidden rounded-[12px] md:mx-6 lg:hidden"
            >
              <div className="space-y-4 px-6 py-6">
                <div className="flex flex-col space-y-2">
                  {navLinks.map((item) => {
                    const active = isActive(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="inline-flex w-fit flex-col py-2 text-base font-semibold"
                      >
                        <span className={active ? 'text-accent-gradient' : 'text-[#1D394B]'}>
                          {item.label}
                        </span>
                        {active && (
                          <span className="bg-accent-gradient mt-0.5 h-[2px] w-[70%] rounded-full" />
                        )}
                      </Link>
                    );
                  })}
                  <div className="flex gap-4 border-t border-[#E2E8F0] pt-3">
                    {ABOUT_MENU_LINKS.map((sub) => (
                      <Link
                        key={sub.to}
                        to={sub.to}
                        className={`text-sm font-medium ${pathname === sub.to ? 'text-accent-gradient font-semibold' : 'text-[#475569]'
                          }`}
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="border-t border-[#E2E8F0] pt-4">
                  <div className="mb-2 font-mono text-[11px] tracking-[0.14em] text-[#64748B] uppercase">
                    Services
                  </div>
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {SERVICES_DATA.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className="py-1 text-sm text-[#475569] hover:text-[#DB8D53]"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#34637D] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D394B]"
                >
                  <span>Contact us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Blur backdrop over the rest of the page below navbar when hovering Services or Products */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed inset-x-0 bottom-0 top-[68px] z-40 bg-[#1D394B]/18 backdrop-blur-md"
          />
        )}
      </AnimatePresence>
    </>
  );
};
