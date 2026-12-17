import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, ProductItem } from '../data/atelierData';
import { FurnitureIllustration } from './FurnitureIllustration';
import { RevealSection } from './RevealSection';

interface ProductsProps {
  activeCollectionFilter: string;
  onFilterChange: (filter: string) => void;
  onOpenProduct: (product: ProductItem, finishIndex: number) => void;
}

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Pieces' },
  { id: 'living-room', label: 'Living Room' },
  { id: 'dining-living', label: 'Dining & Living' },
];

export const Products: React.FC<ProductsProps> = ({
  activeCollectionFilter,
  onFilterChange,
  onOpenProduct,
}) => {
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, number>>({});

  const visibleProducts =
    activeCollectionFilter === 'all' || activeCollectionFilter === 'bedroom'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.collectionId === activeCollectionFilter);

  const getFinishIndex = (productId: string) => selectedFinishes[productId] ?? 0;

  return (
    <RevealSection
      id="furniture"
      ariaLabelledBy="furniture-heading"
      className="bg-[#FFFFFF] py-18 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Interactive Segmented Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-[580px]">
            <p className="type-eyebrow text-[#777968] mb-3">SIGNATURE FURNITURE</p>
            <h2 id="furniture-heading" className="type-section font-normal text-[#1D1D1B] mb-3">
              Pieces Worth Living With
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#292824]/80">
              Explore timeless furniture and carefully selected objects that bring lasting
              character to your home.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter signature pieces"
            className="inline-flex items-center gap-1 p-1 bg-[#F7F5F0] border border-[#D5D0C8] rounded-[4px] self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive =
                activeCollectionFilter === option.id ||
                (option.id === 'all' && activeCollectionFilter === 'bedroom');
              return (
                <button
                  key={option.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onFilterChange(option.id)}
                  className={`px-3.5 py-2 text-[12px] font-medium tracking-[0.04em] rounded-[3px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#292824] ${
                    isActive
                      ? 'bg-[#292824] text-[#FFFFFF]'
                      : 'text-[#292824]/80 hover:text-[#1D1D1B]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-8">
          {visibleProducts.map((product) => {
            const finishIdx = getFinishIndex(product.id);
            const activeFinish = product.finishes[finishIdx];

            return (
              <article
                key={product.id}
                className="group flex flex-col bg-[#FFFFFF] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onOpenProduct(product, finishIdx)}
                  aria-label={`View details for ${product.name}`}
                  className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#292824] rounded-[4px]"
                >
                  <div className="aspect-[4/3] rounded-[4px] overflow-hidden border border-[#D5D0C8]/75 mb-4">
                    <FurnitureIllustration
                      type={product.illustrationType}
                      primaryHex={activeFinish.hex}
                      secondaryHex={activeFinish.secondaryHex}
                      dimensions={product.dimensions}
                    />
                  </div>
                </button>

                {/* Clean unboxed category + finish swatches row */}
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#777968]">
                    {product.category}
                  </span>

                  <div className="flex items-center gap-1.5" role="group" aria-label={`Finishes for ${product.name}`}>
                    {product.finishes.map((finish, idx) => (
                      <button
                        key={finish.name}
                        type="button"
                        onClick={() =>
                          setSelectedFinishes((prev) => ({ ...prev, [product.id]: idx }))
                        }
                        title={finish.name}
                        aria-label={`Select ${finish.name}`}
                        aria-pressed={finishIdx === idx}
                        className={`w-4 h-4 rounded-full border transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292824] ${
                          finishIdx === idx
                            ? 'border-[#292824] scale-110'
                            : 'border-[#D5D0C8] hover:scale-105'
                        }`}
                        style={{ backgroundColor: finish.hex }}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-3 mb-1.5">
                  <h3 className="font-serif text-[1.35rem] font-normal text-[#1D1D1B] leading-snug">
                    {product.name}
                  </h3>
                  <span className="text-[15px] font-medium text-[#292824] tabular-nums shrink-0">
                    ${product.price.toLocaleString('en-US')}
                  </span>
                </div>

                <p className="text-[14px] leading-[1.55] text-[#292824]/75 mb-4">
                  {product.shortDescription}
                </p>

                <div className="mt-auto pt-2 border-t border-[#D5D0C8]/60 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product, finishIdx)}
                    className="group/link inline-flex items-center gap-1.5 text-[13px] font-medium text-[#292824] hover:text-[#1D1D1B] py-1 transition-colors focus-visible:outline-2 focus-visible:outline-[#292824]"
                  >
                    <span>View Details</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </button>
                  <span className="text-[11px] text-[#777968] truncate max-w-[130px]">
                    {activeFinish.name.split('/')[0].trim()}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
};
