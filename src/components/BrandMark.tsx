import React from 'react';

interface IconProps {
  className?: string;
}

export const ButterflyEmblem: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
    <path d="M52 46 C44 26 24 14 14 8 C12 24 22 44 46 53 C34 38 26 26 24 18 C34 25 45 36 52 46 Z" />
    <path d="M48 55 C34 55 22 64 12 76 C24 75 36 70 43 62 C36 74 36 86 42 94 C44 80 52 66 64 56 C70 52 75 47 71 42 C67 38 61 42 58 47 Z" />
    <path
      d="M68 40 C73 33 77 26 75 21 M71 42 C78 37 84 32 85 26"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const ArelWordmarkLogo: React.FC<IconProps> = ({ className = 'h-12 w-auto' }) => (
  <img
    src="/assets/aistudio/image_4884c36f.png"
    alt="Arel Beauty"
    className={`${className} object-contain rounded-lg`}
  />
);
