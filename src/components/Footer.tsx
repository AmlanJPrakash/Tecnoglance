import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

export const Footer: React.FC = () => {
  const [legalModal, setLegalModal] = useState<'terms' | 'privacy' | null>(null);

  return (
    <>
      <footer className="surface-paper-warm border-t border-[#E6E2DC] text-[#1D394B] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand & Description */}
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex items-center">
                <img
                  src="/assets/tecnoglance-logo.png"
                  alt="Tecnoglance — Geospatial | Engineering | Digital Operations"
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#526475]">
                End-to-end data annotation, geospatial, AI, and software services from Bhubaneswar,
                India.
              </p>
              <p className="mt-4 font-mono text-[11px] tracking-[0.06em] text-[#64748B]">
                Bhubaneswar, Odisha · CIN: U72900OR2016PTC025872
              </p>
            </div>

            {/* Company */}
            <div className="lg:col-span-2">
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
            <div className="lg:col-span-3">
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
            <div className="lg:col-span-3">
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

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E6E2DC] pt-7 text-xs text-[#64748B] sm:flex-row sm:items-center">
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
      </footer>

      {legalModal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-[6px] border border-[#E2E8F0] bg-white p-8 text-[#1D394B] shadow-2xl"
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
            <p className="font-mono text-xs tracking-[0.14em] text-[#DB8D53] uppercase">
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
