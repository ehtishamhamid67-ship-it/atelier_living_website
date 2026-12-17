import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/atelierData';
import { RevealSection } from './RevealSection';

export const Testimonials: React.FC = () => {
  return (
    <RevealSection
      ariaLabelledBy="testimonials-heading"
      className="bg-[#EEEAE2] py-18 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 lg:mb-14">
          <div>
            <p className="type-eyebrow text-[#777968] mb-3">CLIENT PERSPECTIVES</p>
            <h2 id="testimonials-heading" className="type-section font-normal text-[#1D1D1B]">
              Spaces That Speak for Themselves
            </h2>
          </div>
          <p className="text-[12.5px] text-[#777968] max-w-[34ch]">
            Illustrative residential reflections prepared for studio presentation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between bg-[#F7F5F0] border border-[#D5D0C8]/90 rounded-[4px] p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span
                    aria-hidden="true"
                    className="font-serif text-[2.5rem] leading-none text-[#B5A797] select-none"
                  >
                    &ldquo;
                  </span>
                  <div
                    className="flex items-center gap-1 text-[#777968]"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-current"
                        strokeWidth={1.2}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <p className="font-serif text-[1.35rem] leading-[1.45] text-[#1D1D1B] mb-8">
                  {item.quote}
                </p>
              </div>

              <footer className="pt-4 border-t border-[#D5D0C8]/75 flex items-baseline justify-between gap-3">
                <div>
                  <cite className="not-italic text-[14px] font-medium text-[#1D1D1B] block">
                    {item.author}
                  </cite>
                  <span className="text-[12.5px] text-[#777968]">{item.location}</span>
                </div>
                <span className="text-[12px] text-[#777968] text-right">{item.projectType}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </RevealSection>
  );
};
