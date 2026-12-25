/**
 * Clean 1.5px-stroke inline SVG icon set for Neon.
 * Replaces emoji and avoids external icon dependencies.
 */
export function Icon({ name, size = 20, className = '', ...props }) {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.65,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className || undefined,
    'aria-hidden': true,
    focusable: 'false',
    ...props,
  };

  switch (name) {
    case 'ship':
      return (
        <svg {...shared}>
          <path d="M2 20c1.5-1.2 3-1.2 4.5 0s3 1.2 4.5 0 3-1.2 4.5 0 3 1.2 4.5 0" />
          <path d="M4 17l-1.5-5 9.5-3 9.5 3L20 17" />
          <path d="M12 9V4" />
          <path d="M7 10.6V6.5h10v4.1" />
        </svg>
      );
    case 'plane':
      return (
        <svg {...shared}>
          <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z" />
        </svg>
      );
    case 'truck':
      return (
        <svg {...shared}>
          <path d="M3 6h11v10H3z" />
          <path d="M14 9h4l3 3.5V16h-7V9z" />
          <circle cx="7.5" cy="17.5" r="2" />
          <circle cx="17.5" cy="17.5" r="2" />
        </svg>
      );
    case 'export':
      return (
        <svg {...shared}>
          <path d="M14 3h7v7" />
          <path d="M10 14L21 3" />
          <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
        </svg>
      );
    case 'import':
      return (
        <svg {...shared}>
          <path d="M12 3v12" />
          <path d="m7 10 5 5 5-5" />
          <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        </svg>
      );
    case 'route':
      return (
        <svg {...shared}>
          <circle cx="6" cy="18" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <path d="M8.5 18H13a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h4.5" />
        </svg>
      );
    case 'arrowRight':
      return (
        <svg {...shared}>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );
    case 'check':
      return (
        <svg {...shared}>
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...shared}>
          <path d="M3 6.5h18" />
          <path d="M3 12h18" />
          <path d="M3 17.5h18" />
        </svg>
      );
    case 'close':
      return (
        <svg {...shared}>
          <path d="M5 5l14 14" />
          <path d="M19 5L5 19" />
        </svg>
      );
    case 'chevronLeft':
      return (
        <svg {...shared}>
          <path d="m15 6-6 6 6 6" />
        </svg>
      );
    case 'chevronRight':
      return (
        <svg {...shared}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      );
    case 'info':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5" />
          <path d="M12 8h.01" />
        </svg>
      );
    case 'warehouse':
      return (
        <svg {...shared}>
          <path d="M3 10.5 12 4l9 6.5V20H3v-9.5Z" />
          <path d="M8 20v-6h8v6" />
          <path d="M8 10h8" />
        </svg>
      );
    case 'shieldCheck':
      return (
        <svg {...shared}>
          <path d="M12 3 5 6v6c0 4.8 3.2 8.2 7 9 3.8-.8 7-4.2 7-9V6l-7-3Z" />
          <path d="m9 12.2 2.2 2.2 4-4.4" />
        </svg>
      );
    case 'fileText':
      return (
        <svg {...shared}>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
          <path d="M14 3v5h5" />
          <path d="M9 13h6" />
          <path d="M9 17h4" />
        </svg>
      );
    case 'globe':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a13 13 0 0 1 0 18" />
          <path d="M12 3a13 13 0 0 0 0 18" />
        </svg>
      );
    case 'leaf':
      return (
        <svg {...shared}>
          <path d="M19 5C11 5 5 11 5 19c8 0 14-6 14-14Z" />
          <path d="M5 19 14 10" />
        </svg>
      );
    case 'cog':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...shared}>
          <path d="m12 4 9 4.5-9 4.5-9-4.5L12 4Z" />
          <path d="m3 12.5 9 4.5 9-4.5" />
          <path d="m3 16.5 9 4.5 9-4.5" />
        </svg>
      );
    case 'cpu':
      return (
        <svg {...shared}>
          <rect x="7" y="7" width="10" height="10" rx="1" />
          <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
        </svg>
      );
    case 'box':
      return (
        <svg {...shared}>
          <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="m4 7.5 8 4.5 8-4.5" />
          <path d="M12 12v9" />
        </svg>
      );
    case 'package':
      return (
        <svg {...shared}>
          <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" />
          <path d="m8 5.25 8 4.5" />
          <path d="M4 7.5 12 12l8-4.5" />
          <path d="M12 12v9" />
        </svg>
      );
    case 'grid':
      return (
        <svg {...shared}>
          <rect x="4" y="4" width="6.5" height="6.5" rx="1" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" />
        </svg>
      );
    case 'arrowUp':
      return (
        <svg {...shared}>
          <path d="M12 19V5" />
          <path d="m6 11 6-6 6 6" />
        </svg>
      );
    case 'handshake':
      return (
        <svg {...shared}>
          <path d="m11 17 2 2a1.7 1.7 0 0 0 2.4 0l3.6-3.6a1.7 1.7 0 0 0 0-2.4l-2.8-2.8" />
          <path d="M3 10.5 7.5 6l4 2.5L15 6l6 4.5" />
          <path d="m6.5 14 2.5 2.5a1.7 1.7 0 0 0 2.4 0" />
        </svg>
      );
    default:
      return null;
  }
}
