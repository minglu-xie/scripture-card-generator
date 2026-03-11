export const MountainIcon = (props) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    {/* Main mountain */}
    <path d="M10 80 L35 30 L45 45 L55 25 L75 55 L90 80" opacity="0.7" />
    {/* Background mountain */}
    <path d="M0 80 L20 50 L30 58 L42 38 L52 52 L60 80" opacity="0.35" strokeWidth="0.8" />
    {/* Far mountain */}
    <path d="M45 80 L65 42 L72 50 L85 35 L100 80" opacity="0.25" strokeWidth="0.8" />
    {/* Snow caps */}
    <path d="M55 25 C53 28, 50 32, 48 34 L55 25 C57 28, 60 32, 62 34" opacity="0.3" strokeWidth="0.6" />
    {/* Sun/moon */}
    <circle cx="78" cy="18" r="8" opacity="0.2" strokeWidth="0.8" />
    {/* Birds */}
    <path d="M18 22 C20 20, 22 20, 24 22" strokeWidth="0.7" opacity="0.25" />
    <path d="M28 18 C30 16, 32 16, 34 18" strokeWidth="0.7" opacity="0.2" />
    {/* Ground line */}
    <path d="M0 80 L100 80" opacity="0.15" strokeWidth="0.5" />
  </svg>
);
