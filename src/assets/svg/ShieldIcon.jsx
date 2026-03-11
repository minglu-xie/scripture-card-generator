export const ShieldIcon = (props) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    {/* Shield outline */}
    <path d="M50 8 L82 22 C82 22, 84 50, 78 65 C72 80, 58 92, 50 96 C42 92, 28 80, 22 65 C16 50, 18 22, 18 22Z" opacity="0.7" />
    {/* Inner shield border */}
    <path d="M50 16 L74 28 C74 28, 76 50, 71 62 C66 74, 56 84, 50 88 C44 84, 34 74, 29 62 C24 50, 26 28, 26 28Z" opacity="0.3" strokeWidth="0.8" />
    {/* Cross emblem */}
    <path d="M50 35 L50 70" strokeWidth="1.5" opacity="0.4" />
    <path d="M37 50 L63 50" strokeWidth="1.5" opacity="0.4" />
    {/* Top point accent */}
    <circle cx="50" cy="8" r="2" fill="currentColor" opacity="0.2" />
  </svg>
);
