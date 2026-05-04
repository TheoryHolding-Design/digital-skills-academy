"use client";

import { motion } from "framer-motion";

export function CodeLattice({ className }: { className?: string }) {
  const rows = [
    { y: 60, w: 150, fill: 0.85 },
    { y: 100, w: 110, fill: 0.55 },
    { y: 140, w: 170, fill: 0.7 },
    { y: 180, w: 90, fill: 0.4 },
  ];

  return (
    <motion.svg
      viewBox="0 0 320 240"
      role="img"
      aria-label="Reticolo di codice stratificato"
      className={className}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as const }}
    >
      <defs>
        <linearGradient id="latticeBar" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="var(--color-accent)" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <g stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.5">
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={i} x1={20 + i * 18} y1="20" x2={20 + i * 18} y2="220" />
        ))}
      </g>
      {rows.map((row, i) => (
        <g key={i}>
          <text
            x="24"
            y={row.y + 4}
            fontFamily="var(--font-sans)"
            fontSize="11"
            fill="currentColor"
            opacity="0.45"
          >
            {String(i + 1).padStart(2, "0")}
          </text>
          <motion.rect
            x="50"
            y={row.y - 10}
            height="20"
            rx="2"
            initial={{ width: 0 }}
            whileInView={{ width: row.w }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] as const }}
            fill="url(#latticeBar)"
            opacity={row.fill}
          />
          <rect
            x={54 + row.w}
            y={row.y - 8}
            width="10"
            height="16"
            rx="2"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
          />
        </g>
      ))}
      <g stroke="currentColor" strokeOpacity="0.55" fill="none" strokeWidth="1">
        <path d="M260 50 L290 50 L290 200 L260 200" />
        <path d="M260 50 L260 200" strokeOpacity="0.2" />
        <text
          x="270"
          y="128"
          fontFamily="var(--font-sans)"
          fontSize="14"
          fill="var(--color-accent)"
        >
          {"{ }"}
        </text>
      </g>
    </motion.svg>
  );
}
