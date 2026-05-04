export function ShieldStack({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label="Cybersecurity"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
    >
      <rect x="20" y="20" width="160" height="160" />
      <path d="M100 40 L150 60 V112 C150 142 124 162 100 170 C76 162 50 142 50 112 V60 Z" />
      <path d="M100 56 L134 70 V108 C134 128 118 144 100 152 C82 144 66 128 66 108 V70 Z" />
      <path d="M84 102 L96 116 L120 88" strokeWidth="1.5" />
    </svg>
  );
}
