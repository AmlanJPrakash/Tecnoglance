import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './AbstractPageTransition';
import { HatchBand } from './HatchBand';

interface ContactBannerProps {
  heading?: string;
  subheading?: string;
  buttonText?: string;
}

export const ContactBanner: React.FC<ContactBannerProps> = ({
  heading = 'Have a project in mind?',
  subheading = 'Tell us what you need. We’ll help you find the right approach.',
  buttonText = 'Start a conversation',
}) => {
  return (
    <section className="relative bg-white">
      <HatchBand variant="light" heightClassName="h-9 md:h-11" />
      <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0] px-6 md:px-12 lg:px-16">
        <div className="h-[5px] w-20 bg-accent-gradient" />
        <Reveal className="flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center md:py-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#1D394B] md:text-5xl">
              {heading}
            </h2>
            <p className="mt-3 text-base text-[#475569] md:text-lg">{subheading}</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-[4px] bg-[#34637D] px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-[#1D394B]"
          >
            <span>{buttonText}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};
