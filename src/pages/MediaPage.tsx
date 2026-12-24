import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { InnerPageHero } from '../components/InnerPageHero';
import { ContactBanner } from '../components/ContactBanner';
import AnimatedContent from '../components/AnimatedContent';

interface MediaItem {
  id: number;
  src: string;
  alt: string;
  spanClass: string;
  aspectClass: string;
  offsetClass?: string;
}

const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 1,
    src: '/assets/media/media-01.jpg',
    alt: 'Tecnoglance studio moment 01',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 2,
    src: '/assets/media/media-02.jpg',
    alt: 'Tecnoglance studio moment 02',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/5]',
    offsetClass: 'md:mt-14',
  },
  {
    id: 3,
    src: '/assets/media/media-03.jpg',
    alt: 'Tecnoglance workspace moment 03',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 4,
    src: '/assets/media/media-04.jpg',
    alt: 'Tecnoglance team highlight 04',
    spanClass: 'md:col-span-8',
    aspectClass: 'aspect-[16/9]',
    offsetClass: 'md:-mt-8',
  },
  {
    id: 5,
    src: '/assets/media/media-05.jpg',
    alt: 'Tecnoglance studio moment 05',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-square',
  },
  {
    id: 6,
    src: '/assets/media/media-06.jpg',
    alt: 'Tecnoglance studio moment 06',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
    offsetClass: 'md:mt-12',
  },
  {
    id: 7,
    src: '/assets/media/media-07.jpg',
    alt: 'Tecnoglance office culture 07',
    spanClass: 'md:col-span-8',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 8,
    src: '/assets/media/media-08.jpg',
    alt: 'Tecnoglance media highlight 08',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/5]',
    offsetClass: 'md:mt-10',
  },
  {
    id: 9,
    src: '/assets/media/media-09.jpg',
    alt: 'Tecnoglance workspace space 09',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 10,
    src: '/assets/media/media-10.jpg',
    alt: 'Tecnoglance media highlight 10',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-square',
    offsetClass: 'md:mt-16',
  },
  {
    id: 11,
    src: '/assets/media/media-11.jpg',
    alt: 'Tecnoglance media highlight 11',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/5]',
    offsetClass: 'md:mt-6',
  },
  {
    id: 12,
    src: '/assets/media/media-12.jpg',
    alt: 'Tecnoglance media highlight 12',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 13,
    src: '/assets/media/media-13.jpg',
    alt: 'Tecnoglance media highlight 13',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3]',
    offsetClass: 'md:mt-12',
  },
];

export const MediaPage: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % MEDIA_ITEMS.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + MEDIA_ITEMS.length) % MEDIA_ITEMS.length
        );
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? MEDIA_ITEMS[selectedIndex] : null;

  return (
    <div className="bg-white">
      <InnerPageHero
        title="Life, spaces & moments."
        subtitle="A visual look inside our studio, team culture, workspaces, and everyday moments at Tecnoglance."
        primaryCta={{ label: 'Explore gallery', scrollTo: 'media-gallery' }}
        secondaryCta={{ label: 'About our team', to: '/about' }}
        imageSrc="/assets/media/media-01.jpg"
        imageAlt="Tecnoglance studio media showcase"
      />

      <section id="media-gallery" className="border-t border-[#E2E8F0] bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16 xl:px-24">
          <AnimatedContent distance={30} duration={0.75} className="mb-14 max-w-2xl">
            <div className="bg-accent-gradient h-1 w-14" />
            <h2 className="mt-5 font-display font-semibold text-[#1D394B]">
              Asymmetrical studio gallery.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Snapshots curated from our workspace in Bhubaneswar and visual inspiration across the
              organization. Click any photo to view it full screen.
            </p>
          </AnimatedContent>

          {/* Asymmetrical 12-Column Gallery with Scroll Reveal Choreography */}
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-8">
            {MEDIA_ITEMS.map((item, idx) => (
              <div key={item.id} className={`${item.spanClass} ${item.offsetClass || ''}`}>
                <AnimatedContent
                  distance={48}
                  direction={idx % 3 === 1 ? 'horizontal' : 'vertical'}
                  reverse={idx % 2 === 1}
                  scale={0.95}
                  blur={2}
                  duration={0.85}
                  delay={(idx % 3) * 0.08}
                  threshold={0.12}
                  ease="power3.out"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`View ${item.alt}`}
                    className="group relative block w-full overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] text-left transition-colors hover:border-[#34637D]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34637D]"
                  >
                    <div className={`w-full overflow-hidden ${item.aspectClass}`}>
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </button>
                </AnimatedContent>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner
        heading="Want to build with our team?"
        subheading="Explore open opportunities in Bhubaneswar or start a conversation with us."
        buttonText="Get in touch"
      />

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0F172A]/90 p-4 backdrop-blur-md md:p-10"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close viewer"
              className="absolute right-5 top-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex - 1 + MEDIA_ITEMS.length) % MEDIA_ITEMS.length);
              }}
              aria-label="Previous photo"
              className="absolute left-4 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[4px] bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 md:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.img
              key={activeItem.src}
              src={activeItem.src}
              alt={activeItem.alt}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[84vh] max-w-[90vw] rounded-[8px] object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex + 1) % MEDIA_ITEMS.length);
              }}
              aria-label="Next photo"
              className="absolute right-4 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[4px] bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 md:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/12 px-4 py-1.5 font-mono text-xs text-white/90 backdrop-blur-sm">
              {selectedIndex + 1} / {MEDIA_ITEMS.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
