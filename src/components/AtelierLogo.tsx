interface AtelierLogoProps {
  variant?: 'horizontal' | 'compact' | 'light';
  className?: string;
}

/**
 * Originalus „Mamos Atelier“ ženklas:
 * stilizuota monograma M su subtilia siuvimo adatos ir auksinio siūlo linija.
 */
export function AtelierLogo({ variant = 'horizontal', className = '' }: AtelierLogoProps) {
  const isLight = variant === 'light';
  const strokePrimary = isLight ? '#FAF7F2' : '#30251F';
  const textPrimary = isLight ? 'text-[#FAF7F2]' : 'text-[#30251F]';
  const textSecondary = isLight ? 'text-[#D6C4A6]' : 'text-[#6D5F53]';
  const accent = '#B69A71';

  const monogram = (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={variant === 'compact' ? 'w-9 h-9 shrink-0' : 'w-10 h-10 shrink-0'}
    >
      {/* Subtle double-line square seal frame */}
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        stroke={accent}
        strokeOpacity={isLight ? 0.5 : 0.45}
        strokeWidth="0.9"
      />
      {/* Stylized M monogram */}
      <path
        d="M11 35.5V15.5L24 29L37 15.5V35.5"
        stroke={strokePrimary}
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Fine tailoring needle passing through M */}
      <line
        x1="35.2"
        y1="10.2"
        x2="17.8"
        y2="37.2"
        stroke={accent}
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Needle eye */}
      <ellipse
        cx="33.9"
        cy="12.2"
        rx="0.9"
        ry="2"
        transform="rotate(32.5 33.9 12.2)"
        stroke={accent}
        strokeWidth="0.85"
        fill={isLight ? '#30251F' : '#FAF7F2'}
      />
      {/* Delicate curved thread */}
      <path
        d="M33.6 12C38.4 11.4 39.8 16.8 35.4 20.8C31.3 24.4 29.2 29.2 31.2 34.4"
        stroke={accent}
        strokeWidth="0.8"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
    </svg>
  );

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
        {monogram}
        <span className={`font-serif text-[17px] font-medium tracking-[0.14em] leading-none whitespace-nowrap ${textPrimary}`}>
          MAMOS
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3.5 shrink-0 ${className}`}>
      {monogram}
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[20px] font-medium tracking-[0.22em] whitespace-nowrap ${textPrimary}`}>
          MAMOS
        </span>
        <span className={`font-sans text-[10px] font-medium tracking-[0.34em] mt-1.5 whitespace-nowrap ${textSecondary}`}>
          ATELIER
        </span>
      </span>
    </span>
  );
}
