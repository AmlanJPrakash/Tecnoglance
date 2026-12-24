import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Building2, Layers, Receipt, Sprout } from 'lucide-react';
import { SHOWCASE_PRODUCTS } from '../data/productsData';

gsap.registerPlugin(ScrollTrigger);

const PRODUCT_ICONS: Record<string, React.ReactNode> = {
  agrosense: <Sprout className="h-4 w-4" />,
  glancegis: <Layers className="h-4 w-4" />,
  medcare: <Building2 className="h-4 w-4" />,
  'commerce-gst': <Receipt className="h-4 w-4" />,
};

export const ProductsScrollShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  // phase: 0 = right-side accent line draws -> 1 = details appear -> 2 = image reveals
  const [phase, setPhase] = useState<number>(2);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const count = SHOWCASE_PRODUCTS.length;
      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${count * 85}%`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const scaled = self.progress * count;
          const idx = Math.min(count - 1, Math.floor(scaled));
          const local = scaled - idx;
          setActiveIdx((prev) => (prev !== idx ? idx : prev));
          // Sequential phase inside each product's scroll window:
          // 0.00-0.25 -> theme line draws on right edge
          // 0.25-0.55 -> product details animate in
          // 0.55-1.00 -> image reveals with gentle breathing motion
          const nextPhase = local < 0.25 ? 0 : local < 0.55 ? 1 : 2;
          setPhase((prev) => (prev !== nextPhase ? nextPhase : prev));
        },
      });
      scrollTriggerRef.current = st;

      return () => {
        scrollTriggerRef.current = null;
        st.kill();
      };
    });

    mm.add('(max-width: 1023px)', () => {
      scrollTriggerRef.current = null;
      setPhase(2);
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
    };
  }, []);

  const activeProduct = SHOWCASE_PRODUCTS[activeIdx] || SHOWCASE_PRODUCTS[0];

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
    setPhase(2);
    const st = scrollTriggerRef.current;
    if (st && window.innerWidth >= 1024) {
      const targetProgress = (idx + 0.72) / SHOWCASE_PRODUCTS.length;
      const y = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="products"
      ref={sectionRef}
      className="flex flex-col justify-center overflow-hidden border-t border-[#E2E8F0] bg-white lg:min-h-screen"
    >
      {/* Top Heading Band */}
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 md:px-12 lg:px-24 lg:py-14">
        <div className="max-w-2xl">
          <div className="bg-accent-gradient h-1 w-12" />
          <h2 className="mt-4 font-display font-semibold text-[#1D394B]">
            Run daily operations on platforms that adapt to your team.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#475569] md:text-base">
            Scroll to step through each platform — only the active product illuminates in full color.
          </p>
        </div>
      </div>

      {/* Full-Width Horizontal Divider Line */}
      <div className="border-t border-[#E2E8F0]" />

      {/* Split Scroll Showcase */}
      <div className="mx-auto w-full max-w-[1440px] border-x border-[#E2E8F0]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Stacked Products (Active in color + right theme bar, rest grayscale) */}
          <div className="divide-y divide-[#E2E8F0] border-b border-[#E2E8F0] lg:col-span-6 lg:border-b-0 lg:border-r">
            {SHOWCASE_PRODUCTS.map((product, idx) => {
              const isActive = idx === activeIdx;
              const showDetails = !isActive || phase >= 1;
              return (
                <button
                  key={product.slug}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  onMouseEnter={() => {
                    setActiveIdx(idx);
                    setPhase(2);
                  }}
                  className={`group relative flex w-full items-start gap-4 px-7 py-7 text-left transition-all duration-500 md:px-10 md:py-8 ${
                    isActive
                      ? 'bg-[#F8FAFC] opacity-100 grayscale-0'
                      : 'bg-white opacity-50 grayscale hover:opacity-80 hover:grayscale-0'
                  }`}
                >
                  {/* Step 1: Theme-color vertical accent line draws on the RIGHT edge */}
                  <motion.span
                    aria-hidden="true"
                    style={{
                      backgroundColor: product.panelBg,
                      transformOrigin: 'top center',
                    }}
                    animate={{ scaleY: isActive ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-y-0 right-0 w-[4px]"
                  />

                  <span
                    style={{ color: isActive ? product.panelBg : undefined }}
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                      isActive
                        ? 'border-current/25 bg-white'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]'
                    }`}
                  >
                    {PRODUCT_ICONS[product.slug] || <Layers className="h-4 w-4" />}
                  </span>

                  {/* Step 2: Details smoothly animate in for the active product */}
                  <motion.div
                    animate={{
                      opacity: showDetails ? 1 : 0.35,
                      x: isActive && showDetails ? 6 : 0,
                    }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="min-w-0 flex-1 pr-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display !text-[19px] font-semibold tracking-tight text-[#1D394B]">
                        {product.name}
                      </h3>
                      <span
                        className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
                          isActive ? 'text-[#1D394B]' : 'text-[#94A3B8]'
                        }`}
                      >
                        {product.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      {product.summary}
                    </p>
                  </motion.div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Theme Color Preview Panel with Breathing Motion Image */}
          <div
            style={{ backgroundColor: activeProduct.panelBg }}
            className="relative flex min-h-[420px] flex-col justify-between overflow-hidden p-8 text-white transition-colors duration-500 ease-out md:p-10 lg:col-span-6 lg:p-12"
          >
            {/* Subtle Architectural Grid Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex h-full flex-col justify-between gap-7"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-white/85 uppercase">
                    {activeProduct.brand} · 0{activeIdx + 1} / 0{SHOWCASE_PRODUCTS.length}
                  </span>

                  {/* Step 3: Image appears after line + details, with subtle breathing motion */}
                  <motion.div
                    animate={{
                      opacity: phase >= 2 ? 1 : 0.2,
                      y: phase >= 2 ? 0 : 18,
                    }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-5 overflow-hidden rounded-[8px] border border-white/20 bg-white/10 p-2 backdrop-blur-xs"
                  >
                    <motion.img
                      src={activeProduct.imageSrc}
                      alt={activeProduct.name}
                      animate={{ scale: [1, 1.032, 1] }}
                      transition={{
                        duration: 5.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="aspect-[16/10] w-full rounded-[4px] object-cover will-change-transform"
                    />
                  </motion.div>
                </div>

                {/* Stats & Link appear at phase >= 1 */}
                <motion.div
                  animate={{
                    opacity: phase >= 1 ? 1 : 0.3,
                    y: phase >= 1 ? 0 : 10,
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="grid grid-cols-2 gap-6 border-t border-white/20 pt-5">
                    {activeProduct.stats.slice(0, 2).map((stat) => (
                      <div key={stat.label}>
                        <div className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
                          {stat.value}
                        </div>
                        <p className="mt-1 text-xs leading-snug text-white/80">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  <Link
                    to={`/products/${activeProduct.slug}`}
                    className="mt-6 inline-flex items-center gap-2 rounded-[4px] bg-white px-5 py-2.5 text-sm font-semibold text-[#1D394B] transition-colors hover:bg-[#F8FAFC]"
                  >
                    <span>Explore {activeProduct.brand.toLowerCase()}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
