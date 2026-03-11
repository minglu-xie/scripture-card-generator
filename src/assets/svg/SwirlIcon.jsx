export const SwirlIcon = (props) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    {/* Hand-drawn S-curve swirl — organic, imperfect lines */}
    <path d="M50 5 C65 5, 85 15, 82 35 C79 55, 55 50, 50 50 C45 50, 20 45, 18 65 C16 85, 35 95, 50 95" />
    <path d="M50 50 C55 42, 70 38, 72 48 C74 58, 58 58, 50 50" opacity="0.6" />
    <path d="M50 50 C45 58, 30 62, 28 52 C26 42, 42 42, 50 50" opacity="0.6" />
    {/* Decorative dots at endpoints */}
    <circle cx="50" cy="5" r="2" fill="currentColor" opacity="0.3" />
    <circle cx="50" cy="95" r="2" fill="currentColor" opacity="0.3" />
  </svg>
);
