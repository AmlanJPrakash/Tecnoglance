import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, CheckCircle2, Upload } from 'lucide-react';
import { AbstractVisual, Reveal } from '../components/AbstractPageTransition';
import { InnerPageHero } from '../components/InnerPageHero';
import { useSmoothScroll } from '../components/SmoothScrollProvider';
import { HatchBand } from '../components/HatchBand';

export const CareersPage: React.FC = () => {
  const { scrollToId } = useSmoothScroll();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [files, setFiles] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const handleApplyForRole = (role: string) => {
    setSubject(`Application for ${role}`);
    scrollToId('apply');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !subject.trim()) return;
    setSubmitted(true);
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
            <span>CAREERS</span>
          </>
        }
        title="Start your future with Tecnoglance."
        subtitle="Energetic, self-motivated, and passionate about service? We look for the right people for the right roles."
        primaryCta={{ label: 'View current openings', scrollTo: 'openings' }}
        secondaryCta={{ label: 'Apply now', scrollTo: 'apply' }}
        imageSrc="/assets/generated/careers-odisha.jpg"
        imageAlt="Tecnoglance team collaborating in Bhubaneswar"
        objectPosition="object-top"
      />

      {/* Careers Section Index Bar */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-7">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-6 md:flex-row md:items-center md:px-12 lg:px-24">
          <div className="flex items-center gap-4">
            <span className="h-6 w-1 bg-accent-gradient-v" />
            <h2 className="font-display text-lg font-bold text-[#1D394B]">Explore the page</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { num: '01', label: 'Working at Tecnoglance', target: 'working' },
              { num: '02', label: 'Current openings', target: 'openings' },
              { num: '03', label: 'Submit your application', target: 'apply' },
            ].map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => scrollToId(item.target)}
                className="inline-flex items-center gap-2 border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#1D394B] transition-colors hover:border-[#DB8D53] hover:text-[#DB8D53]"
              >
                <span className="font-mono text-xs text-[#DB8D53]">{item.num}</span>
                <span>{item.label}</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 01 / WORKING AT TECNOGLANCE + 02 / OPEN ROLES — Asymmetric 5/7 Steel-Blue Rail */}
      <section id="working" className="bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="rail-steel-depth bg-coord-grid-dark px-6 py-16 text-white md:px-12 lg:col-span-5 lg:px-14 lg:py-20">
            <Reveal>
              <div className="h-1 w-14 bg-accent-gradient" />
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight md:text-4xl">
                Grow your skills with us.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-100/90">
                Tecnoglance Consulting Pvt. Ltd. values talent and creates opportunities for trained,
                committed professionals to learn, grow, and find satisfaction in their work.
              </p>
              <div className="mt-8 border border-white/20">
                <AbstractVisual
                  motif="careers"
                  imageSrc="/assets/generated/contact-hero.jpg"
                  alt="Tecnoglance engineering campus"
                  label="INFOCITY, BHUBANESWAR"
                  className="aspect-[16/10] w-full"
                />
              </div>
            </Reveal>
          </div>

          <div id="openings" className="flex flex-col justify-center px-0 py-16 lg:col-span-7 lg:py-20">
            <Reveal className="px-6 md:px-12 lg:px-14">
              <h2 className="font-display text-3xl font-bold text-[#1D394B] md:text-4xl">
                Current openings
              </h2>
              <p className="mt-2 text-base text-[#475569]">
                Include the role title in your application subject.
              </p>
            </Reveal>

            <div className="mt-8 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
              {[
                { role: 'LiDAR Engineer', location: 'Bhubaneswar, Odisha' },
                { role: 'GIS Analyst', location: 'Bhubaneswar, Odisha' },
              ].map((item, idx) => (
                <Reveal
                  key={item.role}
                  delay={idx * 0.08}
                  className="flex flex-col justify-between gap-5 bg-[#F8FAFC] px-6 py-7 transition-colors hover:bg-white sm:flex-row sm:items-center md:px-12 lg:px-14"
                >
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#1D394B]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm text-[#64748B]">{item.location}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyForRole(item.role)}
                    className="inline-flex shrink-0 items-center gap-2 rounded-[4px] bg-[#34637D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D394B]"
                  >
                    <span>Apply</span>
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HatchBand variant="light" heightClassName="h-9 md:h-11" />

      {/* 03 / APPLY TO TECNOGLANCE — Full-Width Hairline 7/5 Split */}
      <section id="apply" className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
          <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <Reveal className="bg-white px-6 py-14 md:px-12 md:py-16 lg:col-span-7 lg:px-14">
              <div className="h-1 w-16 bg-accent-gradient" />
              <h2 className="mt-6 font-display text-3xl font-bold text-[#1D394B]">
                Submit your application
              </h2>
              <p className="mt-2 text-base text-[#475569]">
                Fill in your details and upload your latest CV.
              </p>

              {submitted ? (
                <div className="mt-8 border border-emerald-200 bg-emerald-50 p-8">
                  <div className="flex items-center gap-3 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                    <h3 className="font-display text-xl font-bold">Application received</h3>
                  </div>
                  <p className="mt-3 text-sm text-emerald-800">
                    Thank you, {fullName}. Your application for <strong>{subject}</strong> has been
                    recorded. Our HR team will contact you at {email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                      setFiles([]);
                    }}
                    className="mt-6 rounded-[4px] bg-[#34637D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D394B]"
                  >
                    Submit another application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-[#1D394B]">Full name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your name and surname"
                      className="mt-1.5 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#1D394B] focus:border-[#366684] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1D394B]">
                      Email address *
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
                    <label className="block text-sm font-medium text-[#1D394B]">Subject *</label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Enter your subject"
                      className="mt-1.5 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#1D394B] focus:border-[#366684] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1D394B]">Message</label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write a message"
                      className="mt-1.5 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#1D394B] focus:border-[#366684] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1D394B]">
                      Upload your CV
                    </label>
                    <label className="mt-1.5 flex cursor-pointer items-center justify-between border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#475569] hover:border-[#366684]">
                      <span className="flex items-center gap-2">
                        <Upload className="h-4 w-4 text-[#DB8D53]" />
                        {files.length > 0 ? files.join(', ') : 'No files selected'}
                      </span>
                      <span className="bg-[#366684] px-3 py-1 text-xs font-semibold text-white">
                        Choose files
                      </span>
                      <input
                        type="file"
                        multiple
                        className="hidden"
                        onChange={(e) =>
                          setFiles(Array.from(e.target.files || []).map((f) => f.name))
                        }
                      />
                    </label>
                    <p className="mt-1 text-xs text-[#64748B]">
                      You can select more than one file.
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-[4px] bg-[#34637D] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#1D394B]"
                    >
                      <span>Submit application</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <span className="text-xs text-[#64748B]">* Required fields</span>
                  </div>
                </form>
              )}
            </Reveal>

            <Reveal delay={0.1} className="flex flex-col justify-between bg-[#F8FAFC] lg:col-span-5">
              <div className="surface-paper-warm flex-1 px-6 py-14 md:px-10 md:py-16">
                <h3 className="font-display text-2xl font-bold text-[#1D394B]">
                  Application checklist
                </h3>
                <div className="mt-6 space-y-6">
                  {[
                    {
                      num: '01',
                      title: 'Check your contact details',
                      desc: 'Enter your full name and an email address where you can be reached.',
                    },
                    {
                      num: '02',
                      title: 'Name the role',
                      desc: 'Use the subject field to tell us which role interests you.',
                    },
                    {
                      num: '03',
                      title: 'Attach your latest CV',
                      desc: 'Use the upload field to select your CV.',
                    },
                  ].map((item) => (
                    <div key={item.num} className="border-t border-[#E2E8F0] pt-4">
                      <span className="font-mono text-xs font-bold text-[#DB8D53]">{item.num}</span>
                      <h4 className="mt-1 font-display text-base font-bold text-[#1D394B]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm text-[#475569]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#366684] px-6 py-7 text-white md:px-10">
                <div>
                  <h4 className="font-display text-lg font-bold">Questions about applying?</h4>
                  <p className="mt-1 text-sm text-slate-100/90">Get in touch with Tecnoglance.</p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex shrink-0 items-center gap-1.5 bg-[#1D394B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#1D394B]"
                >
                  <span>Contact us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
