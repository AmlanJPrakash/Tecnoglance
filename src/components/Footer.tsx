import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import TechText from './TechText';

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://in.linkedin.com/company/tcpl-group',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/people/Tecnoglance-consulting-Pvt-Ltd-TCPL-Groups/100075682855214/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/tecnoglace_consulting/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com/home',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export const Footer: React.FC = () => {
  const [legalModal, setLegalModal] = useState<'terms' | 'privacy' | null>(null);

  return (
    <>
      <footer className="border-t border-[#E2E8F0] bg-white text-[#1D394B]">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
          <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] md:grid-cols-2 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Brand & Description */}
            <div className="px-6 py-12 md:px-10 lg:col-span-4 lg:py-16">
              <Link to="/" className="inline-flex items-center">
                <img
                  src="/assets/logo-light.png"
                  alt="Tecnoglance"
                  className="logo-light h-8 w-auto object-contain"
                />
                <img
                  src="/assets/logo-dark.png"
                  alt="Tecnoglance"
                  className="logo-dark h-8 w-auto object-contain"
                />
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#526475]">
                End-to-end data annotation, geospatial, AI, and software services from Bhubaneswar,
                India.
              </p>
              <p className="mt-4 font-mono text-[11px] tracking-[0.06em] text-[#64748B]">
                Bhubaneswar, Odisha · CIN: U72900OR2016PTC025872
              </p>
              <div className="mt-5 flex items-center gap-2.5">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#CBD5E1] bg-white text-[#1D394B] transition-colors hover:border-[#DB8D53] hover:text-[#DB8D53]"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Company */}
            <div className="px-6 py-12 md:px-10 lg:col-span-2 lg:py-16">
              <h3 className="text-sm font-bold text-[#1D394B]">Company</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#526475]">
                <li>
                  <Link to="/about" className="transition-colors hover:text-[#DB8D53]">
                    About us
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="transition-colors hover:text-[#DB8D53]">
                    Products
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="transition-colors hover:text-[#DB8D53]">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/media" className="transition-colors hover:text-[#DB8D53]">
                    Media
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="transition-colors hover:text-[#DB8D53]">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-[#DB8D53]">
                    Contact us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Key services */}
            <div className="px-6 py-12 md:px-10 lg:col-span-3 lg:py-16">
              <h3 className="text-sm font-bold text-[#1D394B]">Key services</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#526475]">
                <li>
                  <Link
                    to="/services/data-annotation"
                    className="transition-colors hover:text-[#DB8D53]"
                  >
                    Data annotation
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/lidar-services"
                    className="transition-colors hover:text-[#DB8D53]"
                  >
                    LiDAR services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/mapping-and-navigation"
                    className="transition-colors hover:text-[#DB8D53]"
                  >
                    Mapping &amp; navigation
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/telecommunications"
                    className="transition-colors hover:text-[#DB8D53]"
                  >
                    Telecommunications
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/survey"
                    className="transition-colors hover:text-[#DB8D53]"
                  >
                    Survey services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/bim"
                    className="transition-colors hover:text-[#DB8D53]"
                  >
                    BIM &amp; CAD
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/ai-product-development"
                    className="transition-colors hover:text-[#DB8D53]"
                  >
                    AI product development
                  </Link>
                </li>
                <li className="pt-1">
                  <Link
                    to="/services"
                    className="font-mono text-xs font-semibold text-[#366684] transition-colors hover:text-[#DB8D53]"
                  >
                    All services →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="px-6 py-12 md:px-10 lg:col-span-3 lg:py-16">
              <h3 className="text-sm font-bold text-[#1D394B]">Contact</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#526475]">
                <li>E-51 Infocity, Patia</li>
                <li>Bhubaneswar, Odisha 751024</li>
                <li>
                  <a href="tel:+919777213043" className="transition-colors hover:text-[#DB8D53]">
                    +91 97772 13043
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@tecnoglance.com"
                    className="transition-colors hover:text-[#DB8D53]"
                  >
                    info@tecnoglance.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E2E8F0] px-6 py-6 text-xs text-[#64748B] sm:flex-row sm:items-center md:px-10">
            <p>© Tecnoglance Consulting Pvt. Ltd. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="transition-colors hover:text-[#1D394B]"
              >
                Terms of service
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="transition-colors hover:text-[#1D394B]"
              >
                Privacy policy
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Interactive Footer Wordmark */}
        <div className="footer-wordmark-shell w-full overflow-hidden border-t border-[#E2E8F0] px-4 pb-2 pt-4 md:px-10">
          <div className="mx-auto h-[130px] max-w-[1440px] sm:h-[180px] md:h-[230px] lg:h-[260px]">
            <TechText
              text="Tecnoglance"
              fontFamily="'Inter', system-ui, sans-serif"
              fontWeight={600}
              fontSize={220}
              letterSpacing={-0.05}
              align="center"
              color="currentColor"
              accentColor="#DB8D53"
              reveal="letter"
              dashLength={4}
              dashGap={2}
              strokeWidth={1.5}
              specks={15}
              intro="none"
              introDuration={2}
              clickKick
              draggable
              selection
              labels
              guides={false}
            />
          </div>
        </div>
      </footer>

      {legalModal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-[4px] border border-[#E2E8F0] bg-white p-8 text-[#1D394B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="absolute right-5 top-5 text-[#64748B] hover:text-[#1D394B]"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-semibold text-[#DB8D53]">
              Tecnoglance Consulting Pvt. Ltd.
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold">
              {legalModal === 'terms' ? 'Terms of service' : 'Privacy policy'}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#475569]">
              {legalModal === 'terms'
                ? 'All geospatial, AI data annotation, engineering, and software services provided by Tecnoglance Consulting Pvt. Ltd. (CIN: U72900OR2016PTC025872) are governed by project-specific statements of work, confidentiality agreements, and quality assurance standards.'
                : 'Tecnoglance Consulting Pvt. Ltd. respects client data security and privacy. Information submitted via contact or career forms is used solely for project communication or recruitment evaluation at our Bhubaneswar office (E-51 Infocity, Patia).'}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
