import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
  fallbackTitle = 'Atelier Living',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EEEAE2] text-[#292824] p-8 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#777968]"
        >
          <rect x="3" y="6" width="30" height="24" stroke="currentColor" strokeWidth="1.2" />
          <path d="M3 24L12 16L20 22L26 17L33 24" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="24" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="font-serif text-lg tracking-tight">{fallbackTitle}</span>
        <span className="mt-1 text-xs text-[#777968]">Architectural Interior Study</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
};
