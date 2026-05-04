import * as React from "react";
import { cn } from "@/lib/cn";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <div className="relative">
    <select
      ref={ref}
      className={cn(
        "h-11 w-full appearance-none rounded-xl border border-[var(--color-border)] bg-[var(--color-card)]/60 px-4 pr-10 text-[0.95rem] text-[var(--color-foreground)] transition-colors duration-200",
        "focus-visible:outline-none focus-visible:border-[var(--color-accent)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30",
        "aria-[invalid=true]:border-red-500/60 aria-[invalid=true]:ring-red-500/20",
        className,
      )}
      {...props}
    >
      {children}
    </select>
    <svg
      aria-hidden
      viewBox="0 0 12 8"
      className="pointer-events-none absolute right-4 top-1/2 h-2.5 w-3 -translate-y-1/2 text-[var(--color-muted-foreground)]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 1.5 6 6.5 11 1.5" />
    </svg>
  </div>
));
Select.displayName = "Select";
