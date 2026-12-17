import React from 'react';
import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';
import { RevealSection } from './RevealSection';

export const LifestyleBanner: React.FC = () => {
  const scrollToFurniture = () => {
    const el = document.querySelector('#furniture');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <RevealSection
      ariaLabelledBy="lifestyle-banner-heading"
      className="relative bg-[#292824] overflow-hidden"
    >
      <div className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-end">
        <EditorialImage
          src={GENERATED_IMAGES.lifestyleBanner}
          alt="Expansive open-plan luxury residence in golden daylight with limestone floors, oak millwork, and travertine hearth"
          fallbackTitle="Make Room for Better Living"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Measured readability scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1D1D1B]/80 via-[#1D1D1B]/40 to-[#1D1D1B]/15"
        />

        <div className="relative z-10 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
          <div className="max-w-[600px]">
            <p className="type-eyebrow text-[#D9CBB9] mb-4">ARCHITECTURAL LIVING</p>
            <h2
              id="lifestyle-banner-heading"
              className="type-section font-normal text-[#FFFFFF] mb-4"
            >
              Make Room for Better Living.
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#F7F5F0]/90 mb-8 max-w-[46ch]">
              Discover interiors that bring beauty, comfort, and purpose into everyday life.
            </p>

            <button
              type="button"
              onClick={scrollToFurniture}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#F7F5F0] text-[#1D1D1B] text-[14px] font-medium tracking-[0.03em] rounded-[3px] hover:bg-[#FFFFFF] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
            >
              <span>Explore the Collection</span>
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
