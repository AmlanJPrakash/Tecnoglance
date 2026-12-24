import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, CheckCircle2, MapPin, Phone, Mail, Globe } from 'lucide-react';
import { AbstractVisual, Reveal } from '../components/AbstractPageTransition';
import { CoordinatePulseCrosshair } from '../components/SubtleAbstractMotifs';
import { InnerPageHero } from '../components/InnerPageHero';
import { useSmoothScroll } from '../components/SmoothScrollProvider';
import { HatchBand } from '../components/HatchBand';

export const ContactPage: React.FC = () => {
  const { scrollToId } = useSmoothScroll();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSent(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMobile('');
    setMessage('');
    setSent(false);
  };

  return (
    <div className="bg-[#F8FAFC]">
      <InnerPageHero
        breadcrumb={
          <>
            <Link to="/" className="hover:text-[#DB8D53]">
              HOME
            </Link>
            <span>/</span>
            <span>CONTACT</span>
          </>
        }
        title="Contact us"
        subtitle="Tell us what you’re working on. With 10+ years of GIS, CAD, and software experience, we can help you find the right next step."
        primaryCta={{ label: 'Send an enquiry', scrollTo: 'enquiries' }}
        imageSrc="/assets/generated/contact-hero.jpg"
        imageAlt="Tecnoglance Head Office Campus, Bhubaneswar"
        imageLabel="HEAD OFFICE / BHUBANESWAR, ODISHA"
      />

      {/* Contact Options Bar */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-7">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-6 md:flex-row md:items-center md:px-12 lg:px-24">
          <div className="flex items-center gap-4">
            <span className="h-6 w-1 bg-accent-gradient-v" />
            <h2 className="font-display text-lg font-bold text-[#1D394B]">How can we help?</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { tag: '01 / ENQUIRIES', label: 'Send a message', target: 'enquiries' },
              { tag: '02 / DIRECT CONTACT', label: 'Call or email', target: 'direct' },
              { tag: '03 / HEAD OFFICE', label: 'Find our office', target: 'office' },
            ].map((opt) => (
              <button
                key={opt.target}
                type="button"
                onClick={() => scrollToId(opt.target)}
                className="inline-flex items-center gap-2 border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#1D394B] transition-colors hover:border-[#DB8D53] hover:text-[#DB8D53]"
              >
                <span className="font-mono text-xs text-[#DB8D53]">{opt.tag}</span>
                <span>{opt.label}</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form + Steel-Blue Direct Contact Rail — Full-Width Hairline 7/5 Split */}
      <section id="enquiries" className="border-t border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
          <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* 01 / PROJECT & SERVICE ENQUIRIES */}
            <Reveal className="bg-white px-6 py-14 md:px-12 md:py-16 lg:col-span-7 lg:px-14">
              <div className="h-1 w-16 bg-accent-gradient" />
              <h2 className="mt-6 font-display text-3xl font-bold text-[#1D394B]">
                Send us a message
              </h2>
              <p className="mt-2 text-base text-[#475569]">
                Tell us about your project or ask a question about our services.
              </p>

              {sent ? (
                <div className="mt-8 border border-emerald-200 bg-emerald-50 p-8">
                  <div className="flex items-center gap-3 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                    <h3 className="font-display text-xl font-bold">Message sent</h3>
                  </div>
                  <p className="mt-3 text-sm text-emerald-800">
                    Thank you, {name}. Our team in Bhubaneswar will respond to {email} shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 rounded-[4px] bg-[#34637D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D394B]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-[#1D394B]">Full name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-1.5 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#1D394B] focus:border-[#366684] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-[#1D394B]">
                        Email address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="mt-1.5 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#1D394B] focus:border-[#366684] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1D394B]">
                        Mobile number
                      </label>
                      <input
                        type="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="Enter your mobile number"
                        className="mt-1.5 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#1D394B] focus:border-[#366684] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1D394B]">Message</label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help?"
                      className="mt-1.5 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#1D394B] focus:border-[#366684] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-[4px] bg-[#34637D] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#1D394B]"
                    >
                      <span>Send message</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-[4px] border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#1D394B] hover:border-[#366684]"
                    >
                      Reset
                    </button>
                  </div>
                </form>
              )}
            </Reveal>

            {/* 02 / DIRECT CONTACT — Full-Height Steel-Blue Editorial Rail */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <div id="direct" className="rail-steel-depth bg-coord-grid-dark relative flex h-full flex-col justify-center px-6 py-14 text-white md:px-10 md:py-16 lg:px-12">
                <CoordinatePulseCrosshair className="absolute right-6 top-6 h-10 w-10 opacity-75" />
                <div className="h-1 w-14 bg-accent-gradient" />
                <h2 className="mt-6 font-display text-2xl font-bold">Call or email us</h2>
                <p className="mt-2 text-sm text-slate-100/90">
                  Prefer to reach out directly? Our team typically replies within one business day
                  (Monday – Saturday, 9:30 AM – 6:30 PM IST).
                </p>

                <div className="mt-8 space-y-6">
                  <div className="border-t border-white/20 pt-5">
                    <p className="flex items-center gap-2 font-mono text-xs text-slate-200">
                      <Phone className="h-3.5 w-3.5 text-[#DB8D53]" /> PHONE
                    </p>
                    <a
                      href="tel:+919777213043"
                      className="mt-1 block font-display text-lg font-bold text-white hover:text-[#DB8D53]"
                    >
                      +91 97772 13043
                    </a>
                    <span className="text-xs text-slate-200">Mobile</span>
                    <a
                      href="tel:+916742361305"
                      className="mt-3 block font-display text-lg font-bold text-white hover:text-[#DB8D53]"
                    >
                      +91 674 236 1305
                    </a>
                    <span className="text-xs text-slate-200">Landline</span>
                  </div>

                  <div className="border-t border-white/20 pt-5">
                    <p className="flex items-center gap-2 font-mono text-xs text-slate-200">
                      <Mail className="h-3.5 w-3.5 text-[#DB8D53]" /> EMAIL
                    </p>
                    <a
                      href="mailto:info@tecnoglance.com"
                      className="mt-1 block font-display text-lg font-bold text-white hover:text-[#DB8D53]"
                    >
                      info@tecnoglance.com
                    </a>
                  </div>

                  <div className="border-t border-white/20 pt-5">
                    <p className="flex items-center gap-2 font-mono text-xs text-slate-200">
                      <Globe className="h-3.5 w-3.5 text-[#DB8D53]" /> WEBSITE
                    </p>
                    <span className="mt-1 block font-display text-lg font-bold text-white">
                      www.tecnoglance.com
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <HatchBand variant="light" heightClassName="h-9 md:h-11" />

      {/* 03 / HEAD OFFICE — Asymmetric Overlapping Map + Card */}
      <section id="office" className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="relative lg:col-span-8">
              <AbstractVisual
                motif="mapping"
                imageSrc="/assets/Contact/OpenStreetMap view of Infocity and Patia.png"
                alt="OpenStreetMap view of Infocity and Patia, Bhubaneswar"
                label="AREA MAP / INFOCITY, PATIA"
                className="aspect-[16/10] w-full shadow-md"
              />
            </Reveal>

            <Reveal
              delay={0.1}
              className="card-static relative z-10 p-8 shadow-[0_20px_48px_-14px_rgba(29,57,75,0.16)] md:p-10 lg:col-span-5 lg:-ml-16"
            >
              <div className="h-1 w-16 bg-accent-gradient" />
              <h2 className="mt-5 font-display text-3xl font-bold text-[#1D394B]">
                Find us in Bhubaneswar
              </h2>
              <p className="mt-4 font-semibold text-[#1D394B]">Tecnoglance Consulting Pvt. Ltd.</p>
              <p className="mt-1 flex items-start gap-2 text-sm text-[#475569]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DB8D53]" />
                <span>E-51 Infocity, Patia Bhubaneswar, Odisha 751024 India</span>
              </p>

              <div className="mt-6 border-t border-[#E2E8F0] pt-6">
                <h3 className="font-display text-lg font-bold text-[#1D394B]">
                  Visiting the office?
                </h3>
                <p className="mt-1 text-sm text-[#475569]">E-51 Infocity, Patia, Bhubaneswar</p>
                <a
                  href="https://maps.google.com/?q=E-51+Infocity+Patia+Bhubaneswar+Odisha+751024"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-[4px] bg-[#34637D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D394B]"
                >
                  <span>Get directions</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
