import React from 'react';
import { TRUST_VALUES } from '../data/atelierData';

export const TrustStrip: React.FC = () => {
  return (
    <section
      aria-label="Studio Principles"
      className="bg-[#FFFFFF] border-y border-[#D5D0C8]/80 py-8 sm:py-10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-6 lg:gap-0 lg:divide-x lg:divide-[#D5D0C8]">
          {TRUST_VALUES.map((item, idx) => (
            <div
              key={item.id}
              className={`flex flex-col justify-between ${
                idx === 0 ? 'lg:pr-8' : idx === 3 ? 'lg:pl-8' : 'lg:px-8'
              }`}
            >
              <div className="flex items-center gap-2.5 mb-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block w-3 h-[1px] bg-[#B5A797]"
                />
                <h2 className="font-serif text-[1.15rem] sm:text-[1.25rem] font-medium text-[#1D1D1B] tracking-tight">
                  {item.title}
                </h2>
              </div>
              <p className="text-[13px] leading-[1.5] text-[#292824]/75 pl-5.5">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
