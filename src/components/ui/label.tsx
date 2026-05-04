import * as React from "react";
import { cn } from "@/lib/cn";

export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "text-sm font-medium tracking-tight text-[var(--color-foreground)]/85 select-none",
      className,
    )}
    {...props}
  />
));
Label.displayName = "Label";
