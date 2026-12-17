import React from 'react';
import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';
import { RevealSection } from './RevealSection';

export const Philosophy: React.FC = () => {
  const scrollToServices = () => {
    const el = document.querySelector('#services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <RevealSection
      id="philosophy"
      ariaLabelledBy="philosophy-heading"
      className="bg-[#EEEAE2] py-18 sm:py-24 lg:py-32"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Portrait Interior Feature */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[6px] bg-[#D9CBB9] aspect-[3/4] max-w-[560px] mx-auto lg:mx-0">
              <EditorialImage
                src={GENERATED_IMAGES.editorialPhilosophy}
                alt="Architectural interior nook featuring a carved limestone bench, raw linen curtains, oak wall paneling, and ceramic vessel"
                fallbackTitle="Our Design Philosophy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Editorial Prose */}
          <div className="lg:col-span-6 lg:pl-6 max-w-[540px]">
            <p className="type-eyebrow text-[#777968] mb-4">OUR DESIGN PHILOSOPHY</p>

            <h2
              id="philosophy-heading"
              className="type-section font-normal text-[#1D1D1B] mb-6"
            >
              Beauty Lives in the Details.
            </h2>

            <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#292824]/85 mb-6">
              We believe the most beautiful interiors are not simply decorated. They are
              thoughtfully composed. Every material, texture, proportion, and detail contributes to
              a space that feels naturally balanced and uniquely personal.
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#777968] pb-8 mb-8 border-b border-[#D5D0C8]">
              <span>Quarter-Sawn Oak</span>
              <span aria-hidden="true">·</span>
              <span>Honed Limestone</span>
              <span aria-hidden="true">·</span>
              <span>Unbleached Belgian Linen</span>
            </div>

            <button
              type="button"
              onClick={scrollToServices}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#292824] text-[#FFFFFF] text-[14px] font-medium tracking-[0.03em] rounded-[3px] hover:bg-[#1D1D1B] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
            >
              <span>Discover Our Approach</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </RevealSection>
  );
};
