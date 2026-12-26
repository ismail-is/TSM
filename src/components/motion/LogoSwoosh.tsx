interface LogoSwooshProps {
  className?: string;
  onLight?: boolean;
  compact?: boolean;
}

/**
 * Signature element: one thin double curve (red + white on dark, red + navy on light) derived from
 * the sweeping arc of the TSM Travels logo. Used in Hero and Footer only.
 */
export function LogoSwoosh({
  className = "",
  onLight = false,
  compact = false,
}: LogoSwooshProps) {
  if (compact) {
    return (
      <svg
        viewBox="0 0 1200 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={`block h-auto w-full select-none ${className}`}
        preserveAspectRatio="none"
      >
        <path
          d="M 4 17 C 280 4, 660 2, 1196 12"
          stroke="#F80203"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M 18 21 C 310 9, 690 7, 1182 17"
          stroke={onLight ? "#010B2F" : "#FFFFFF"}
          strokeWidth="1.25"
          strokeOpacity={onLight ? "0.28" : "0.78"}
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1200 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={`block h-auto w-full select-none ${className}`}
      preserveAspectRatio="none"
    >
      {/* Upper thin red curve */}
      <path
        d="M 8 32 C 260 6, 620 2, 1192 22"
        stroke="#F80203"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Lower thin curve */}
      <path
        d="M 24 39 C 300 14, 670 11, 1176 30"
        stroke={onLight ? "#010B2F" : "#FFFFFF"}
        strokeWidth="2"
        strokeOpacity={onLight ? "0.28" : "0.9"}
        strokeLinecap="round"
      />
    </svg>
  );
}
