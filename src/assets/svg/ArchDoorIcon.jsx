export function ArchDoorIcon({ className }) {
  return (
    <svg viewBox="0 0 120 160" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Arch door frame */}
      <path d="M30 160 L30 60 Q30 20 60 20 Q90 20 90 60 L90 160" />
      {/* Door panel */}
      <rect x="40" y="70" width="40" height="90" rx="2" />
      {/* Door handle */}
      <circle cx="72" cy="115" r="3" />
      {/* Arch window at top */}
      <path d="M45 65 Q45 40 60 40 Q75 40 75 65" />
      {/* Steps */}
      <line x1="25" y1="160" x2="95" y2="160" />
      {/* Decorative lines */}
      <line x1="35" y1="30" x2="38" y2="25" />
      <line x1="85" y1="30" x2="82" y2="25" />
    </svg>
  );
}
