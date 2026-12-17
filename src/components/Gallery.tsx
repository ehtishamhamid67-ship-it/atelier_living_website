import React, { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { GALLERY_FRAMES, GalleryFrame } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';
import { RevealSection } from './RevealSection';

export const Gallery: React.FC = () => {
  const [activeFrame, setActiveFrame] = useState<GalleryFrame | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveFrame(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <RevealSection
      id="gallery"
      ariaLabelledBy="gallery-heading"
      className="bg-[#FFFFFF] py-18 sm:py-24 lg:py-28 border-t border-[#D5D0C8]/60"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-[540px]">
            <p className="type-eyebrow text-[#777968] mb-3">EDITORIAL ARCHIVE</p>
            <h2 id="gallery-heading" className="type-section font-normal text-[#1D1D1B]">
              Composed Interiors in Natural Light
            </h2>
          </div>
          <p className="text-[14px] leading-[1.6] text-[#292824]/75 max-w-[38ch]">
            Select any architectural frame to view room materials and spatial proportions.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {GALLERY_FRAMES.map((frame) => (
            <figure key={frame.id} className={`group relative ${frame.layoutClass}`}>
              <button
                type="button"
                onClick={() => setActiveFrame(frame)}
                aria-label={`Inspect ${frame.title} — ${frame.room}`}
                className={`relative w-full overflow-hidden rounded-[4px] bg-[#EEEAE2] block text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#292824] ${frame.aspectClass}`}
              >
                <EditorialImage
                  src={frame.image}
                  alt={frame.alt}
                  objectPosition={frame.objectPosition}
                  fallbackTitle={frame.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1D1D1B]/70 via-[#1D1D1B]/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                />

                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-[3px] bg-[#F7F5F0]/90 text-[#1D1D1B] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Expand className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                </div>

                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[#FFFFFF]">
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#D9CBB9] mb-1">
                    {frame.room}
                  </span>
                  <span className="font-serif text-[1.25rem] sm:text-[1.4rem] font-normal leading-tight block">
                    {frame.title}
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeFrame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFrame.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#1D1D1B]/75 backdrop-blur-xs"
          onClick={() => setActiveFrame(null)}
        >
          <div
            className="relative w-full max-w-[920px] bg-[#F7F5F0] rounded-[6px] overflow-hidden border border-[#D5D0C8]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveFrame(null)}
              aria-label="Close gallery view"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-[3px] bg-[#F7F5F0]/95 text-[#1D1D1B] flex items-center justify-center hover:bg-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-[#292824]"
            >
              <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-8 bg-[#EEEAE2] aspect-[4/3] md:aspect-auto md:max-h-[75vh]">
                <EditorialImage
                  src={activeFrame.image}
                  alt={activeFrame.alt}
                  objectPosition={activeFrame.objectPosition}
                  fallbackTitle={activeFrame.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-[#F7F5F0]">
                <div>
                  <p className="type-eyebrow text-[#777968] mb-3">{activeFrame.room}</p>
                  <h3 className="type-subhead text-[#1D1D1B] mb-4">{activeFrame.title}</h3>
                  <p className="text-[15px] leading-[1.65] text-[#292824]/85">
                    {activeFrame.caption}
                  </p>
                </div>
                <p className="mt-8 pt-4 border-t border-[#D5D0C8] text-[12px] text-[#777968]">
                  Atelier Living Residential Study
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
};
