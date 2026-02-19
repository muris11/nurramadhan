export function IslamicPattern({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M50 0 L61.8 35.3 L98.1 35.3 L68.7 56.6 L79.9 92.9 L50 71.6 L20.1 92.9 L31.3 56.6 L1.9 35.3 L38.2 35.3 Z"
        fill="currentColor"
        opacity="0.1"
      />
      <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
      <rect x="35" y="35" width="30" height="30" transform="rotate(45 50 50)" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
    </svg>
  );
}
