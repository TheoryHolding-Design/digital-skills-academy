"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/cn";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  variant?: "accent" | "primary" | "ghost";
  pull?: number;
};

export function MagneticButton({
  className,
  children,
  href,
  variant = "accent",
  pull = 0.35,
  ...props
}: Props) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 220, damping: 18, mass: 0.4 });
  const innerX = useTransform(sx, (v) => v * 0.45);
  const innerY = useTransform(sy, (v) => v * 0.45);

  function onMove(e: React.PointerEvent<HTMLButtonElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    mx.set(x * pull);
    my.set(y * pull);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  const styles =
    variant === "accent"
      ? "bg-[var(--color-accent)] text-[var(--color-accent-foreground)] shadow-[0_20px_60px_-20px_color-mix(in_oklch,var(--color-accent)_70%,transparent)]"
      : variant === "primary"
        ? "bg-[var(--color-foreground)] text-[var(--color-background)]"
        : "border border-[var(--color-border)] bg-transparent text-[var(--color-foreground)]";

  const content = (
    <motion.span
      style={{ x: innerX, y: innerY }}
      className="relative inline-flex items-center gap-2 font-medium tracking-tight"
    >
      {children}
    </motion.span>
  );

  const sharedClass = cn(
    "relative inline-flex items-center justify-center rounded-full px-8 h-14 text-base will-change-transform",
    "transition-[background,color,border-color] duration-300 ease-[var(--ease-magnetic)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]",
    styles,
    className,
  );

  if (href) {
    return (
      <motion.a
        href={href}
        style={{ x: sx, y: sy }}
        onPointerMove={(e) => {
          const el = (e.currentTarget as unknown) as HTMLElement;
          const rect = el.getBoundingClientRect();
          mx.set((e.clientX - (rect.left + rect.width / 2)) * pull);
          my.set((e.clientY - (rect.top + rect.height / 2)) * pull);
        }}
        onPointerLeave={onLeave}
        className={sharedClass}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={sharedClass}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {content}
    </motion.button>
  );
}
