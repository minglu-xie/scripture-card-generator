export function LampIcon({ className }) {
  return (
    <svg viewBox="0 0 100 160" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Lamp shade (trapezoid) */}
      <path d="M30 40 L20 70 L80 70 L70 40 Z" />
      {/* Light rays */}
      <line x1="50" y1="15" x2="50" y2="25" />
      <line x1="30" y1="20" x2="35" y2="28" />
      <line x1="70" y1="20" x2="65" y2="28" />
      <line x1="22" y1="35" x2="28" y2="38" />
      <line x1="78" y1="35" x2="72" y2="38" />
      {/* Lamp pole */}
      <line x1="50" y1="70" x2="50" y2="130" />
      {/* Pole decoration */}
      <circle cx="50" cy="80" r="3" />
      {/* Base */}
      <path d="M35 130 Q35 140 50 140 Q65 140 65 130" />
      <line x1="35" y1="130" x2="65" y2="130" />
      {/* Base foot */}
      <line x1="30" y1="145" x2="70" y2="145" />
      <line x1="40" y1="140" x2="38" y2="145" />
      <line x1="60" y1="140" x2="62" y2="145" />
    </svg>
  );
}
