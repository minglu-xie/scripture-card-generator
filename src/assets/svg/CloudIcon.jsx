export const CloudIcon = (props) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...props}>
    {/* Chinese-style auspicious cloud pattern — 祥云纹 */}
    {/* Main cloud */}
    <path d="M20 60 C20 50, 28 42, 38 44 C38 34, 48 28, 58 32 C62 24, 76 24, 80 34 C90 36, 92 48, 84 54 C88 62, 82 70, 72 68 C68 76, 54 78, 48 70 C38 76, 24 72, 20 60Z" strokeWidth="1.2" opacity="0.7" />
    {/* Inner swirl details — hand-drawn cloud wisps */}
    <path d="M35 56 C38 50, 46 48, 50 54" opacity="0.4" strokeWidth="0.8" />
    <path d="M55 52 C60 46, 70 46, 72 54" opacity="0.4" strokeWidth="0.8" />
    <path d="M42 62 C48 58, 56 60, 58 66" opacity="0.3" strokeWidth="0.8" />
    {/* Small floating cloud */}
    <path d="M10 30 C10 24, 16 20, 22 22 C22 16, 30 14, 34 20 C38 18, 42 24, 38 28 C40 32, 36 36, 30 34 C26 38, 18 36, 14 32 C10 34, 8 30, 10 30Z" opacity="0.35" strokeWidth="0.8" />
    {/* Tiny accent cloud */}
    <path d="M70 18 C72 14, 78 12, 82 16 C86 14, 90 18, 86 22 C88 26, 82 28, 78 24 C74 28, 68 24, 70 18Z" opacity="0.25" strokeWidth="0.7" />
  </svg>
);
