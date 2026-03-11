export const CrownIcon = (props) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    {/* Crown body */}
    <path d="M15 70 L15 40 L30 55 L50 30 L70 55 L85 40 L85 70Z" opacity="0.7" />
    {/* Crown base band */}
    <path d="M15 70 L85 70" strokeWidth="2" opacity="0.6" />
    <path d="M15 75 L85 75" strokeWidth="1.5" opacity="0.4" />
    {/* Top jewel points */}
    <circle cx="50" cy="28" r="3" opacity="0.5" />
    <circle cx="15" cy="38" r="2.5" opacity="0.4" />
    <circle cx="85" cy="38" r="2.5" opacity="0.4" />
    {/* Cross on top */}
    <path d="M50 28 L50 18" strokeWidth="1" opacity="0.5" />
    <path d="M46 22 L54 22" strokeWidth="1" opacity="0.5" />
    {/* Band jewels */}
    <circle cx="35" cy="72.5" r="1.5" opacity="0.3" />
    <circle cx="50" cy="72.5" r="1.5" opacity="0.3" />
    <circle cx="65" cy="72.5" r="1.5" opacity="0.3" />
  </svg>
);
