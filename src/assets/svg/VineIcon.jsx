export const VineIcon = (props) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...props}>
    {/* Main vine stem — slightly wavy, hand-drawn feel */}
    <path d="M50 2 C48 15, 52 25, 50 38 C48 51, 52 61, 50 74 C48 87, 50 95, 50 98" strokeWidth="1.3" />
    {/* Left leaves */}
    <path d="M50 20 C42 16, 30 18, 28 24 C26 30, 34 32, 42 28" opacity="0.7" />
    <path d="M50 48 C40 44, 26 48, 24 56 C22 64, 32 64, 44 56" opacity="0.6" />
    <path d="M50 76 C44 72, 34 74, 32 80 C30 86, 38 86, 46 80" opacity="0.5" />
    {/* Right leaves */}
    <path d="M50 34 C58 30, 70 32, 72 38 C74 44, 66 46, 58 42" opacity="0.7" />
    <path d="M50 62 C60 58, 74 60, 76 68 C78 76, 68 76, 56 68" opacity="0.6" />
    {/* Small curly tendrils */}
    <path d="M50 14 C54 10, 58 12, 56 16" strokeWidth="0.8" opacity="0.4" />
    <path d="M50 42 C46 38, 42 40, 44 44" strokeWidth="0.8" opacity="0.4" />
    <path d="M50 70 C54 66, 58 68, 56 72" strokeWidth="0.8" opacity="0.4" />
  </svg>
);
