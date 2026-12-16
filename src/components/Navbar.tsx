import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { BLOG_POSTS } from '../data/blogData';
import { PRODUCTS_LIST } from '../pages/ProductsPage';
import { loadA11yState, toggleThemeMode } from './AccessibilityWidget';

type DropdownMenuKey = 'services' | 'products' | null;

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState<DropdownMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => loadA11yState().dark);
  const containerRef = useRef<HTMLDivElement>(null);

  const featuredBlog = BLOG_POSTS[0];

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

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
      { label: 'About', to: '/about' },
      { label: 'Services', to: '/services', dropdownKey: 'services' },
      { label: 'Products', to: '/products', dropdownKey: 'products' },
      { label: 'Blog', to: '/blog' },
      { label: 'Careers', to: '/careers' },
    ];

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname.startsWith(to);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
        <div
          ref={containerRef}
          className="relative mx-auto flex h-[84px] max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-24"
          onMouseLeave={() => setOpenMenu(null)}
        >
          {/* Brand Logo */}
          <Link to="/" className="group flex items-center focus:outline-none">
            <img
              src="/assets/tecnoglance-logo.png"
              alt="Tecnoglance — Geospatial | Engineering | Digital Operations"
              className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] md:h-10"
            />
          </Link>

          {/* Primary Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((item) => {
              const active = isActive(item.to);
              const isMenuOpen = item.dropdownKey && openMenu === item.dropdownKey;

              if (item.dropdownKey) {
                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => setOpenMenu(item.dropdownKey!)}
                  >
                    <div className="flex items-center gap-1 py-6">
                      <Link
                        to={item.to}
                        className={`text-sm font-medium transition-colors ${active ? 'text-[#1D394B]' : 'text-[#475569] hover:text-[#366684]'
                          }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu((prev) =>
                            prev === item.dropdownKey ? null : item.dropdownKey!
                          )
                        }
                        aria-label={`Toggle ${item.label} menu`}
                        aria-expanded={Boolean(isMenuOpen)}
                        className="text-[#475569] transition-transform duration-200 hover:text-[#366684]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${isMenuOpen ? 'rotate-180 text-[#DB8D53]' : ''
                            }`}
                        />
                      </button>
                    </div>
                    {active && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute bottom-5 left-0 h-[2px] w-4 bg-[#DB8D53]"
                      />
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onMouseEnter={() => setOpenMenu(null)}
                  className={`relative py-6 text-sm font-medium transition-colors ${active ? 'text-[#1D394B]' : 'text-[#475569] hover:text-[#366684]'
                    }`}
                >
                  {item.label}
                  {active && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute bottom-5 left-0 h-[2px] w-4 bg-[#DB8D53]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Theme Toggle + Contact CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsDark(toggleThemeMode())}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#1D394B] transition-colors hover:border-[#DB8D53] hover:text-[#DB8D53]"
            >
              {isDark ? <Sun className="h-4 w-4 text-[#DB8D53]" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              to="/contact"
              className="hidden items-center gap-2 rounded-[4px] bg-[#366684] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#DB8D53] sm:inline-flex"
            >
              <span>Contact us</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#E2E8F0] text-[#1D394B] lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Spacious Full-Span Mega Dropdown (Services / Products + Blog Engagement Card) */}
          <AnimatePresence>
            {openMenu && (
              <motion.div
                key={openMenu}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
                className="absolute left-1/2 top-full z-50 w-[min(960px,94vw)] -translate-x-1/2 rounded-[6px] border border-[#CBD5E1]/80 bg-white p-7 shadow-[0_24px_54px_-12px_rgba(29,57,75,0.22)]"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Left 8 Cols: Services or Products */}
                  <div className="lg:col-span-8">
                    <div className="mb-5 flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                      <span className="font-mono text-[11px] tracking-[0.14em] text-[#64748B] uppercase">
                        {openMenu === 'services'
                          ? `All ${SERVICES_DATA.length} Service Disciplines`
                          : 'Software & Spatial Platforms'}
                      </span>
                      <Link
                        to={openMenu === 'services' ? '/services' : '/products'}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#DB8D53] hover:underline"
                      >
                        {openMenu === 'services' ? 'Service Directory' : 'All Products'}{' '}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    {openMenu === 'services' ? (
                      <div className="grid grid-cols-2 gap-x-5 gap-y-2.5">
                        {SERVICES_DATA.map((service) => (
                          <Link
                            key={service.slug}
                            to={`/services/${service.slug}`}
                            className={`group flex items-start justify-between rounded-[4px] p-3 transition-colors hover:bg-[#F2F6F9] ${pathname === `/services/${service.slug}`
                              ? 'bg-[#FBF5EF] text-[#DB8D53]'
                              : 'text-[#1D394B]'
                              }`}
                          >
                            <div>
                              <div className="text-sm font-semibold group-hover:text-[#DB8D53]">
                                {service.title}
                              </div>
                              <div className="mt-0.5 text-[11px] text-[#64748B]">
                                {service.discipline}
                              </div>
                            </div>
                            <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#DB8D53]" />
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-4">
                        {PRODUCTS_LIST.map((product) => (
                          <Link
                            key={product.id}
                            to={`/products#${product.id}`}
                            className="group flex items-center gap-3.5 rounded-[4px] border border-[#E2E8F0] bg-[#F8FAFC] p-3 transition-all hover:border-[#366684]/50 hover:bg-white hover:shadow-sm"
                          >
                            <img
                              src={product.imageSrc}
                              alt={product.title}
                              className="h-14 w-20 shrink-0 rounded-[4px] border border-[#E2E8F0] object-cover"
                            />
                            <div className="min-w-0">
                              <div className="truncate text-sm font-semibold text-[#1D394B] group-hover:text-[#366684]">
                                {product.title}
                              </div>
                              <div className="mt-0.5 font-mono text-[10px] text-[#DB8D53] uppercase">
                                {product.category}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right 4 Cols: Featured Blog Post for Engagement */}
                  <div className="border-t border-[#E2E8F0] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-[11px] tracking-[0.14em] text-[#64748B] uppercase">
                        Latest from Blog
                      </span>
                      <Link
                        to="/blog"
                        className="text-xs font-semibold text-[#366684] hover:text-[#DB8D53]"
                      >
                        All posts →
                      </Link>
                    </div>
                    <Link
                      to="/blog"
                      className="group block overflow-hidden rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] transition-all hover:border-[#366684]/50 hover:bg-white hover:shadow-md"
                    >
                      <div className="overflow-hidden border-b border-[#E2E8F0] bg-white">
                        <img
                          src={encodeURI(featuredBlog.imageSrc)}
                          alt={featuredBlog.title}
                          className="aspect-[16/10] w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-4">
                        <span className="font-mono text-[10px] text-[#DB8D53] uppercase">
                          {featuredBlog.category} · {featuredBlog.date}
                        </span>
                        <h4 className="mt-1.5 font-display text-sm font-bold leading-snug text-[#1D394B] group-hover:text-[#366684]">
                          {featuredBlog.title}
                        </h4>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#366684] group-hover:text-[#DB8D53]">
                          Read article <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[#E2E8F0] bg-white lg:hidden"
            >
              <div className="space-y-4 px-6 py-6">
                <div className="flex flex-col space-y-2">
                  {navLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`py-2 text-base font-semibold ${isActive(item.to) ? 'text-[#DB8D53]' : 'text-[#1D394B]'
                        }`}
                    >
                      {item.label}
                    </Link>
                  ))}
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#366684] px-5 py-3 text-sm font-medium text-white"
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
            className="pointer-events-none fixed inset-x-0 bottom-0 top-[85px] z-40 bg-[#1D394B]/20 backdrop-blur-md"
          />
        )}
      </AnimatePresence>
    </>
  );
};
