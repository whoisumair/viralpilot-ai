export function BrandLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="28" height="28" rx="8" fill="#7C3AED" />
      <path
        d="M7.5 9.5L13.5 20.5L19.5 9.5"
        stroke="#F7EDFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 5.5L21.65 7.35L23.5 8L21.65 8.65L21 10.5L20.35 8.65L18.5 8L20.35 7.35L21 5.5Z"
        fill="#A4C9FF"
      />
    </svg>
  );
}
