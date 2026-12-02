import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

export function SafeImage({
  src,
  alt,
  fallbackLabel,
  className = 'w-full h-full object-cover',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-[#EFEAE0] text-[#16386B] p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 256 256"
          className="w-10 h-10 mb-3 opacity-80"
          aria-hidden="true"
          fill="#16386B"
        >
          <path d="M 128 28 C 150 72 160 110 160 144 C 160 178 146 204 128 220 C 110 204 96 178 96 144 C 96 110 106 72 128 28 Z" />
          <path d="M 42 92 C 36 154 66 208 112 226 C 96 202 82 172 78 142 C 74 118 62 100 42 92 Z" />
          <path d="M 214 92 C 220 154 190 208 144 226 C 160 202 174 172 178 142 C 182 118 194 100 214 92 Z" />
        </svg>
        <span className="text-xs font-medium tracking-wide text-[#455F88]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
