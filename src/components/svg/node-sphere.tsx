export function NodeSphere({ className }: { className?: string }) {
  const nodes = [
    [50, 60],
    [150, 60],
    [100, 100],
    [50, 140],
    [150, 140],
    [100, 40],
    [100, 160],
  ];
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label="Cloud architecture"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
    >
      <rect x="20" y="20" width="160" height="160" />
      {nodes.flatMap((a, i) =>
        nodes.slice(i + 1).map((b, j) => (
          <line
            key={`e-${i}-${j}`}
            x1={a[0]}
            y1={a[1]}
            x2={b[0]}
            y2={b[1]}
            opacity="0.35"
          />
        )),
      )}
      {nodes.map(([x, y], i) => (
        <g key={`n-${i}`}>
          <circle cx={x} cy={y} r="6" fill="currentColor" />
          <circle cx={x} cy={y} r="11" />
        </g>
      ))}
    </svg>
  );
}
