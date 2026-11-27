import React from 'react';

interface SectionFloralProps {
  variant?: 'default' | 'alt';
}

const FloralClusterSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 160 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Leaves */}
    <path
      d="M14 146C28 112 52 84 96 64C64 96 42 122 14 146Z"
      fill="var(--iprimary)"
      fillOpacity="0.22"
    />
    <path
      d="M8 108C34 90 66 78 104 78C68 92 40 104 8 108Z"
      fill="var(--iaccent)"
      fillOpacity="0.24"
    />
    <path
      d="M52 152C62 120 76 92 104 66C84 100 70 128 52 152Z"
      fill="var(--ideep)"
      fillOpacity="0.18"
    />
    {/* Blossom 1 */}
    <g transform="translate(46 48)">
      <ellipse cx="0" cy="-14" rx="8" ry="14" fill="var(--iaccent)" fillOpacity="0.34" />
      <ellipse cx="13" cy="-4" rx="14" ry="8" transform="rotate(18 13 -4)" fill="var(--iprimary)" fillOpacity="0.28" />
      <ellipse cx="8" cy="12" rx="8" ry="13" transform="rotate(36 8 12)" fill="var(--iaccent)" fillOpacity="0.34" />
      <ellipse cx="-8" cy="12" rx="8" ry="13" transform="rotate(-36 -8 12)" fill="var(--iprimary)" fillOpacity="0.28" />
      <ellipse cx="-13" cy="-4" rx="14" ry="8" transform="rotate(-18 -13 -4)" fill="var(--iaccent)" fillOpacity="0.34" />
      <circle cx="0" cy="0" r="6" fill="var(--ideep)" fillOpacity="0.4" />
    </g>
    {/* Blossom 2 */}
    <g transform="translate(92 30) scale(0.68)">
      <ellipse cx="0" cy="-14" rx="8" ry="14" fill="var(--iprimary)" fillOpacity="0.3" />
      <ellipse cx="13" cy="-4" rx="14" ry="8" transform="rotate(18 13 -4)" fill="var(--iaccent)" fillOpacity="0.32" />
      <ellipse cx="8" cy="12" rx="8" ry="13" transform="rotate(36 8 12)" fill="var(--iprimary)" fillOpacity="0.3" />
      <ellipse cx="-8" cy="12" rx="8" ry="13" transform="rotate(-36 -8 12)" fill="var(--iaccent)" fillOpacity="0.32" />
      <ellipse cx="-13" cy="-4" rx="14" ry="8" transform="rotate(-18 -13 -4)" fill="var(--iprimary)" fillOpacity="0.3" />
      <circle cx="0" cy="0" r="5.5" fill="var(--ideep)" fillOpacity="0.4" />
    </g>
    {/* Small buds */}
    <circle cx="122" cy="54" r="4" fill="var(--iaccent)" fillOpacity="0.38" />
    <circle cx="32" cy="92" r="3.5" fill="var(--iprimary)" fillOpacity="0.36" />
    <circle cx="72" cy="112" r="3" fill="var(--iaccent)" fillOpacity="0.35" />
  </svg>
);

export const SectionFloral: React.FC<SectionFloralProps> = ({ variant = 'default' }) => {
  const topCorner = variant === 'default' ? '-top-3 -left-3' : '-top-3 -right-3 -scale-x-100';
  const bottomCorner = variant === 'default' ? '-bottom-3 -right-3 rotate-180' : '-bottom-3 -left-3 scale-y-[-1]';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      <div className={`absolute ${topCorner} w-28 h-28 sm:w-36 sm:h-36 opacity-85`}>
        <FloralClusterSvg className="w-full h-full floral-sway-a" />
      </div>
      <div className={`absolute ${bottomCorner} w-28 h-28 sm:w-36 sm:h-36 opacity-75`}>
        <FloralClusterSvg className="w-full h-full floral-sway-b" />
      </div>
      <span
        className="floral-petal-float absolute top-8 right-10 w-2.5 h-2.5 rounded-full opacity-40"
        style={{ background: 'var(--iaccent)' }}
      />
      <span
        className="floral-petal-float-slow absolute bottom-12 left-10 w-2 h-2 rounded-full opacity-35"
        style={{ background: 'var(--iprimary)' }}
      />
    </div>
  );
};
