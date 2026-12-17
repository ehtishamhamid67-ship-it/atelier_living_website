import React from 'react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[#292824] text-[#F7F5F0] h-[28px] sm:h-[34px] flex items-center justify-center px-4 border-b border-[#1D1D1B]">
      <p className="text-[11px] sm:text-xs tracking-[0.14em] uppercase font-normal text-center truncate">
        Thoughtfully Designed Spaces. Beautifully Lived In.
      </p>
    </div>
  );
};
