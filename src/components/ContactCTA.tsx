import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RevealSection } from './RevealSection';

interface ContactCTAProps {
  onOpenConsultation: (defaultService?: string) => void;
  onOpenContact: () => void;
}

export const ContactCTA: React.FC<ContactCTAProps> = ({
  onOpenConsultation,
  onOpenContact,
}) => {
  return (
    <RevealSection
      id="consultation"
      ariaLabelledBy="cta-heading"
      className="bg-[#D9CBB9]/65 border-t border-[#D5D0C8] py-18 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="type-eyebrow text-[#292824]/70 mb-4">PRIVATE DESIGN STUDIO</p>
            <h2 id="cta-heading" className="type-section font-normal text-[#1D1D1B] mb-5">
              Let&apos;s Create a Space That Feels Like You.
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#292824]/85 max-w-[52ch] mb-8">
              Whether you&apos;re refreshing a single room or reimagining your entire home, our
              design team is ready to help bring your vision to life.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenConsultation('Interior Consultation')}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#292824] text-[#FFFFFF] text-[14px] font-medium tracking-[0.03em] rounded-[3px] hover:bg-[#1D1D1B] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
              >
                <span>Book Your Consultation</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-transparent border border-[#292824] text-[#1D1D1B] text-[14px] font-medium tracking-[0.03em] rounded-[3px] hover:bg-[#F7F5F0]/60 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
              >
                Get in Touch
              </button>
            </div>
          </div>

          {/* Subtle architectural floorplan & material study visual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[420px] bg-[#F7F5F0] border border-[#B5A797]/60 rounded-[4px] p-6 sm:p-8">
              <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.16em] text-[#777968] pb-3 mb-5 border-b border-[#D5D0C8]">
                <span>Studio Study No. 04</span>
                <span>Scale 1:50</span>
              </div>
              <svg
                viewBox="0 0 320 190"
                className="w-full h-auto"
                fill="none"
                aria-hidden="true"
              >
                {/* Architectural floorplan outline */}
                <rect x="20" y="18" width="280" height="154" stroke="#292824" strokeWidth="1.4" />
                <line x1="138" y1="18" x2="138" y2="112" stroke="#292824" strokeWidth="1.2" />
                <line x1="20" y1="112" x2="96" y2="112" stroke="#292824" strokeWidth="1.2" />
                {/* Door swing arc */}
                <path d="M96 112C118 112 138 94 138 72" stroke="#777968" strokeWidth="1" strokeDasharray="3 3" />
                {/* Lounge sectional & coffee table plan */}
                <rect x="164" y="42" width="112" height="36" rx="2" fill="#EEEAE2" stroke="#292824" strokeWidth="1.1" />
                <rect x="236" y="78" width="40" height="38" rx="2" fill="#EEEAE2" stroke="#292824" strokeWidth="1.1" />
                <rect x="178" y="92" width="44" height="24" rx="8" fill="#D9CBB9" stroke="#292824" strokeWidth="1.1" />
                {/* Dining table & chairs plan */}
                <rect x="44" y="40" width="68" height="44" rx="2" fill="#EEEAE2" stroke="#292824" strokeWidth="1.1" />
                <circle cx="58" cy="34" r="4" stroke="#292824" strokeWidth="1" />
                <circle cx="78" cy="34" r="4" stroke="#292824" strokeWidth="1" />
                <circle cx="98" cy="34" r="4" stroke="#292824" strokeWidth="1" />
                <circle cx="58" cy="90" r="4" stroke="#292824" strokeWidth="1" />
                <circle cx="78" cy="90" r="4" stroke="#292824" strokeWidth="1" />
                <circle cx="98" cy="90" r="4" stroke="#292824" strokeWidth="1" />
              </svg>
              <div className="flex items-center justify-between pt-3 mt-4 border-t border-[#D5D0C8] text-[11px] text-[#777968]">
                <span>Spatial Proportion &amp; Circulation</span>
                <span>Atelier Living</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
};
