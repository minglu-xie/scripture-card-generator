export const FishIcon = (props) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    {/* Ichthys — fish symbol, hand-drawn curves */}
    <path d="M15 50 C30 30, 60 25, 85 50 C60 75, 30 70, 15 50Z" opacity="0.7" />
    {/* Fish tail */}
    <path d="M15 50 C5 38, 2 30, 8 22" opacity="0.5" />
    <path d="M15 50 C5 62, 2 70, 8 78" opacity="0.5" />
    {/* Eye */}
    <circle cx="65" cy="48" r="3" fill="currentColor" opacity="0.3" />
    <circle cx="66" cy="47" r="1" fill="currentColor" opacity="0.15" />
    {/* Internal line detail */}
    <path d="M25 50 C40 42, 55 40, 70 46" opacity="0.2" strokeWidth="0.7" />
    {/* Fin lines */}
    <path d="M40 38 L42 50 L44 38" opacity="0.3" strokeWidth="0.7" />
    <path d="M50 36 L52 48 L54 36" opacity="0.25" strokeWidth="0.7" />
  </svg>
);
