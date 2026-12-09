import React from 'react';
import { profile } from '../../data/profile';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md' }) => {
  const boxSize = size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-9 h-9 rounded-xl';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 group">
      <span
        className={`${boxSize} inline-flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 group-hover:border-purple-400/60 transition-colors`}
      >
        <svg
          viewBox="0 0 512 512"
          fill="none"
          aria-hidden="true"
          className={size === 'sm' ? 'w-5 h-5' : 'w-6 h-6'}
        >
          <defs>
            <linearGradient id="nav-brand-grad" x1="120" y1="100" x2="400" y2="412" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M 151 128 H 273 A 76 76 0 0 1 286 279 L 361 384 H 297 L 230 280 H 207 V 384 H 151 V 128 Z M 207 178 V 230 H 271 A 26 26 0 0 0 271 178 H 207 Z"
            fill="url(#nav-brand-grad)"
          />
        </svg>
      </span>
      <span className={`${textSize} font-bold tracking-tight text-foreground`}>
        {profile.brandShort}
      </span>
    </span>
  );
};

export default BrandLogo;
