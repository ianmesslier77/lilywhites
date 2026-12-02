interface BrandLogoProps {
  className?: string;
  titleId?: string;
}

export function BrandLogo({
  className = 'h-9 w-auto',
  titleId = 'title-h-color',
}: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 880 256"
      width="880"
      height="256"
      role="img"
      aria-labelledby={titleId}
      className={className}
    >
      <title id={titleId}>Lilywhites Milk — Horizontal Logo (Deep Cobalt)</title>
      <g fill="#16386B">
        <path d="M 128 28 C 150 72 160 110 160 144 C 160 178 146 204 128 220 C 110 204 96 178 96 144 C 96 110 106 72 128 28 Z" />
        <path d="M 42 92 C 36 154 66 208 112 226 C 96 202 82 172 78 142 C 74 118 62 100 42 92 Z" />
        <path d="M 214 92 C 220 154 190 208 144 226 C 160 202 174 172 178 142 C 182 118 194 100 214 92 Z" />
      </g>
      <g
        fill="#16386B"
        fontFamily="'Plus Jakarta Sans', 'DM Sans', 'Helvetica Neue', Arial, sans-serif"
      >
        <text x="260" y="132" fontSize="64" fontWeight="700" letterSpacing="6">
          LILYWHITES
        </text>
        <text x="264" y="178" fontSize="28" fontWeight="500" letterSpacing="14">
          MILK
        </text>
      </g>
    </svg>
  );
}
