import React, { useState } from 'react';
import { ButterflyEmblem } from './BrandMark';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const StudioImage: React.FC<StudioImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Arel Beauty',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#f9eaea] via-[#fffafa] to-[#f2dede] flex flex-col items-center justify-center p-4 text-center">
        <div className="w-12 h-12 rounded-full bg-[#fffafa] border border-[#bfa048]/40 flex items-center justify-center mb-2">
          <ButterflyEmblem className="w-6 h-6 text-[#bfa048]" />
        </div>
        <span className="font-serif-brand text-base font-bold text-[#781115] leading-tight">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
