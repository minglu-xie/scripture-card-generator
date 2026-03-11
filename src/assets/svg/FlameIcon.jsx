export const FlameIcon = (props) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...props}>
    {/* Main flame */}
    <path d="M50 5 C55 20, 75 35, 72 55 C70 68, 60 80, 50 85 C40 80, 30 68, 28 55 C25 35, 45 20, 50 5Z" strokeWidth="1.3" opacity="0.7" />
    {/* Inner flame */}
    <path d="M50 25 C54 35, 62 42, 60 55 C58 65, 54 72, 50 75 C46 72, 42 65, 40 55 C38 42, 46 35, 50 25Z" opacity="0.45" />
    {/* Core flame */}
    <path d="M50 45 C52 50, 55 54, 54 60 C53 65, 51 68, 50 70 C49 68, 47 65, 46 60 C45 54, 48 50, 50 45Z" opacity="0.25" />
    {/* Spark details */}
    <circle cx="42" cy="35" r="1" opacity="0.2" fill="currentColor" />
    <circle cx="58" cy="30" r="1.2" opacity="0.15" fill="currentColor" />
    <circle cx="36" cy="48" r="0.8" opacity="0.15" fill="currentColor" />
  </svg>
);
