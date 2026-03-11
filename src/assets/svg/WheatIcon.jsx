export const WheatIcon = (props) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...props}>
    {/* Main stem */}
    <path d="M50 95 C50 80, 48 60, 50 40 C52 20, 50 8, 50 5" strokeWidth="1.3" />
    {/* Left grains */}
    <path d="M50 25 C42 18, 36 14, 30 18 C36 22, 42 22, 50 25" opacity="0.7" />
    <path d="M50 35 C40 28, 32 26, 26 30 C32 34, 40 32, 50 35" opacity="0.65" />
    <path d="M50 45 C42 38, 34 36, 28 40 C34 44, 42 42, 50 45" opacity="0.6" />
    <path d="M50 55 C44 50, 38 48, 34 52 C38 56, 44 54, 50 55" opacity="0.5" />
    {/* Right grains */}
    <path d="M50 20 C58 14, 64 10, 70 14 C64 18, 58 18, 50 20" opacity="0.7" />
    <path d="M50 30 C60 24, 68 22, 74 26 C68 30, 60 28, 50 30" opacity="0.65" />
    <path d="M50 40 C58 34, 66 32, 72 36 C66 40, 58 38, 50 40" opacity="0.6" />
    <path d="M50 50 C56 44, 62 42, 66 46 C62 50, 56 48, 50 50" opacity="0.5" />
    {/* Top grain point */}
    <path d="M50 5 C48 2, 50 0, 52 2 C54 4, 52 6, 50 5" fill="currentColor" opacity="0.4" />
  </svg>
);
