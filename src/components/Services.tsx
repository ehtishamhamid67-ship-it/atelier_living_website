import React from 'react';
import { ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/atelierData';
import { RevealSection } from './RevealSection';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const renderServiceIcon = (iconName: ServiceItem['iconName']) => {
  switch (iconName) {
    case 'compass':
      return <Compass className="w-5 h-5 text-[#292824]" strokeWidth={1.4} aria-hidden="true" />;
    case 'layers':
      return <Layers className="w-5 h-5 text-[#292824]" strokeWidth={1.4} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5 text-[#292824]" strokeWidth={1.4} aria-hidden="true" />;
  }
};

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <RevealSection
      id="services"
      ariaLabelledBy="services-heading"
      className="bg-[#F7F5F0] py-18 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-[580px]">
            <p className="type-eyebrow text-[#777968] mb-3">INTERIOR SERVICES</p>
            <h2 id="services-heading" className="type-section font-normal text-[#1D1D1B]">
              Thoughtful Design. Personal Expression.
            </h2>
          </div>
          <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#292824]/80 max-w-[42ch]">
            From the first concept to the final finishing touch, we help transform ideas into
            beautifully considered spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between bg-[#FFFFFF] border border-[#D5D0C8]/85 rounded-[4px] p-7 sm:p-8 lg:p-9 transition-colors hover:border-[#B5A797]"
            >
              <div>
                <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#D5D0C8]/70">
                  <div className="w-10 h-10 rounded-[3px] bg-[#F7F5F0] flex items-center justify-center">
                    {renderServiceIcon(service.iconName)}
                  </div>
                  <span className="font-serif text-lg text-[#777968] tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="type-subhead font-normal text-[#1D1D1B] mb-3">
                  {service.title}
                </h3>

                <p className="text-[15px] leading-[1.65] text-[#292824]/80 mb-6">
                  {service.summary}
                </p>

                <ul className="space-y-2.5 mb-8 text-[13.5px] leading-[1.5] text-[#292824]/80">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-[1px] bg-[#777968] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#D5D0C8]/60 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="group inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.03em] text-[#292824] hover:text-[#1D1D1B] py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
                >
                  <span>Learn More</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </button>
                <span className="text-[12px] text-[#777968] truncate">
                  {service.timeline.split(' ')[0]} {service.timeline.split(' ')[1]}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
};
