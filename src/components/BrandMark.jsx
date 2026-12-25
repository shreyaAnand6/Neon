import { BRAND } from '../data/neon';

/**
 * Corporate monogram and wordmark for Neon.
 * Built with clean geometric horizon / trade-route bars.
 */
export function BrandMark({ tone = 'dark' }) {
  return (
    <span className={`brand-mark brand-mark--${tone}`}>
      <svg
        className="brand-mark__symbol"
        width="34"
        height="34"
        viewBox="0 0 34 34"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <rect
          x="1"
          y="1"
          width="32"
          height="32"
          rx="2"
          className="brand-mark__frame"
        />
        <path
          d="M9 24V10L22 24V10"
          className="brand-mark__monogram"
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <line
          x1="22"
          y1="10"
          x2="26.5"
          y2="10"
          className="brand-mark__accent"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        <circle cx="25.5" cy="23.5" r="2" className="brand-mark__dot" />
      </svg>
      <span className="brand-mark__text">
        <span className="brand-mark__name">{BRAND.wordmark}</span>
        <span className="brand-mark__tagline">{BRAND.tagline}</span>
      </span>
    </span>
  );
}
