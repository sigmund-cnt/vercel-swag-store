type HeroIllustrationProps = {
  className?: string;
};

export function HeroIllustration({ className }: HeroIllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="72"
        y="112"
        width="176"
        height="152"
        rx="12"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="6"
      />
      <path
        d="M120 112 C120 80 200 80 200 112"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <polygon
        points="160,152 167,172 189,172 172,185 179,205 160,192 141,205 148,185 131,172 153,172"
        fill="currentColor"
        fillOpacity="0.6"
      />
      <circle cx="88" cy="88" r="6" fill="currentColor" fillOpacity="0.4" />
      <circle cx="232" cy="80" r="4" fill="currentColor" fillOpacity="0.3" />
      <circle cx="252" cy="200" r="5" fill="currentColor" fillOpacity="0.25" />
      <circle cx="68" cy="220" r="4" fill="currentColor" fillOpacity="0.2" />
      <line
        x1="244"
        y1="100"
        x2="244"
        y2="116"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="236"
        y1="108"
        x2="252"
        y2="108"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="76"
        y1="168"
        x2="76"
        y2="180"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="70"
        y1="174"
        x2="82"
        y2="174"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
