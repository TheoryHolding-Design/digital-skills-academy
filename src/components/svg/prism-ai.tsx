export function PrismAi({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label="Architettura AI"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
    >
      <rect x="20" y="20" width="160" height="160" />
      <line x1="20" y1="64" x2="180" y2="64" />
      <line x1="20" y1="136" x2="180" y2="136" />
      <line x1="64" y1="20" x2="64" y2="180" />
      <line x1="136" y1="20" x2="136" y2="180" />
      <circle cx="100" cy="100" r="32" />
      <circle cx="100" cy="100" r="6" fill="currentColor" />
      <line x1="100" y1="20" x2="100" y2="68" />
      <line x1="100" y1="132" x2="100" y2="180" />
      <line x1="20" y1="100" x2="68" y2="100" />
      <line x1="132" y1="100" x2="180" y2="100" />
    </svg>
  );
}
