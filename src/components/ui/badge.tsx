import * as React from "react";
import { cn } from "@/lib/cn";

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-card)]/70 px-3 py-1 text-xs font-medium tracking-tight text-[var(--color-muted-foreground)]",
        className,
      )}
      {...props}
    />
  );
}
