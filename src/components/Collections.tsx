import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';
import { RevealSection } from './RevealSection';

interface CollectionsProps {
  activeCollectionFilter: string;
  onSelectCollection: (collectionId: string) => void;
}

export const Collections: React.FC<CollectionsProps> = ({
  activeCollectionFilter,
  onSelectCollection,
}) => {
  return (
    <RevealSection
      id="collections"
      ariaLabelledBy="collections-heading"
      className="bg-[#FFFFFF] py-16 sm:py-22 lg:py-28"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-[580px]">
            <p className="type-eyebrow text-[#777968] mb-3">CURATED ENVIRONMENTS</p>
            <h2 id="collections-heading" className="type-section font-normal text-[#1D1D1B]">
              Designed Around Beautiful Living
            </h2>
          </div>
          <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#292824]/80 max-w-[40ch]">
            Explore carefully curated pieces that bring warmth, character, and balance to every
            room.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {COLLECTIONS.map((collection) => {
            const isSelected = activeCollectionFilter === collection.id;
            return (
              <article key={collection.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectCollection(collection.id)}
                  aria-label={`Explore ${collection.title} collection`}
                  className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#292824] rounded-[4px]"
                >
                  <div className="overflow-hidden rounded-[4px] bg-[#EEEAE2] aspect-[4/3] mb-5">
                    <EditorialImage
                      src={collection.image}
                      alt={collection.alt}
                      fallbackTitle={collection.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </button>

                <div className="flex items-baseline justify-between gap-4 mb-1.5">
                  <h3 className="type-subhead font-normal text-[#1D1D1B]">
                    {collection.title}
                  </h3>
                  <span className="text-[12px] text-[#777968] tabular-nums whitespace-nowrap">
                    {collection.pieceCount}
                  </span>
                </div>

                <p className="text-[15px] leading-[1.55] text-[#292824]/75 mb-4">
                  {collection.subtitle}
                </p>

                <div className="mt-auto pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectCollection(collection.id)}
                    className={`group/btn inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.04em] transition-colors py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#292824] ${
                      isSelected
                        ? 'text-[#1D1D1B] underline underline-offset-4'
                        : 'text-[#292824] hover:text-[#1D1D1B]'
                    }`}
                  >
                    <span>Explore Collection</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
};
