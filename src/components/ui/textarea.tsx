import * as React from "react";
import { cn } from "@/lib/cn";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-32 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)]/60 px-4 py-3 text-[0.95rem] text-[var(--color-foreground)] placeholder:text-[var(--color-muted-foreground)] resize-y transition-colors duration-200",
      "focus-visible:outline-none focus-visible:border-[var(--color-accent)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30",
      "aria-[invalid=true]:border-red-500/60 aria-[invalid=true]:ring-red-500/20",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
