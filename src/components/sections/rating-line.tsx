import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

function Stars({ count = 5 }: { count?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          size={14}
          strokeWidth={1.4}
          className="fill-[var(--color-accent)] text-[var(--color-accent)]"
        />
      ))}
    </span>
  );
}

export function RatingLine47({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[var(--color-ink)]",
        className,
      )}
      role="img"
      aria-label="Valutazione 4.7 su 5 secondo 123 valutazioni"
    >
      <Stars />
      <span className="font-semibold">4.7/5</span>
      <span className="text-[var(--color-muted-foreground)]">
        secondo 123 valutazioni
      </span>
    </div>
  );
}

export function RatingLine46() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-semibold tabular-nums text-[var(--color-ink)]">
          4.6
        </span>
        <span className="text-sm font-medium text-[var(--color-muted-foreground)]">
          / 5
        </span>
      </div>
      <Stars />
      <p className="text-sm text-[var(--color-muted-foreground)]">
        secondo le nostre 123 valutazioni
      </p>
    </div>
  );
}
