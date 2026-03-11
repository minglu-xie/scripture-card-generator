export const FloralIcon = (props) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...props}>
    {/* Central flower */}
    <circle cx="50" cy="50" r="5" strokeWidth="1.2" opacity="0.8" />
    <path d="M50 45 C52 38, 56 32, 50 28 C44 32, 48 38, 50 45" opacity="0.6" />
    <path d="M55 50 C62 48, 68 44, 72 50 C68 56, 62 52, 55 50" opacity="0.6" />
    <path d="M50 55 C48 62, 44 68, 50 72 C56 68, 52 62, 50 55" opacity="0.6" />
    <path d="M45 50 C38 52, 32 56, 28 50 C32 44, 38 48, 45 50" opacity="0.6" />
    {/* Diagonal petals */}
    <path d="M54 46 C60 40, 66 36, 68 42 C64 46, 58 44, 54 46" opacity="0.5" />
    <path d="M54 54 C60 60, 66 64, 68 58 C64 54, 58 56, 54 54" opacity="0.5" />
    <path d="M46 54 C40 60, 34 64, 32 58 C36 54, 42 56, 46 54" opacity="0.5" />
    <path d="M46 46 C40 40, 34 36, 32 42 C36 46, 42 44, 46 46" opacity="0.5" />
    {/* Surrounding buds */}
    <circle cx="50" cy="15" r="3" opacity="0.3" />
    <path d="M50 18 C50 22, 50 24, 50 28" strokeWidth="0.8" opacity="0.3" />
    <circle cx="85" cy="50" r="3" opacity="0.3" />
    <path d="M82 50 C78 50, 76 50, 72 50" strokeWidth="0.8" opacity="0.3" />
    <circle cx="50" cy="85" r="3" opacity="0.3" />
    <path d="M50 82 C50 78, 50 76, 50 72" strokeWidth="0.8" opacity="0.3" />
    <circle cx="15" cy="50" r="3" opacity="0.3" />
    <path d="M18 50 C22 50, 24 50, 28 50" strokeWidth="0.8" opacity="0.3" />
  </svg>
);
