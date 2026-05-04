import * as React from "react";
import { cn } from "@/lib/cn";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "h-11 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)]/60 px-4 text-[0.95rem] text-[var(--color-foreground)] placeholder:text-[var(--color-muted-foreground)] transition-colors duration-200",
      "focus-visible:outline-none focus-visible:border-[var(--color-accent)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30",
      "disabled:cursor-not-allowed disabled:opacity-60",
      "aria-[invalid=true]:border-red-500/60 aria-[invalid=true]:ring-red-500/20",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";
