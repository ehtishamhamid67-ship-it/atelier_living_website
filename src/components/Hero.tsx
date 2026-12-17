import React from 'react';
import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="bg-[#F7F5F0] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-center py-2 lg:py-6">
            <p className="type-eyebrow text-[#777968] mb-5 animate-hero-1">
              THE ART OF CONSIDERED LIVING
            </p>

            <h1
              id="hero-heading"
              className="type-hero font-normal text-[#1D1D1B] mb-6 animate-hero-2"
            >
              Spaces That Feel Like Home. Designed to Inspire.
            </h1>

            <p className="text-[15px] sm:text-[17px] leading-[1.65] text-[#292824]/85 max-w-[48ch] mb-8 animate-hero-3">
              Discover thoughtfully curated interiors, timeless furniture, and beautifully balanced
              spaces designed to bring everyday living to a new level of comfort and elegance.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 animate-hero-3">
              <button
                type="button"
                onClick={() => scrollTo('#collections')}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#292824] text-[#FFFFFF] text-[14px] font-medium tracking-[0.03em] rounded-[3px] hover:bg-[#1D1D1B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
              >
                <span>Explore Our Collection</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#philosophy')}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-transparent border border-[#292824]/70 text-[#292824] text-[14px] font-medium tracking-[0.03em] rounded-[3px] hover:bg-[#EEEAE2] hover:border-[#292824] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824]"
              >
                Discover Our Philosophy
              </button>
            </div>

            <p className="mt-7 text-[13px] tracking-[0.06em] text-[#777968] animate-hero-3">
              Thoughtful design. Timeless living.
            </p>
          </div>

          {/* Right Architectural Photography Column */}
          <div className="lg:col-span-7 flex flex-col justify-center animate-hero-4">
            <div className="relative overflow-hidden rounded-[6px] bg-[#EEEAE2] aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[520px]">
              <EditorialImage
                src={GENERATED_IMAGES.heroLiving}
                alt="Sunlit contemporary living room with warm ivory boucle sectional sofa, sculpted oak and travertine coffee table, and sheer linen curtains"
                loading="eager"
                fallbackTitle="01 / The Living Collection"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1D1D1B]/65 via-[#1D1D1B]/25 to-transparent"
              />
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-10">
                <span className="text-[11px] sm:text-xs font-medium tracking-[0.18em] uppercase text-[#FFFFFF] drop-shadow-sm">
                  01 / THE LIVING COLLECTION
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
